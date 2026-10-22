import test from 'node:test';
import assert from 'node:assert/strict';
import { access, mkdtemp, readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { pages } from '../src/routes.js';
import { renderPage } from '../src/layout.js';
import { createSiteServer } from '../tools/serve.js';
import { buildSite, projectRoot } from '../tools/build.js';
import { products } from '../script/products.js';

async function withServer(options, callback) {
  const server = createSiteServer(options);
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  try { await callback(`http://127.0.0.1:${server.address().port}`); }
  finally { await new Promise(resolve => server.close(resolve)); }
}

async function checkRoutes(base) {
  for (const page of pages) {
    const response = await fetch(base + page.path);
    assert.equal(response.status, 200, page.path);
    assert.match(await response.text(), new RegExp(`<title>${page.title} \\|`));
    const legacy = await fetch(`${base}/${page.file}?source=bookmark`, { redirect: 'manual' });
    assert.equal(legacy.status, 308);
    assert.equal(legacy.headers.get('location'), page.path + '?source=bookmark');
    if (page.path !== '/') {
      const clean = await fetch(base + page.path.slice(0, -1), { redirect: 'manual' });
      assert.equal(clean.headers.get('location'), page.path);
    }
  }
  const missing = await fetch(base + '/not-a-page');
  assert.equal(missing.status, 404);
  assert.match(await missing.text(), /A little off the menu/);
  assert.equal((await fetch(base + '/src/layout.js')).status, 404);
  assert.equal((await fetch(base + '/script/..%5csrc/layout.js')).status, 404);
  const font = await fetch(base + '/assets/fonts/dm-sans-latin.woff2');
  assert.equal(font.headers.get('content-type'), 'font/woff2');
  const head = await fetch(base + '/menu/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
}

test('all rendered pages have landmarks, correct navigation, and valid public references', async () => {
  for (const page of pages) {
    const html = await renderPage(page);
    assert.equal((html.match(/<h1[ >]/g) || []).length, 1, page.file);
    assert.match(html, /<main id="main" tabindex="-1">/);
    assert.match(html, /name="description"/);
    assert.match(html, /aria-label="Main navigation"/);
    assert.match(html, new RegExp(`href="${page.path}" aria-current="page"`));
    assert.match(html, /aria-atomic="true"><\/div>/, 'live region starts empty');
    assert.doesNotMatch(html, /onclick=|fontawesome|type="password"|name="cvv"|{{products}}/);
    for (const [, value] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      if (/^(#|mailto:|tel:|https?:)/.test(value) || pages.some(item => item.path === value)) continue;
      await access(resolve(projectRoot, '.' + decodeURIComponent(value)));
    }
  }
  const menu = await renderPage(pages.find(page => page.id === 'menu'));
  for (const product of products) assert.match(menu, new RegExp(`data-add="${product.id}"`));
});

test('development server supports canonical URLs, legacy bookmarks, HEAD, fonts, and 404s', async () => {
  await withServer({}, checkRoutes);
});

test('built output retains complete static pages, clean routes, and legacy aliases', async () => {
  const output = await mkdtemp(resolve(projectRoot, '.test-site-'));
  try {
    await buildSite(output, { legacy: false });
    for (const page of pages) {
      const canonical = await readFile(resolve(output, '.' + page.path, 'index.html'), 'utf8');
      const alias = await readFile(resolve(output, page.file), 'utf8');
      assert.equal(canonical, alias);
    }
    await withServer({ root: output, built: true }, checkRoutes);
  } finally {
    assert.ok(output.startsWith(resolve(projectRoot, '.test-site-')));
    await rm(output, { recursive: true, force: true });
  }
});
