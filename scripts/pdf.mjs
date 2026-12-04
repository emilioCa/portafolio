// Genera el CV en PDF (es/en) a partir de las páginas ya construidas en dist/.
import { mkdir } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { startServer } from './server.mjs';

const RUTAS = { es: '', en: 'en/' };

await mkdir('dist/cv', { recursive: true });
const { server, url } = await startServer();
const browser = await chromium.launch();
try {
  for (const [lang, ruta] of Object.entries(RUTAS)) {
    const context = await browser.newContext({ reducedMotion: 'reduce', colorScheme: 'light' });
    const page = await context.newPage();
    const res = await page.goto(url + ruta);
    if (!res.ok()) throw new Error(`No se pudo abrir la página "${lang}": ${res.status()}`);
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(async () => {
      document.querySelectorAll('.job').forEach((job) => { job.open = true; });
      await document.fonts.ready;
    });
    const path = `dist/cv/emilio-calisto-cv-${lang}.pdf`;
    await page.pdf({ path, preferCSSPageSize: true, tagged: true });
    console.log(`Generado ${path}`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
