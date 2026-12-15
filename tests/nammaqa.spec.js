import {test,expect} from '@playwright/test';
import 'dotenv/config';

test('@welcome Verify NammaQA home page', async ({page}) => {
    await page.goto(process.env.baseUrl);
    await expect(page).toHaveTitle(/NammaQA/);
    // await expect(page.getByAltText('NammaQA Logo')).toBeVisible();
    await expect(page.getByRole('link', {name: 'NammaQA'})).toBeVisible();
});

test('@login Verify NammaQA login page', async ({page}) => {
    await page.goto(process.env.baseUrl);
    await expect(page).toHaveTitle(/NammaQA/);
    await expect(page.getByRole('link', {name: 'NammaQA'})).toBeVisible();
    await page.getByRole('link', {name: 'Login'}).click();
    await page.locator("svg[class*='lucide lucide-x']").click();
    await expect(page).toHaveTitle(/NammaQA/);
    await expect(page.getByRole('heading', {name: 'Log in'})).toBeVisible();
    await expect(page.locator("[id='loginId']")).toBeVisible();
    await expect(page.getByPlaceholder('Enter your password')).toBeVisible();
    await expect(page.getByRole('button', {name: 'Log in'})).toBeVisible();
});

test('@programcompiler Navigate to Program Compiler page', async ({page}) => {
    await page.goto(process.env.baseUrl);
    await expect(page).toHaveTitle(/NammaQA/);
    await expect(page.getByRole('link', {name: 'NammaQA'})).toBeVisible();
    await page.locator("svg[class*='lucide lucide-x']").click();
    await page.getByRole('button', {name: 'Abhyasa '}).hover();
    await page.getByRole('link', {name: 'Programming Compiler'}).click();
    await expect(page).toHaveURL(/programming-compiler/);
    const compiler = page.frameLocator("[title='Online Programming Compiler']");
    await expect(compiler.getByRole('button', {name: 'Run'})).toBeVisible();
})