
import { test as setup } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('Authenticate user', async ({ page }) => {

    const loginPage = new LoginPage(page);

    // Navigate to login page
    await loginPage.navigateToLoginPage();

    // Perform login
    await loginPage.login('demo@demo.com', 'demo');

    // Wait for successful login
    await page.waitForURL('**/shop.php');

    // Save authentication state
    await page.context().storageState({
        path: authFile,
    });
});




// setup('Authenticate user', async ({ page }) => {
//     await page.goto('/');

//     console.log('Current URL:', page.url());
//     console.log('Page title:', await page.title());

//     console.log(
//         'Email locator count:',
//         await page.getByTestId('login-email-input').count()
//     );

//     console.log(
//         'Page content:',
//         await page.locator('body').innerText()
//     );

//     await page.screenshot({
//         path: 'setup-debug.png',
//         fullPage: true,
//     });
// });
