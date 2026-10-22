import { mkdir, cp, rm, writeFile } from 'node:fs/promises';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { pages } from '../src/routes.js';
import { renderPage, renderNotFound } from '../src/layout.js';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));

export async function buildSite(outputDirectory = resolve(projectRoot, 'dist'), { legacy = true } = {}) {
  const output = resolve(outputDirectory);
  if (dirname(output) !== resolve(projectRoot)) throw new Error('Build output must be a direct child of the project.');
  await rm(output, { recursive: true, force: true });
  await mkdir(output, { recursive: true });
  for (const page of pages) {
    const html = await renderPage(page);
    const folder = resolve(output, `.${page.path}`);
    await mkdir(folder, { recursive: true });
    await writeFile(resolve(folder, 'index.html'), html);
    // Full HTML aliases work even on hosts without redirect configuration.
    await writeFile(resolve(output, page.file), html);
    if (legacy) await writeFile(resolve(projectRoot, page.file), html);
  }
  await writeFile(resolve(output, '404.html'), renderNotFound());
  for (const name of ['assets', 'styles', 'script']) await cp(resolve(projectRoot, name), resolve(output, name), { recursive: true });
}

if (process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  await buildSite();
  console.log('Static website built in dist/; legacy HTML snapshots refreshed.');
}
