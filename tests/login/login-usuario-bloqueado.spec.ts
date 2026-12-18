// spec: specs/login-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login @HU-101', { tag: '@HU-101' }, () => {
  test('@HU-101 Usuario bloqueado locked_out_user no puede entrar (negativo)', async ({ page }) => {
    // 1. Ir a https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Llenar Username con locked_out_user y Password con secret_sauce; clic en Login
    await page.getByPlaceholder('Username').fill('locked_out_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByText('Epic sadface: Sorry, this user has been locked out.')).toBeVisible();
    await expect(page).not.toHaveURL(/\/inventory\.html/);
  });
});
