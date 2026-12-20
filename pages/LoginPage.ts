import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page : Page
    readonly emailInput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailInput = page.getByTestId('login-email-input');
        this.passwordInput = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button', {
            name: 'Login',
            exact: true,
        });
    }

    async navigateToLoginPage(): Promise<void> {
        await this.page.goto('/', {
        waitUntil: 'domcontentloaded',
        timeout: 60000
    });
    }

    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

}   


/* 
- Class → Reusability.
- Constructor → Initialization.
- Locators → Identify page elements.
- Methods → Perform page actions.
*/