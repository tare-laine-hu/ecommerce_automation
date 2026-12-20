
import { test, expect } from '../../fixtures/test-fixtures';
import { ProductsPage } from '../../pages/ProductsPage';


test.beforeEach(async ({ page }) => {
    const productsPage = new ProductsPage(page);

    await productsPage.navigateToMensWear();
    await productsPage.addToCart();

    await page.goto('/cart.php');
});

test('Verify cart product details', async ({ cartPage  }) => {
  
    await expect(cartPage.productName).toHaveText('Black T-Shirt');
    await expect(cartPage.productPrice).toHaveText('$150');
    await expect(cartPage.productTotal).toHaveText('$150');
    await expect(cartPage.quantityInput).toHaveValue('1');
});

test('Update product quantity', async ({ cartPage }) => {


    await cartPage.updateQuantity('2');

    await expect(cartPage.quantityInput).toHaveValue('2');
});

test('Remove product from cart', async ({ cartPage }) => {


    await cartPage.removeProduct();

    await expect(cartPage.productName).toHaveCount(0);
});


test('Add product and verify cart using multiple fixtures', async ({
    productsPage,
    cartPage,
    page
}) => {

    // Navigate to Men's Wear
    await productsPage.navigateToMensWear();

    // Add product to cart
    await productsPage.addToCart();

    // Navigate to cart
    await page.goto('/cart.php');

    // Verify product details
    await expect(cartPage.productName).toHaveText('Black T-Shirt');
    await expect(cartPage.productPrice).toHaveText('$150');
});
