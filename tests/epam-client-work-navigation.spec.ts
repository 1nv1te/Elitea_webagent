import { test, expect } from '@playwright/test';

test.describe('EPAM Website Navigation Test', () => {
  test('Navigate to Client Work page from Services', async ({ page }) => {
    // Step 1: Navigate to EPAM homepage
    await test.step('Navigate to EPAM homepage', async () => {
      await page.goto('https://www.epam.com/');
      await expect(page).toHaveTitle(/EPAM | Software Engineering & Product Development Services/);
    });

    // Step 2: Navigate to Services page
    await test.step('Navigate to Services page', async () => {
      await page.goto('https://www.epam.com/services');
      await expect(page).toHaveTitle(/Services | EPAM/);
    });

    // Step 3: Click on "Explore Our Client Work" link
    await test.step('Click on "Explore Our Client Work" link', async () => {
      await page.getByRole('link', { name: 'Explore Our Client Work' }).click();
      await expect(page).toHaveURL(/.*\/services\/client-work/);
    });

    // Step 4: Verify that "Client Work" text is visible on the page
    await test.step('Verify "Client Work" text is visible', async () => {
      // Check for the Client Work heading
      const clientWorkHeading = page.locator('text="Client Work"').first();
      await expect(clientWorkHeading).toBeVisible();
      
      // Verify page title
      await expect(page).toHaveTitle('Client Work');
    });
  });
});