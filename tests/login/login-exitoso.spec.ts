// spec: specs/login-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login @HU-101', { tag: '@HU-101' }, () => {
  test('@HU-101 Login exitoso con standard_user (feliz)', async ({ page }) => {
    // 1. Ir a https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Llenar Username con standard_user y Password con secret_sauce
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await expect(page.getByPlaceholder('Username')).toHaveValue('standard_user');
    await expect(page.getByPlaceholder('Password')).toHaveValue('secret_sauce');

    // 3. Clic en Login
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(page.getByText('Products')).toBeVisible();
  });
});
