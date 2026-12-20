import { test, expect } from '@playwright/test';
import { LoginPage } from '../../pages/LoginPage';
test.use({storageState: {cookies: [], origins: [],}});

test('Login page displays required fields', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
});

test('User should be able to login successfully', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.navigateToLoginPage();

    await loginPage.login('demo@demo.com', 'demo');

    // We will add the success assertion after confirming
    // the actual post-login page behavior.
    await expect(page).toHaveURL(/shop\.php/);
});