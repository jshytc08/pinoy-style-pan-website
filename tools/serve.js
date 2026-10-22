import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
import { fileURLToPath } from 'node:url';
import { resolvePage } from '../src/routes.js';
import { renderPage, renderNotFound } from '../src/layout.js';
import { normalizeBasePath, publicPath } from '../script/paths.js';

const projectRoot = fileURLToPath(new URL('../', import.meta.url));
const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8' };

export function createSiteServer({ root = projectRoot, built = false, basePath = '' } = {}) {
  basePath = normalizeBasePath(basePath);
  root = resolve(root);
  return createServer(async (request, response) => {
    const send = (status, content, type = types['.html']) => {
      response.writeHead(status, { 'Content-Type': type, 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-cache' });
      response.end(request.method === 'HEAD' ? undefined : content);
    };
    if (!['GET', 'HEAD'].includes(request.method)) { response.writeHead(405, { Allow: 'GET, HEAD' }).end(); return; }
    try {
      const url = new URL(request.url, 'http://localhost');
      const requestedPath = decodeURIComponent(url.pathname);
      if (basePath && requestedPath === basePath) {
        response.writeHead(308, { Location: basePath + '/' + url.search }).end(); return;
      }
      if (basePath && !requestedPath.startsWith(basePath + '/')) {
        send(404, renderNotFound({ basePath })); return;
      }
      const pathname = requestedPath.slice(basePath.length);
      const match = resolvePage(pathname);
      if (match?.redirect) {
        response.writeHead(308, { Location: publicPath(match.page.path, basePath) + url.search }).end();
        return;
      }
      if (match) {
        const html = built ? await readFile(resolve(root, `.${match.page.path}`, 'index.html')) : await renderPage(match.page, { basePath });
        send(200, html); return;
      }
      // Serve only public assets; source files and project documents stay private.
      if (!/^\/(assets|styles|script)\//.test(pathname)) { send(404, renderNotFound({ basePath })); return; }
      const path = resolve(root, '.' + pathname);
      const publicDirectory = resolve(root, pathname.split('/')[1]);
      if (!path.startsWith(publicDirectory + sep) || !types[extname(path)]) { send(404, renderNotFound({ basePath })); return; }
      send(200, await readFile(path), types[extname(path)]);
    } catch { send(404, renderNotFound({ basePath })); }
  });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const built = Boolean(process.argv[2]);
  const root = built ? resolve(process.argv[2]) : projectRoot;
  const config = built ? JSON.parse(await readFile(resolve(root, '.site-config.json'), 'utf8')) : {};
  const basePath = normalizeBasePath(config.basePath || process.env.BASE_PATH || '');
  createSiteServer({ root, built, basePath })
    .listen(4187, '127.0.0.1', () => console.log(`Local: http://127.0.0.1:4187${basePath}/`));
}
