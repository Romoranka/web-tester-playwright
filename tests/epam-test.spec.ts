import { test, expect } from '@playwright/test';

test('EPAM Client Work page navigation and visibility', async ({ page }) => {
  // Step 1: Navigate to EPAM homepage
  await page.goto('https://www.epam.com/');
  await page.screenshot({ path: 'epam-step1-homepage.png', fullPage: true });

  // Step 2: Hover over "Services" in the header menu
  await page.getByRole('navigation').getByText('Services').hover();
  await page.screenshot({ path: 'epam-step2-services-hover.png', fullPage: true });

  // Step 3: Click the "Explore Our Client Work" link
  await page.getByText('Explore Our Client Work', { exact: false }).click();
  await page.screenshot({ path: 'epam-step3-client-work-click.png', fullPage: true });

  // Step 4: Verify that the "Client Work" text is visible on the page
  await expect(page.getByText('Client Work', { exact: false })).toBeVisible();
  await page.screenshot({ path: 'epam-step4-client-work-visible.png', fullPage: true });
});
