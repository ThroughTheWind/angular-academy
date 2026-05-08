import { expect, test } from '@playwright/test';

test('proves the routed smoke path and shell landmarks in the browser', async ({ page }) => {
  await page.goto('/');

  await expect(page.getByRole('heading', { name: 'Phase 2 change operations center' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'Checkpoint sections' })).toBeVisible();

  await page.getByRole('link', { name: 'Requests' }).click();

  await expect(page).toHaveURL(/\/requests$/);
  await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();

  await page
    .locator('article.request-card')
    .filter({ hasText: 'Payments retry window' })
    .getByRole('link', { name: 'View' })
    .click();

  await expect(page).toHaveURL(/\/requests\/201$/);
  await expect(page.getByRole('heading', { name: 'Payments retry window' })).toBeVisible();
});

test('shows access-control warnings across the list and detail routes when coordinator access is disabled', async ({ page }) => {
  await page.goto('/requests');

  await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
  await page.getByLabel('Coordinator access').uncheck();

  const paymentsCard = page.locator('article.request-card').filter({ hasText: 'Payments retry window' });

  await expect(paymentsCard.getByRole('link', { name: 'Edit' })).toHaveCount(0);
  await expect(paymentsCard.getByText('Coordinator access is required for the edit route.')).toBeVisible();

  await paymentsCard.getByRole('link', { name: 'View' }).click();

  await expect(page).toHaveURL(/\/requests\/201$/);
  await expect(page.getByText('The edit route is guarded until coordinator access is enabled.')).toBeVisible();
});

test('creates a new request through the routed editor and lands on its detail page', async ({ page }) => {
  await page.goto('/requests/new');

  await page.getByLabel('Request title').fill('Queue drain release gate');
  await page.getByLabel('Owner').fill('Mina Shah');
  await page.getByLabel('Summary').fill(
    'Coordinate the queue drain release gate before the overnight batch reaches the customer-app handoff.',
  );
  await page.getByLabel('Status').selectOption('scheduled');
  await page.getByLabel('Risk').selectOption('high');
  await page.getByLabel('Scheduled date').fill('2026-05-21');
  await page.getByRole('checkbox', { name: /Require coordinator review/i }).check();
  await page.getByLabel('Rollback plan').fill(
    'Re-enable the previous queue gate and replay the release window from the last known good batch.',
  );

  await page.getByRole('button', { name: 'Create request' }).click();

  await expect(page).toHaveURL(/\/requests\/\d+$/);
  await expect(page.getByRole('heading', { name: 'Queue drain release gate' })).toBeVisible();
  await expect(page.getByText('Coordinator review:')).toBeVisible();
});