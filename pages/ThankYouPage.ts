import { Page, Locator } from '@playwright/test';

export class ThankYouPage {
    readonly page: Page;
    readonly successTitle: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {
        this.page = page;
        this.successTitle = page.getByTestId('order-success-title');
        this.successMessage = page.getByTestId('order-success-message');
    }

    async verifyThankYouPage(): Promise<void> {
        await this.page.waitForURL('/thanks.php');
    }
}