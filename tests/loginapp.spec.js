import { test, expect } from '@playwright/test';
const LoginPage=require('../Pages/login');

test('Login to app using POM', async ({ page }) => {
  await page.goto('https://practicetestautomation.com/practice-test-login/');

  // Expect a title "to contain" a substring.
  const loginPage=new LoginPage(page);
  await loginPage.LogintoApplication('student','Password123');
  
});