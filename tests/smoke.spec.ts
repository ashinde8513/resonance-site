import { test, expect, type Page } from '@playwright/test';

/** Smoke test for the Resonance Ventures single-page landing site. */
function trackPageErrors(page: Page): string[] {
  const errors: string[] = [];
  page.on('console', (msg) => {
    if (msg.type() === 'error') errors.push(`console.error: ${msg.text()}`);
  });
  page.on('pageerror', (err) => errors.push(`pageerror: ${err.message}`));
  page.on('requestfailed', (req) => {
    if (req.url().includes('localhost')) errors.push(`requestfailed: ${req.url()}`);
  });
  return errors;
}

test('homepage loads, titled, with core content and no console errors', async ({ page }) => {
  const errors = trackPageErrors(page);
  const res = await page.goto('/index.html', { waitUntil: 'domcontentloaded' });
  expect(res?.status()).toBeLessThan(400);
  await expect(page).toHaveTitle(/Resonance Ventures/);
  await expect(page.getByText('Three frequencies, one studio.')).toBeVisible();
  await expect(page.locator('body')).not.toBeEmpty();
  expect(errors).toEqual([]);
});

test('founder page loads with bio, portfolio links and no console errors', async ({ page }) => {
  const errors = trackPageErrors(page);
  const res = await page.goto('/founder/', { waitUntil: 'domcontentloaded' });
  expect(res?.status()).toBeLessThan(400);
  await expect(page).toHaveTitle(/Arya Shinde/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Arya');
  for (const id of ['drop', 'live', 'coastline', 'tickmark', 'baseline', 'bridge', 'headroom']) {
    await expect(page.locator(`.built-list a[href="/#${id}"]`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('homepage portfolio has a card per product, each anchor target exists', async ({ page }) => {
  await page.goto('/index.html', { waitUntil: 'domcontentloaded' });
  for (const id of ['drop', 'live', 'coastline', 'tickmark', 'baseline', 'bridge', 'headroom']) {
    await expect(page.locator(`#work #${id}`)).toBeVisible();
  }
  await expect(page.locator('#drop a[href*="apps.apple.com"]')).toBeVisible();
});

// Regression: "Stage & Sound" once overflowed into its description on /founder/.
for (const width of [320, 768, 1024, 1440]) {
  test(`no overlapping text in product lists at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    for (const url of ['/index.html', '/founder/']) {
      await page.goto(url, { waitUntil: 'load' });
      await page.evaluate(() => document.fonts.ready); // measure after web fonts swap in
      const clashes = await page.evaluate(() => {
        const out: string[] = [];
        const groups = document.querySelectorAll('.built-list a, .work-card');
        groups.forEach((g) => {
          const kids = Array.from(g.querySelectorAll('.built-name, .built-desc, .work-status, .work-kind, .work-name, .work-desc, .work-go'));
          const boxes = kids.map((k) => k.getBoundingClientRect());
          for (let i = 0; i < boxes.length; i++) for (let j = i + 1; j < boxes.length; j++) {
            const a = boxes[i], b = boxes[j];
            if (a.width && b.width && a.left < b.right - 1 && b.left < a.right - 1 && a.top < b.bottom - 1 && b.top < a.bottom - 1)
              out.push(`${kids[i].className} x ${kids[j].className} in ${(g.textContent || '').trim().slice(0, 30)}`);
          }
          const r = g.getBoundingClientRect();
          kids.forEach((k) => { if (k.getBoundingClientRect().right > r.right + 1) out.push(`${k.className} overflows card`); });
        });
        return out;
      });
      expect(clashes, url).toEqual([]);
    }
  });
}

test('no photos (Arya, 2026-12-01), details expand, social links are labelled', async ({ page }) => {
  const errors = trackPageErrors(page);
  for (const url of ['/index.html', '/founder/']) {
    await page.goto(url, { waitUntil: 'load' });
    expect(await page.locator('main img, main picture').count()).toBe(0);
    for (const link of await page.locator('.social-links a').all()) {
      await expect(link).toHaveAttribute('rel', /noopener/);
      await expect(link.locator('.sr-only')).toContainText('opens in new tab');
    }
  }
  await page.goto('/index.html');
  expect(await page.locator('.site-foot .social-links a').count()).toBe(8);
  for (const s of await page.locator('.work-more summary').all()) await s.click();
  await expect(page.locator('#drop .work-more')).toContainText('Supabase');
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  expect(overflow).toBeLessThanOrEqual(0);
  expect(errors).toEqual([]);
});

for (const id of ['tickmark', 'baseline', 'bridge']) {
  test(`case study /work/${id}/ loads, one h1, images sized, links resolve, no console errors`, async ({ page, request }) => {
    const errors = trackPageErrors(page);
    const res = await page.goto(`/work/${id}/`, { waitUntil: 'load' });
    expect(res?.status()).toBeLessThan(400);
    await expect(page.locator('h1')).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute('href', `https://resonance-ventures.com/work/${id}/`);
    const imgs = await page.locator('main img').all();
    for (const [i, img] of imgs.entries()) {
      for (const attr of ['alt', 'width', 'height']) expect(await img.getAttribute(attr)).toBeTruthy();
      // The first screenshot is the largest element at load, so it loads eagerly; every later one is lazy.
      if (i === 0) {
        await expect(img).toHaveAttribute('fetchpriority', 'high');
        expect(await img.getAttribute('loading')).not.toBe('lazy');
      }
      else await expect(img).toHaveAttribute('loading', 'lazy');
      await img.scrollIntoViewIfNeeded();
      await expect.poll(() => img.evaluate((el: HTMLImageElement) => el.complete && el.naturalWidth)).toBeGreaterThan(0);
    }
    // Same-site links must resolve, including the card anchor they point back to.
    const hrefs = await page.locator('a[href^="/"], a[href^="#"]').evaluateAll((as) => as.map((a) => a.getAttribute('href')!));
    for (const href of new Set(hrefs)) {
      const [path, hash] = href.split('#');
      let html = await page.content();
      if (path) {
        const r = await request.get(path);
        expect(r.status(), href).toBeLessThan(400);
        html = await r.text();
      }
      if (hash) expect(html, href).toContain(`id="${hash}"`);
    }
    for (const link of await page.locator('a[target="_blank"]').all()) await expect(link).toHaveAttribute('rel', /noopener/);
    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
    expect(overflow).toBeLessThanOrEqual(0);
    await page.goto('/index.html');
    await expect(page.locator(`#${id} a[href="/work/${id}/"]`)).toBeVisible();
    expect(errors).toEqual([]);
  });
}
