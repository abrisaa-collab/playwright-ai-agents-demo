// spec: specs/login-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login @HU-101', { tag: '@HU-101' }, () => {
  test('@HU-101 Usuario no registrado no puede entrar (negativo)', async ({ page }) => {
    // 1. Ir a https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Llenar Username con usuario_inexistente_qa y Password con secret_sauce; clic en Login
    await page.getByPlaceholder('Username').fill('usuario_inexistente_qa');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    await expect(page.getByText('Epic sadface: Username and password do not match any user in this service')).toBeVisible();
  });
});
