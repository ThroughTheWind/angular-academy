import { expect, test } from '@playwright/test';

test('loads the routed smoke path from overview into the request workspace', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Phase 2 change operations center' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Checkpoint sections' })).toBeVisible();

  await page.getByRole('link', { name: 'Requests' }).click();

  await expect(page).toHaveURL(/\/requests$/);
  await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
});

test.skip('shows access-control warnings when coordinator access is disabled', async () => {
  // Replace this skipped placeholder with an access-control browser journey.
});

test.skip('creates a new request and lands on its detail route', async () => {
  // Replace this skipped placeholder with a routed submission journey.
});