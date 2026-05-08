import { expect, test } from '@playwright/test';

test('loads the prerendered catalog shell and routed detail link', async ({ page }) => {
  await page.goto('/catalog');

  await expect(page.getByRole('heading', { name: 'Tea catalog' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Inspect Green tea mug' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Account' })).toBeVisible();
});

test('keeps browser-only note logic out of the server HTML for the detail route', async ({ request }) => {
  const response = await request.get('/catalog/green-tea-mug');
  const html = await response.text();

  expect(html).toContain('Green tea mug');
  expect(html).not.toContain('Stored browser notes are available after hydration.');
});

test('restores the saved browser note after hydration without logging a mismatch', async ({ page }) => {
  const consoleErrors: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error') {
      consoleErrors.push(message.text());
    }
  });

  await page.addInitScript(() => {
    window.localStorage.setItem('angular-academy:ssr-saved-note', 'expanded');
  });
  await page.goto('/catalog/green-tea-mug');

  await expect(page.getByRole('heading', { name: 'Green tea mug' })).toBeVisible();
  await expect(page.getByText('Stored browser notes are available after hydration.')).toBeVisible();
  expect(consoleErrors.filter((entry) => /hydration|NG05/iu.test(entry))).toEqual([]);
});