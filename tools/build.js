import { mkdir, cp, rm, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/routes.js';
import { renderPage, renderNotFound } from '../src/layout.js';
import { normalizeBasePath } from '../script/paths.js';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));

export async function buildSite(outputDirectory = resolve(projectRoot, 'dist'), { legacy = true, basePath = '' } = {}) {
  basePath = normalizeBasePath(basePath);
  const output = resolve(outputDirectory);
  if (dirname(output) !== resolve(projectRoot)) throw new Error('Build output must be a direct child of the project.');
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  for (const page of pages) {
    const html = await renderPage(page, { basePath });
    const folder = resolve(output, `.${page.path}`);
    await mkdir(folder, { recursive: true });
    await writeFile(resolve(folder, 'index.html'), html);
    // Full HTML aliases work even on hosts without redirect configuration.
    await writeFile(resolve(output, page.file), html);
    if (legacy) await writeFile(resolve(projectRoot, page.file), basePath ? await renderPage(page) : html);
  }
  await writeFile(resolve(output, '404.html'), renderNotFound({ basePath }));
  await writeFile(resolve(output, '.site-config.json'), JSON.stringify({ basePath }) + '\n');
  await writeFile(resolve(output, '.nojekyll'), '');
  for (const name of ['assets', 'styles', 'script']) await cp(resolve(projectRoot, name), resolve(output, name), { recursive: true });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const basePath = process.env.BASE_PATH || '';
  await buildSite(undefined, { basePath, legacy: !basePath });
  console.log(`Static website built in dist/ for ${normalizeBasePath(basePath) || '/'}.`);
}
