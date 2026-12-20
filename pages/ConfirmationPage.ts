import { Page, Locator } from '@playwright/test';

export class ConfirmationPage {
    readonly page: Page;
    readonly placeOrderButton: Locator;

    constructor(page : Page){
        this.page = page;

        this.placeOrderButton = page.getByRole('link', {name: 'Place Order',exact: true,})
        
    }
    async verifyConfirmationPage(): Promise<void> {
     await this.page.waitForURL('**/confirm.php');
    }

    async placeOrder(): Promise<void> {
     await this.placeOrderButton.click();
    }


}