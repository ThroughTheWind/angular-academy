import { expect, test } from '@playwright/test';

test('loads the prerendered catalog shell and routed detail link', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Tea catalog' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Inspect Green tea mug' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Account' })).toBeVisible();
});

test.skip('keeps browser-only note logic out of the server HTML for the detail route', async () => {
  // Replace this skipped placeholder with an SSR HTML boundary assertion.
});

test.skip('restores the saved browser note after hydration without logging a mismatch', async () => {
  // Replace this skipped placeholder with a hydration-safe browser-boundary assertion.
});