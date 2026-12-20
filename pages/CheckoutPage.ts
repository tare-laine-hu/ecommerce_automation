import { Page, Locator } from '@playwright/test';

export class CheckoutPage {
    readonly page: Page;

    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly emailInput: Locator;
    readonly mobnoInput: Locator;
    readonly addressInput: Locator;
    readonly stateInput: Locator;
    readonly cityInput: Locator;
    readonly pincode: Locator;
    readonly continueButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator('#firstname');
        this.lastName = page.locator('#lastname');
        this.emailInput = page.locator('#email');
        this.mobnoInput = page.locator('#phone');
        this.addressInput = page.locator('#address');
        this.stateInput = page.locator('#states');
        this.cityInput = page.locator('#city');
        this.pincode = page.locator('#pincode');
        this.continueButton = page.locator('#continue');
    }

    async navigateToCheckout(): Promise<void> {
        await this.page.goto('/checkout.php');
    }

    async fillCheckoutDetails(
        firstName: string,
        lastName: string,
        email: string,
        mobileNumber: string,
        address: string,
        state: string,
        city: string,
        pincode: string
    ): Promise<void> {
        await this.firstName.fill(firstName);
        await this.lastName.fill(lastName);
        await this.emailInput.fill(email);
        await this.mobnoInput.fill(mobileNumber);
        await this.addressInput.fill(address);
        await this.stateInput.fill(state);
        await this.cityInput.fill(city);
        await this.pincode.fill(pincode);
    }

    async placeOrder(): Promise<void> {
        await this.continueButton.click();
    }
}