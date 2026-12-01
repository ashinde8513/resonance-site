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
  for (const id of ['drop', 'live', 'coastline']) {
    await expect(page.locator(`.built-list a[href="/#${id}"]`)).toBeVisible();
  }
  expect(errors).toEqual([]);
});

test('homepage portfolio has a card per product, each anchor target exists', async ({ page }) => {
  await page.goto('/index.html', { waitUntil: 'domcontentloaded' });
  for (const id of ['drop', 'live', 'coastline']) {
    await expect(page.locator(`#work #${id}`)).toBeVisible();
  }
  await expect(page.locator('#drop a[href*="apps.apple.com"]')).toBeVisible();
});
