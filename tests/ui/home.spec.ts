import { test, expect } from '@playwright/test';

test('Shop homepage loads successfully', async ({ page }) => {
    await page.goto('/');

    await expect(page).toHaveTitle(/QA Automation Labs/i);
});