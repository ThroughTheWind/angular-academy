import { expect, test } from '@playwright/test';

test('loads the routed accessibility review path into the request workspace', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Phase 2 change operations center' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Checkpoint sections' })).toBeVisible();

  await page.getByRole('link', { name: 'New request' }).click();

  await expect(page).toHaveURL(/\/requests\/new$/);
  await expect(page.getByRole('heading', { name: 'Create release request' })).toBeVisible();
});

test.skip('announces routed loading feedback while the workspace waits on HTTP data', async () => {
  // Replace this skipped placeholder with a feedback review assertion.
});

test.skip('moves focus to the first invalid field and uses contextual action names', async () => {
  // Replace this skipped placeholder with focus and semantic review assertions.
});