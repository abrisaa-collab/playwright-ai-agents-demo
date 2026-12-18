# Playwright + agentes de IA: demo de pruebas E2E

## Objetivo del proyecto

Demostrar un flujo de pruebas end-to-end con [Playwright](https://playwright.dev) y sus agentes de IA (planner, generator y healer), sin perder el control humano sobre la calidad. El sitio bajo prueba es la demo pública [Sauce Demo](https://www.saucedemo.com).

Hoy el proyecto cubre el **login (historia `@HU-101`)** con 5 escenarios: uno feliz, tres negativos y uno de borde. El checkout (`@HU-102`) está pendiente.

## Estructura

```
.
├── CLAUDE.md                 # Reglas de calidad para los agentes de IA
├── .claude/agents/           # Definición de los agentes planner, generator y healer
├── specs/
│   └── login-plan.md         # Plan de pruebas aprobado (HU-101)
├── tests/
│   ├── seed.spec.ts          # Semilla: punto de partida de los agentes
│   └── login/                # Pruebas generadas a partir del plan
├── playwright.config.ts      # Solo chromium activo (Firefox pendiente de revisar)
└── .github/workflows/        # CI con GitHub Actions
```

## Instalación

Requisitos: Node.js LTS y npm.

```bash
npm ci
npx playwright install --with-deps chromium
```

## Cómo correr las pruebas

```bash
# Todas las pruebas
npx playwright test

# Solo las del login (historia HU-101)
npx playwright test --grep @HU-101

# Con el navegador visible
npx playwright test --headed

# Ver el reporte HTML de la última ejecución
npx playwright show-report
```

Solo está activo el proyecto **chromium**. Firefox y WebKit están comentados en `playwright.config.ts`, porque Firefox está pendiente de revisar.

## Reglas de calidad (CLAUDE.md)

Los agentes de IA deben cumplir estas reglas:

- Responder siempre en español.
- Nunca generar pruebas sin un plan aprobado en `specs/`.
- Cada escenario lleva un tag con el ID de la historia (por ejemplo, `@HU-101`).
- El healer solo puede cambiar locators; nunca modificar asserts. Si un assert parece incorrecto, debe detenerse y reportarlo.
- Preferir locators por rol o texto (`getByRole`, `getByText`) sobre CSS.
- Usar solo datos de prueba sintéticos.

## Flujo de trabajo

```
planner  →  revisión humana  →  generator  →  healer
```

1. **Planner**: explora el sitio en un navegador real a partir de `tests/seed.spec.ts` y escribe un plan en `specs/` con escenarios felices, negativos y de borde, cada uno con su tag de historia.
2. **Revisión humana**: una persona de QA lee el plan y lo corrige o lo completa. Por ejemplo, aquí se agregó el escenario de usuario no registrado. Sin esta aprobación no se generan pruebas.
3. **Generator**: reproduce cada escenario del plan en vivo y escribe el archivo `.spec.ts` correspondiente, con los asserts exactos del plan.
4. **Healer**: si una prueba falla porque cambió la interfaz, repara **solo los locators**. Si el problema está en un assert, se detiene y lo reporta a una persona.

## Datos de prueba

Solo se usan datos sintéticos y las credenciales públicas que publica el propio Sauce Demo (`standard_user`, `locked_out_user`, `secret_sauce`). El repositorio no contiene credenciales reales ni datos personales.

## Mi revisión como QA

<!-- Escribe aquí tus notas: qué revisaste del plan, qué cambiaste, riesgos y próximos pasos. -->

- **Fecha:**
- **Plan revisado:**
- **Cambios que pedí al plan:**
- **Observaciones sobre las pruebas generadas:**
- **Riesgos o pendientes:**
