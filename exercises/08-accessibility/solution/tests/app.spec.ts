import { expect, test } from '@playwright/test';

test('announces routed loading feedback while the request workspace waits on HTTP data', async ({ page }) => {
  await page.route('**/workflow-requests.json', async (route) => {
    const response = await route.fetch();

    await new Promise((resolve) => setTimeout(resolve, 600));

    await route.fulfill({ response });
  });

  await page.goto('/requests');

  await expect(page.getByRole('status')).toContainText('Fetching the request catalog.');
  await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
});

test('gives routed action links contextual accessible names in the workspace', async ({ page }) => {
  await page.goto('/requests');

  await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'View Payments retry window request' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Edit Payments retry window request' })).toBeVisible();
});

test('moves focus to the first invalid field and announces the validation summary on invalid submit', async ({ page }) => {
  await page.goto('/requests/new');

  await page.getByRole('button', { name: 'Create request' }).click();

  await expect(page.getByRole('alert')).toContainText('Review the required fields before saving this request.');
  await expect(page.getByLabel('Request title')).toBeFocused();
  await expect(page.getByText('Give the request a short title with at least five characters.')).toBeVisible();
});