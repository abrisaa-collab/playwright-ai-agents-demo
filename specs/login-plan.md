# Plan de pruebas: Login de Swag Labs

## Application Overview

Plan breve del login de https://www.saucedemo.com (historia @HU-101). Solo datos públicos de la demo. Mensajes verificados en vivo.

## Test Scenarios

### 1. Login @HU-101

**Seed:** `tests/seed.spec.ts`

#### 1.1. @HU-101 Login exitoso con standard_user (feliz)

**File:** `tests/login/login-exitoso.spec.ts`

**Steps:**
  1. Ir a https://www.saucedemo.com
    - expect: Se muestra el formulario Login
  2. Llenar getByPlaceholder('Username') con standard_user y getByPlaceholder('Password') con secret_sauce
    - expect: Ambos campos con valor
  3. Clic en getByRole('button',{name:'Login'})
    - expect: URL https://www.saucedemo.com/inventory.html
    - expect: Se ve el encabezado 'Products' (getByText('Products'))

#### 1.2. @HU-101 Contraseña incorrecta muestra error (negativo)

**File:** `tests/login/login-password-incorrecta.spec.ts`

**Steps:**
  1. Ir a https://www.saucedemo.com
    - expect: Se muestra el formulario Login
  2. Llenar Username con standard_user y Password con clave_invalida_123; clic en Login
    - expect: Permanece en la página de login
    - expect: Se muestra 'Epic sadface: Username and password do not match any user in this service' (getByText)

#### 1.3. @HU-101 Usuario bloqueado locked_out_user no puede entrar (negativo)

**File:** `tests/login/login-usuario-bloqueado.spec.ts`

**Steps:**
  1. Ir a https://www.saucedemo.com
    - expect: Se muestra el formulario Login
  2. Llenar Username con locked_out_user y Password con secret_sauce; clic en Login
    - expect: Se muestra 'Epic sadface: Sorry, this user has been locked out.'
    - expect: La URL no es /inventory.html

#### 1.4. @HU-101 Usuario no registrado no puede entrar (negativo)

**File:** `tests/login/login-usuario-no-registrado.spec.ts`

**Steps:**
  1. Ir a https://www.saucedemo.com
    - expect: Se muestra el formulario Login
  2. Llenar Username con usuario_inexistente_qa (dato sintético, no registrado) y Password con secret_sauce; clic en Login
    - expect: Permanece en la página de login (URL https://www.saucedemo.com/)
    - expect: Se muestra 'Epic sadface: Username and password do not match any user in this service' (getByText)

#### 1.5. @HU-101 Campos vacíos y usuario en mayúsculas (borde)

**File:** `tests/login/login-bordes.spec.ts`

**Steps:**
  1. Ir al sitio y hacer clic en Login con ambos campos vacíos
    - expect: Se muestra 'Epic sadface: Username is required'
  2. Llenar solo Username con standard_user y clic en Login
    - expect: Se muestra 'Epic sadface: Password is required'
  3. Recargar; llenar Username con STANDARD_USER y Password con secret_sauce; clic en Login
    - expect: Se muestra 'Epic sadface: Username and password do not match any user in this service' (el usuario distingue mayúsculas)
    - expect: No se llega al inventario
