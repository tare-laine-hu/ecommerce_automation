
import { test, expect } from '@playwright/test';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { ProductsPage } from '../../pages/ProductsPage';
import { ConfirmationPage } from '../../pages/ConfirmationPage';
import { ThankYouPage } from '../../pages/ThankYouPage';
import checkoutData from '../../testdata/checkout.json';

const customers = [
    { name: 'John Doe', data: checkoutData.validCustomer },
    { name: 'David Smith', data: checkoutData.secondCustomer },
];

for (const customer of customers) {
    test.describe(`Checkout - ${customer.name}`, () => {

        test.beforeEach(async ({ page }) => {
            const productsPage = new ProductsPage(page);

            await productsPage.navigateToMensWear();
            await productsPage.addToCart();
            await page.goto('/checkout.php');
        });

        test(`Complete checkout for ${customer.name}`, async ({ page }) => {
            const checkoutPage = new CheckoutPage(page);
            const confirmationPage = new ConfirmationPage(page);
            const thankYouPage = new ThankYouPage(page);

            // Fill checkout details
            await checkoutPage.fillCheckoutDetails(
                customer.data.firstName,
                customer.data.lastName,
                customer.data.email,
                customer.data.mobileNumber,
                customer.data.address,
                customer.data.state,
                customer.data.city,
                customer.data.pincode
            );

            // Verify checkout details
            await expect(checkoutPage.firstName).toHaveValue(customer.data.firstName);
            await expect(checkoutPage.lastName).toHaveValue(customer.data.lastName);
            await expect(checkoutPage.emailInput).toHaveValue(customer.data.email);
            await expect(checkoutPage.mobnoInput).toHaveValue(customer.data.mobileNumber);
            await expect(checkoutPage.addressInput).toHaveValue(customer.data.address);
            await expect(checkoutPage.stateInput).toHaveValue(customer.data.state);
            await expect(checkoutPage.cityInput).toHaveValue(customer.data.city);
            await expect(checkoutPage.pincode).toHaveValue(customer.data.pincode);

            // Continue to confirmation
            await checkoutPage.placeOrder();
            await confirmationPage.verifyConfirmationPage();

            await expect(confirmationPage.placeOrderButton).toBeVisible();

            // Place the order
            await confirmationPage.placeOrder();

            // Verify successful order placement
            await thankYouPage.verifyThankYouPage();
            await expect(thankYouPage.successTitle).toHaveText(
                '🎉 Thank You for Your Order!'
            );
            await expect(thankYouPage.successMessage).toHaveText(
                'Your order has been placed successfully.'
            );
        });
    });
}
