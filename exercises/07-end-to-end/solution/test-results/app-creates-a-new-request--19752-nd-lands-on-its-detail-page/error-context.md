# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: app.spec.ts >> creates a new request through the routed editor and lands on its detail page
- Location: tests\app.spec.ts:41:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByRole('heading', { name: 'Queue drain release gate' })
Expected: visible
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByRole('heading', { name: 'Queue drain release gate' })

```

# Page snapshot

```yaml
- main [ref=e3]:
  - generic [ref=e4]:
    - generic [ref=e5]:
      - paragraph [ref=e6]: Angular Academy checkpoint
      - heading "Phase 2 change operations center" [level=1] [ref=e7]
      - paragraph [ref=e8]: This checkpoint turns the Phase 2 modules into one CRUD workflow. The app boots from HTTP data, keeps feature state in an injected store, edits requests through a reactive form, and uses routing, a guard, and a resolver to keep screen ownership clear.
    - generic [ref=e9]:
      - generic [ref=e10]: Coordinator access
      - checkbox "Coordinator access" [checked] [ref=e11]
  - navigation "Checkpoint sections" [ref=e12]:
    - link "Overview" [ref=e13] [cursor=pointer]:
      - /url: /overview
    - link "Requests" [ref=e14] [cursor=pointer]:
      - /url: /requests
    - link "New request" [ref=e15] [cursor=pointer]:
      - /url: /requests/new
  - generic [ref=e16]:
    - generic [ref=e19]:
      - generic [ref=e20]:
        - generic [ref=e21]:
          - paragraph [ref=e22]: Request detail
          - heading "Payments retry window" [level=2] [ref=e23]
          - paragraph [ref=e24]: Move payment retry jobs into the new queue window so failed settlements recover without manual replay.
        - generic [ref=e25]:
          - link "Back to workspace" [ref=e26] [cursor=pointer]:
            - /url: /requests
          - link "Edit request" [ref=e27] [cursor=pointer]:
            - /url: /requests/201/edit
      - generic [ref=e28]:
        - article [ref=e29]:
          - heading "Operational context" [level=3] [ref=e30]
          - generic [ref=e31]:
            - term [ref=e32]: Owner
            - definition [ref=e33]: Nadia Ross
            - term [ref=e34]: Environment
            - definition [ref=e35]: Payments
            - term [ref=e36]: Status
            - definition [ref=e37]: Review
            - term [ref=e38]: Risk
            - definition [ref=e39]: Medium risk
            - term [ref=e40]: Scheduled
            - definition [ref=e41]: May 14, 2026
            - term [ref=e42]: Updated
            - definition [ref=e43]: May 5, 2026, 10:30
        - article [ref=e44]:
          - heading "Execution notes" [level=3] [ref=e45]
          - list [ref=e46]:
            - listitem [ref=e47]:
              - strong [ref=e48]: "Coordinator review:"
              - text: Required before release.
            - listitem [ref=e49]:
              - strong [ref=e50]: "Rollback plan:"
              - text: Re-enable the current retry worker pool and restore the existing queue schedule from the previous deployment config.
            - listitem [ref=e51]:
              - strong [ref=e52]: "Route ownership:"
              - text: the record was resolved before the page rendered.
          - button "Delete request" [ref=e54] [cursor=pointer]
    - complementary [ref=e55]:
      - heading "What this checkpoint reinforces" [level=2] [ref=e56]
      - list [ref=e57]:
        - listitem [ref=e58]: feature state owned by an injected store service
        - listitem [ref=e59]: HTTP bootstrap data mapped into UI-friendly records
        - listitem [ref=e60]: reactive forms with conditional validation
        - listitem [ref=e61]: route structure, guards, and resolvers working together
```

# Test source

```ts
  1  | import { expect, test } from '@playwright/test';
  2  | 
  3  | test('proves the routed smoke path and shell landmarks in the browser', async ({ page }) => {
  4  |   await page.goto('/');
  5  | 
  6  |   await expect(page.getByRole('heading', { name: 'Phase 2 change operations center' })).toBeVisible();
  7  |   await expect(page.getByRole('navigation', { name: 'Checkpoint sections' })).toBeVisible();
  8  | 
  9  |   await page.getByRole('link', { name: 'Requests' }).click();
  10 | 
  11 |   await expect(page).toHaveURL(/\/requests$/);
  12 |   await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
  13 | 
  14 |   await page
  15 |     .locator('article.request-card')
  16 |     .filter({ hasText: 'Payments retry window' })
  17 |     .getByRole('link', { name: 'View' })
  18 |     .click();
  19 | 
  20 |   await expect(page).toHaveURL(/\/requests\/201$/);
  21 |   await expect(page.getByRole('heading', { name: 'Payments retry window' })).toBeVisible();
  22 | });
  23 | 
  24 | test('shows access-control warnings across the list and detail routes when coordinator access is disabled', async ({ page }) => {
  25 |   await page.goto('/requests');
  26 | 
  27 |   await expect(page.getByRole('heading', { name: 'Release requests' })).toBeVisible();
  28 |   await page.getByLabel('Coordinator access').uncheck();
  29 | 
  30 |   const paymentsCard = page.locator('article.request-card').filter({ hasText: 'Payments retry window' });
  31 | 
  32 |   await expect(paymentsCard.getByRole('link', { name: 'Edit' })).toHaveCount(0);
  33 |   await expect(paymentsCard.getByText('Coordinator access is required for the edit route.')).toBeVisible();
  34 | 
  35 |   await paymentsCard.getByRole('link', { name: 'View' }).click();
  36 | 
  37 |   await expect(page).toHaveURL(/\/requests\/201$/);
  38 |   await expect(page.getByText('The edit route is guarded until coordinator access is enabled.')).toBeVisible();
  39 | });
  40 | 
  41 | test('creates a new request through the routed editor and lands on its detail page', async ({ page }) => {
  42 |   await page.goto('/requests/new');
  43 | 
  44 |   await page.getByLabel('Request title').fill('Queue drain release gate');
  45 |   await page.getByLabel('Owner').fill('Mina Shah');
  46 |   await page.getByLabel('Summary').fill(
  47 |     'Coordinate the queue drain release gate before the overnight batch reaches the customer-app handoff.',
  48 |   );
  49 |   await page.getByLabel('Status').selectOption('scheduled');
  50 |   await page.getByLabel('Risk').selectOption('high');
  51 |   await page.getByLabel('Scheduled date').fill('2026-05-21');
  52 |   await page.getByRole('checkbox', { name: /Require coordinator review/i }).check();
  53 |   await page.getByLabel('Rollback plan').fill(
  54 |     'Re-enable the previous queue gate and replay the release window from the last known good batch.',
  55 |   );
  56 | 
  57 |   await page.getByRole('button', { name: 'Create request' }).click();
  58 | 
  59 |   await expect(page).toHaveURL(/\/requests\/\d+$/);
> 60 |   await expect(page.getByRole('heading', { name: 'Queue drain release gate' })).toBeVisible();
     |                                                                                 ^ Error: expect(locator).toBeVisible() failed
  61 |   await expect(page.getByText('Coordinator review:')).toBeVisible();
  62 | });
```