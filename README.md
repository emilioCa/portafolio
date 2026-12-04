# Portafolio · Emilio Calisto Martínez

[![CI/CD](https://github.com/emilioCa/portafolio/actions/workflows/deploy.yml/badge.svg)](https://github.com/emilioCa/portafolio/actions/workflows/deploy.yml)

Mi portafolio y CV como desarrollador backend y fullstack: **[emilioca.github.io/portafolio](https://emilioca.github.io/portafolio/)**

## Características

- Contenido en Markdown con campos validados: si falta un dato o una traducción, no se publica.
- Páginas propias en español e inglés, con tema claro y oscuro.
- CV en PDF en ambos idiomas, generado desde el mismo contenido en cada despliegue.
- Diagramas escritos como texto (Mermaid) y convertidos a SVG durante el build.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Sitio | Astro, TypeScript y CSS |
| Contenido | Markdown y Mermaid |
| PDF y pruebas | Playwright |
| Validación | astro check y html-validate |
| CI/CD | GitHub Actions, GitHub Pages y Dependabot |

## Actualizar el contenido

| Para cambiar | Edita |
| --- | --- |
| Proyectos | `src/content/proyectos/{es,en}/` |
| Cargos | `src/content/experiencia/{es,en}/` |
| Presentación, cifras y contacto | `src/data/perfil.ts` |
| Tecnologías | `src/data/tecnologias.ts` |
| Habilidades | `src/data/habilidades.ts` |
| Educación e idiomas | `src/data/formacion.ts` |
| Menú, botones y títulos | `src/i18n/ui.ts` |

### Agregar un proyecto o un cargo

1. Copia `plantillas/proyecto.md` o `plantillas/cargo.md` en la carpeta `es/` correspondiente. El nombre del archivo será la dirección de la página: `mi-proyecto.md` → `/proyectos/mi-proyecto/`.
2. Crea la traducción en `en/` **con el mismo nombre de archivo**.
3. Quita `borrador: true` en ambos archivos.
4. Revisa el resultado con `npm run dev` y súbelo.

La tarjeta, la página del proyecto, la trayectoria y el CV se actualizan solos.

### Agregar un diagrama

- **Flujo simple:** la lista `flujo` del proyecto, que aparece en la tarjeta y en su página.
- **Arquitectura, secuencia u otros:** un bloque `mermaid` en el texto del proyecto. Puedes probarlo en [mermaid.live](https://mermaid.live).
- **Diseño libre:** exporta un SVG desde draw.io o Excalidraw, guárdalo en `src/content/proyectos/diagramas/` e insértalo con `![Descripción](../diagramas/archivo.svg)`.

## Desarrollo local

Requiere Node.js 22.23.4 o superior.

```bash
npm install
npx playwright install chromium

npm run dev       # http://localhost:4321/portafolio/ (sin los PDF)
npm run check     # revisa tipos y contenido
npm run build     # genera dist/ con el sitio y los PDF
npm run lint      # valida el HTML de dist/
npm run preview   # http://127.0.0.1:4173/portafolio/
npm test          # pruebas sobre dist/
```

## Despliegue

Cada pull request revisa los tipos, construye el sitio, valida el HTML y ejecuta las pruebas en escritorio y móvil. Al llegar a `main`, si todo pasa, GitHub Actions publica `dist/` en GitHub Pages.

## Estructura

```
src/content/      proyectos y cargos en Markdown
src/data/         datos del perfil
src/i18n/         textos de interfaz
src/components/   secciones del sitio
src/views/        páginas compartidas por ambos idiomas
src/pages/        rutas
src/scripts/      interacciones en el navegador
plantillas/       archivos base para contenido nuevo
scripts/          servidor local y generación del PDF
tests/            pruebas con Playwright
```
