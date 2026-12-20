
import { Page, Locator } from '@playwright/test';

export class CartPage {
    readonly page: Page;
    readonly productName: Locator;
    readonly productPrice: Locator;
    readonly productTotal: Locator;
    readonly quantityInput: Locator;
    readonly removeButton: Locator;

    constructor(page: Page) {
        this.page = page;

        this.productName = page.getByTestId('cart-item-name-21');
        this.productPrice = page.getByTestId('cart-item-price-21');
        this.productTotal = page.getByTestId('cart-item-total-21');
        this.quantityInput = page.getByTestId('cart-qty-21');
        this.removeButton = page.getByTestId('cart-remove-21');
    }


async updateQuantity(quantity: string): Promise<void> {
    await this.quantityInput.fill(quantity);
}

async removeProduct(): Promise<void> {
    await this.removeButton.click();
}

}
