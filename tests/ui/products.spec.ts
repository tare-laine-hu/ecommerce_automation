
import { test, expect } from '../../fixtures/test-fixtures';
import { generateRandomEmail, generateRandomUsername, generateFutureDate, generateRandomNumber } from '../../utils/test-data-generator';



test.describe('Products Page Tests', () => {

        test.beforeAll(async () => {
            console.log('Starting Products Page Tests');
        });


        test.beforeEach(async ({ productsPage }) => {
            await productsPage.navigateToMensWear();
        });

        test('Verify product details and add to cart', async ({ productsPage }) => {
            const email = generateRandomEmail();
            const username = generateRandomUsername();
            const futureDate = generateFutureDate(7);
            const randomNumber = generateRandomNumber(1000, 9999);
            console.log('Generated Email:', email);
            console.log('Generated Username:', username);
            console.log('Generated Future Date:', futureDate);
            console.log('Generated Random Number:', randomNumber);
            await productsPage.ProductLink.click();
            await expect.soft(productsPage.productName).toHaveText('Black T-Shirt');
            await expect.soft(productsPage.productPrice).toHaveText('$150');
            await expect.soft(productsPage.addToCartButton).toBeVisible();
            await expect(productsPage.addToCartButton).toBeEnabled();
            await productsPage.addToCart();
        });

        test.afterEach(async ({ page }) => {
        console.log('Test execution completed');
        });

        test.afterAll(async () => {
        console.log('Products Page Tests Completed');
        });

});