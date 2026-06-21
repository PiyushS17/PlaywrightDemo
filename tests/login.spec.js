import { test, expect } from '@playwright/test';
const testData = JSON.parse(JSON.stringify(require("../testdata.json")))


test.describe('Data driven login test', () => {

    for (const data of testData) {
        test.describe(`Login with users ${data.id}`, () => {


            test('Login test', async ({ page }) => {
                await page.goto('https://practicetestautomation.com/practice-test-login/');
                await page.locator("//input[@id='username']").fill(data.username);
                await page.locator("//input[@id='password']").fill(data.password);

            });
        });
    }
});
