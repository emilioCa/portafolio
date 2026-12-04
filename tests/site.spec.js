import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.use({ locale: 'es-CL', colorScheme: 'light' });

test('carga sin errores y muestra el contenido', async ({ page }) => {
  const errors = [];
  page.on('pageerror', (e) => errors.push(e.message));
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });

  await page.goto('/');
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Emilio Calisto Martínez');
  await expect(page.locator('.case')).toHaveCount(5);
  await expect(page.locator('.job')).toHaveCount(3);
  expect(errors).toEqual([]);
});

test('cambia de idioma y lo recuerda', async ({ page }) => {
  await page.goto('/');
  await page.locator('#lang').click();
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#experiencia h2')).toHaveText('Experience');

  await page.reload();
  await expect(page.locator('#experiencia h2')).toHaveText('Experience');

  await page.locator('#lang').click();
  await expect(page.locator('#experiencia h2')).toHaveText('Experiencia');
});

test('cambia de tema y lo recuerda', async ({ page }) => {
  await page.goto('/');
  await page.locator('#theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('filtra las tecnologías por área', async ({ page }) => {
  await page.goto('/');
  await page.getByRole('button', { name: 'Frontend', exact: true }).click();
  await expect(page.locator('.skill', { hasText: 'Angular' })).not.toHaveClass(/off/);
  await expect(page.locator('.skill', { hasText: 'PostgreSQL' })).toHaveClass(/off/);
});

test('descarga el CV en el idioma activo', async ({ page }) => {
  await page.goto('/');
  for (const lang of ['es', 'en']) {
    if (lang === 'en') await page.locator('#lang').click();
    const [download] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('header .pdf').click(),
    ]);
    expect(download.suggestedFilename()).toBe(`emilio-calisto-cv-${lang}.pdf`);
    const file = await readFile(await download.path());
    expect(file.subarray(0, 5).toString()).toBe('%PDF-');
  }
});

test('no publica un teléfono', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('a[href^="tel:"]')).toHaveCount(0);
});
