// Copia el sitio a dist/ y genera el CV en PDF (es/en) a partir de la misma página.
import { cp, mkdir, rm } from 'node:fs/promises';
import { chromium } from '@playwright/test';
import { startServer } from './server.mjs';

const OUT = 'dist';

await rm(OUT, { recursive: true, force: true });
await mkdir(`${OUT}/cv`, { recursive: true });
for (const item of ['index.html', 'css', 'js', 'assets']) {
  await cp(item, `${OUT}/${item}`, { recursive: true });
}

const server = await startServer(OUT);
const browser = await chromium.launch();
try {
  for (const lang of ['es', 'en']) {
    const context = await browser.newContext({ reducedMotion: 'reduce', colorScheme: 'light' });
    await context.addInitScript((l) => localStorage.setItem('lang', l), lang);
    const page = await context.newPage();
    await page.goto(`http://127.0.0.1:${server.address().port}/`, { waitUntil: 'load' });
    await page.emulateMedia({ media: 'print' });
    await page.evaluate(async () => {
      document.querySelectorAll('.job').forEach((job) => { job.open = true; });
      await document.fonts.ready;
    });
    const path = `${OUT}/cv/emilio-calisto-cv-${lang}.pdf`;
    await page.pdf({ path, preferCSSPageSize: true, tagged: true });
    console.log(`Generado ${path}`);
    await context.close();
  }
} finally {
  await browser.close();
  server.close();
}
