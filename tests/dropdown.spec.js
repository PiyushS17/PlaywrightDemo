import { test, expect } from '@playwright/test';

test('Select values from dropdown', async ({ page }) => {
  await page.goto('https://freelance-learn-automation.vercel.app/signup');

  // Expect a title "to contain" a substring.
  await page.locator    ('#state').selectOption('Goa');
});