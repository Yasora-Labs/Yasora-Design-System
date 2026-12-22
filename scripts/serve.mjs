// Static server for the playground. Fixed port 127.0.0.1:8790 (override with PORT).
// Read-only, no directory listing, restricted to playground/, dist/, and src/.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, resolve, sep } from 'node:path';

const root = resolve(new URL('..', import.meta.url).pathname);
const allowedRoots = ['playground', 'dist', 'src'].map((d) => resolve(root, d) + sep);
const port = Number(process.env.PORT ?? 8790);
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.png': 'image/png',
  '.txt': 'text/plain; charset=utf-8',
};

createServer(async (req, res) => {
  const headers = { 'x-content-type-options': 'nosniff', 'cache-control': 'no-store' };
  let pathname;
  try {
    pathname = decodeURIComponent(new URL(req.url ?? '/', 'http://127.0.0.1').pathname);
  } catch {
    res.writeHead(400, { ...headers, 'content-type': 'text/plain; charset=utf-8' }).end('bad request');
    return;
  }
  const rel = pathname === '/' ? 'playground/index.html' : pathname.replace(/^\/+/, '');
  const file = resolve(root, rel);
  if (!allowedRoots.some((prefix) => file.startsWith(prefix))) {
    res.writeHead(403, { ...headers, 'content-type': 'text/plain; charset=utf-8' }).end('forbidden');
    return;
  }
  try {
    const body = await readFile(file);
    res.writeHead(200, { ...headers, 'content-type': types[extname(file)] ?? 'application/octet-stream' }).end(body);
  } catch {
    res.writeHead(404, { ...headers, 'content-type': 'text/plain; charset=utf-8' }).end('not found');
  }
}).listen(port, '127.0.0.1', () => console.log(`Yasora playground: http://127.0.0.1:${port}/`));
