import { test, expect } from '@playwright/test';

test('Verify application loads in browser', async ({ page, browserName }) => {
    await page.goto('/');

    console.log('Browser:', browserName);
    console.log('URL:', page.url());
    console.log('Title:', await page.title());

    await expect(page).toHaveTitle(/Sign In/);

    await expect(
        page.getByTestId('login-email-input')
    ).toBeVisible();

    await expect(
        page.getByPlaceholder('Password')
    ).toBeVisible();
});