import { test, expect } from '@playwright/test';

test.describe('E2E - Sort and add to cart', () => {

  test('E2E03 - sort low to high, add lowest priced product, checkout, logout @smoke', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);

    // Sort price low to high, add the first product
    await page.selectOption('[data-test="product-sort-container"]', 'lohi');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$7.99');
    await page.locator('.inventory_item button').first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Cart
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Onesie');

    // Checkout
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Jane');
    await page.fill('[data-test="lastName"]', 'Smith');
    await page.fill('[data-test="postalCode"]', '500081');
    await page.click('[data-test="continue"]');
    await expect(page.locator('.summary_subtotal_label')).toContainText('$7.99');
    await page.click('[data-test="finish"]');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Logout
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

  test('E2E04 - sort high to low, add highest priced product, checkout, logout @smoke', async ({ page }) => {
    // Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');
    await expect(page).toHaveURL(/inventory.html/);

    // Sort price high to low, add the first product
    await page.selectOption('[data-test="product-sort-container"]', 'hilo');
    await expect(page.locator('.inventory_item_price').first()).toHaveText('$49.99');
    await page.locator('.inventory_item button').first().click();
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // Cart
    await page.click('.shopping_cart_link');
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.cart_item .inventory_item_name')).toHaveText('Sauce Labs Fleece Jacket');

    // Checkout
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Jane');
    await page.fill('[data-test="lastName"]', 'Smith');
    await page.fill('[data-test="postalCode"]', '500081');
    await page.click('[data-test="continue"]');
    await expect(page.locator('.summary_subtotal_label')).toContainText('$49.99');
    await page.click('[data-test="finish"]');
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');

    // Logout
    await page.click('#react-burger-menu-btn');
    await page.click('#logout_sidebar_link');
    await expect(page).toHaveURL('https://www.saucedemo.com/');
  });

});