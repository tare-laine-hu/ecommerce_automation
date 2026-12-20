
import { test, expect } from '@playwright/test';

test('Authenticated user can access the shop', async ({ page }) => {

    await page.goto('/shop.php');

    await expect(page).toHaveURL(/shop\.php/);

    await expect(page).toHaveTitle(/Shop/i);

});