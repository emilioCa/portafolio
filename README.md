# Portafolio · Emilio Calisto Martínez

[![CI/CD](https://github.com/emilioCa/portafolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/emilioCa/portafolio/actions/workflows/deploy.yml)

Mi portafolio y CV como desarrollador backend y fullstack: **[emilioca.github.io/portafolio](https://emilioca.github.io/portafolio/)**

## Características

- Español e inglés, con tema claro y oscuro.
- CV en PDF en ambos idiomas, generado desde la misma página en cada despliegue.
- Sin framework ni dependencias de JavaScript en el navegador.
- Diseño adaptable, navegación por teclado y soporte para movimiento reducido.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Sitio | HTML, CSS y JavaScript (módulos ES) |
| PDF y pruebas | Playwright |
| Validación | html-validate |
| CI/CD | GitHub Actions, GitHub Pages y Dependabot |

## Desarrollo local

Requiere Node.js 22 o superior.

```bash
npm install
npx playwright install chromium

npm run dev       # sitio en http://127.0.0.1:3000 (sin los PDF)
npm run lint      # valida el HTML
npm run build     # genera dist/ con el sitio y los PDF
npm run preview   # sirve dist/ en http://127.0.0.1:4173
npm test          # pruebas sobre dist/ (requiere build)
```

## Despliegue

Cada pull request valida el HTML, construye el sitio y ejecuta las pruebas en escritorio y móvil. Al llegar a `main`, si todo pasa, GitHub Actions publica `dist/` en GitHub Pages.

## Estructura

```
index.html      contenido en español
css/            estilos de pantalla y formato CV (print.css)
js/             comportamiento y traducciones (i18n.js)
scripts/        servidor local y generación de dist/
tests/          pruebas con Playwright
```
