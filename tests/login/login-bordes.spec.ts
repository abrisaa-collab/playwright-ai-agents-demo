// spec: specs/login-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login @HU-101', { tag: '@HU-101' }, () => {
  test('@HU-101 Campos vacíos y usuario en mayúsculas (borde)', async ({ page }) => {
    // 1. Ir al sitio y hacer clic en Login con ambos campos vacíos
    await page.goto('https://www.saucedemo.com');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Username is required')).toBeVisible();

    // 2. Llenar solo Username con standard_user y clic en Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Password is required')).toBeVisible();

    // 3. Recargar; llenar Username con STANDARD_USER y Password con secret_sauce; clic en Login
    await page.reload();
    await page.getByPlaceholder('Username').fill('STANDARD_USER');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
    await expect(page).not.toHaveURL(/\/inventory\.html/);
  });
});
