import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test.use({ locale: 'es-CL', colorScheme: 'light' });

/** Recorre los enlaces internos desde el inicio y devuelve todas las páginas. */
async function recorrer(request, baseURL) {
  const pendientes = [baseURL];
  const vistas = new Map();
  while (pendientes.length) {
    const url = pendientes.pop();
    if (vistas.has(url)) continue;
    const res = await request.get(url);
    const esHtml = res.headers()['content-type']?.includes('text/html');
    const html = esHtml ? await res.text() : '';
    vistas.set(url, { estado: res.status(), html });
    for (const [, href] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      const destino = new URL(href, url);
      destino.hash = '';
      if (destino.origin === new URL(baseURL).origin) pendientes.push(destino.href);
    }
  }
  return vistas;
}

for (const ruta of ['', 'en/']) {
  test(`el inicio /${ruta} carga sin errores`, async ({ page }) => {
    const errores = [];
    page.on('pageerror', (e) => errores.push(e.message));
    page.on('console', (m) => { if (m.type() === 'error') errores.push(m.text()); });

    await page.goto(ruta);
    await expect(page.getByRole('heading', { level: 1 })).toContainText('Emilio Calisto Martínez');
    expect(await page.locator('.enlazada').count()).toBeGreaterThan(0);
    expect(await page.locator('.job').count()).toBeGreaterThan(0);
    await expect(page.locator('#alarms li')).toHaveCount(3);
    expect(errores).toEqual([]);
  });
}

test('no hay enlaces internos rotos ni teléfonos', async ({ request, baseURL }) => {
  const paginas = await recorrer(request, baseURL);
  const rotas = [...paginas].filter(([, p]) => p.estado !== 200).map(([url]) => url);
  expect(rotas).toEqual([]);
  expect([...paginas.keys()].some((u) => u.includes('/en/projects/'))).toBe(true);
  for (const [url, { html }] of paginas) expect(html, url).not.toContain('href="tel:');
});

test('el botón de idioma lleva a la misma página traducida', async ({ page }) => {
  await page.goto('');
  await page.locator('#lang').click();
  await expect(page).toHaveURL(/\/portafolio\/en\/$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.locator('#experiencia h2')).toHaveText('Experience');

  await page.locator('.enlazada a').first().click();
  await expect(page).toHaveURL(/\/en\/projects\/[^/]+\/$/);
  const slug = page.url().split('/').at(-2);
  await page.locator('#lang').click();
  await expect(page).toHaveURL(new RegExp(`/portafolio/proyectos/${slug}/$`));
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
});

test('desde un proyecto se vuelve a la lista', async ({ page }) => {
  await page.goto('');
  const titulo = (await page.locator('.enlazada h3').first().innerText()).replace('→', '').trim();
  await page.locator('.enlazada a').first().click();
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(titulo);
  await page.locator('.volver').click();
  await expect(page).toHaveURL(/\/portafolio\/#proyectos$/);
});

test('cambia de tema y lo recuerda', async ({ page }) => {
  await page.goto('');
  await page.locator('#theme').click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
  await page.reload();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('filtra las tecnologías por área', async ({ page }) => {
  await page.goto('');
  await page.getByRole('button', { name: 'Frontend', exact: true }).click();
  await expect(page.locator('.skill', { hasText: 'Angular' })).not.toHaveClass(/off/);
  await expect(page.locator('.skill', { hasText: 'PostgreSQL' })).toHaveClass(/off/);
});

test('descarga el CV en el idioma de la página', async ({ page }) => {
  for (const [lang, ruta] of [['es', ''], ['en', 'en/']]) {
    await page.goto(ruta);
    const [descarga] = await Promise.all([
      page.waitForEvent('download'),
      page.locator('header .pdf').click(),
    ]);
    expect(descarga.suggestedFilename()).toBe(`emilio-calisto-cv-${lang}.pdf`);
    const archivo = await readFile(await descarga.path());
    expect(archivo.subarray(0, 5).toString()).toBe('%PDF-');
  }
});
