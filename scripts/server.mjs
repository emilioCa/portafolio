// Sirve dist/ bajo la misma ruta base que GitHub Pages, para las pruebas y el PDF.
// Uso: node scripts/server.mjs [puerto]
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';
import { pathToFileURL } from 'node:url';
import config from '../astro.config.mjs';

const TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.xml': 'application/xml',
  '.pdf': 'application/pdf',
};

const root = resolve('dist');

/** Devuelve el servidor y la URL del inicio, por ejemplo http://127.0.0.1:4173/portafolio/ */
export async function startServer(port = 0) {
  const base = config.base ?? '/';
  const server = createServer(async (req, res) => {
    try {
      const path = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
      if (!path.startsWith(base)) throw new Error('Fuera de la ruta base');
      const local = path.slice(base.length);
      const file = join(root, local === '' || local.endsWith('/') ? `${local}index.html` : local);
      if (!file.startsWith(root + sep)) throw new Error('Ruta fuera de la carpeta');
      const body = await readFile(file);
      res.writeHead(200, { 'Content-Type': TYPES[extname(file)] ?? 'application/octet-stream' });
      res.end(body);
    } catch {
      res.writeHead(404).end('No encontrado');
    }
  });
  await new Promise((ok, fail) => {
    server.once('error', fail);
    server.listen(port, '127.0.0.1', ok);
  });
  return { server, url: `http://127.0.0.1:${server.address().port}${base}` };
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const { url } = await startServer(Number(process.argv[2] ?? 4173));
  console.log(`Sirviendo dist/ en ${url}`);
}
