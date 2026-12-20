import { Page, Locator } from '@playwright/test';

export class ProductsPage {
   readonly page : Page
   readonly ProductLink : Locator
   readonly productName : Locator
   readonly productPrice : Locator
   readonly addToCartButton: Locator;

   constructor(page : Page){
    this.page = page

    this.ProductLink = page.locator('//a[text()="Black T-Shirt"]')
    
    this.productName = page.getByTestId(
    'product-detail-name'
    );
    
    this.productPrice = page.getByTestId(
    'product-detail-price'
    );
    
    this.addToCartButton = page.getByTestId(
    'add-to-cart-21'
    );   
}
    async addToCart(): Promise<void> {
    await this.addToCartButton.click();
    }

    async navigateToMensWear(): Promise<void> {
    await this.page.goto('/mens-wear.php');
    }


}