// spec: specs/login-plan.md
// seed: tests/seed.spec.ts
import { test, expect } from '@playwright/test';

test.describe('Login @HU-101', { tag: '@HU-101' }, () => {
  test('@HU-101 Contraseña incorrecta muestra error (negativo)', async ({ page }) => {
    // 1. Ir a https://www.saucedemo.com
    await page.goto('https://www.saucedemo.com');
    await expect(page.getByRole('button', { name: 'Login' })).toBeVisible();

    // 2. Llenar Username con standard_user y Password con clave_invalida_123; clic en Login
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('clave_invalida_123');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL('https://www.saucedemo.com/');
    // falla intencional para demo de CI
    await expect(page.getByText('Epic sadface: Usuario o contraseña incorrectos')).toBeVisible();
  });
});
