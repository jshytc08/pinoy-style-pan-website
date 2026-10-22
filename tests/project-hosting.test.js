import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm } from 'node:fs/promises';
import { resolve } from 'node:path';
import { buildSite, projectRoot } from '../tools/build.js';
import { createSiteServer } from '../tools/serve.js';
import { pages } from '../src/routes.js';
import { productMarkup } from '../script/product-markup.js';

test('project-hosted build keeps routes, styles, fonts, and dynamic images inside its base path', async () => {
  const basePath = '/pinoy-style-pan-website';
  const output = await mkdtemp(resolve(projectRoot, '.test-site-'));
  let server;
  try {
    await buildSite(output, { legacy: false, basePath });
    const home = await readFile(resolve(output, 'index.html'), 'utf8');
    assert.ok(home.includes(`href="${basePath}/styles/site.css"`), 'stylesheet must stay inside the GitHub project path');
    for (const page of pages) {
      const html = await readFile(resolve(output, '.' + page.path, 'index.html'), 'utf8');
      for (const [, path] of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
        assert.ok(path.startsWith(basePath + '/'), `escaped project folder: ${path}`);
      }
    }
    assert.ok(productMarkup('Savory', 2, basePath).includes(`src="${basePath}/assets/images/`));
    server = createSiteServer({ root: output, built: true, basePath });
    await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
    const origin = `http://127.0.0.1:${server.address().port}`;
    for (const page of pages) {
      const response = await fetch(origin + basePath + page.path);
      assert.equal(response.status, 200, page.path);
      const html = await response.text();
      for (const [, path] of html.matchAll(/(?:href|src)="(\/[^\"]*)"/g)) {
        assert.equal((await fetch(origin + path)).status, 200, path);
      }
      const alias = await fetch(`${origin}${basePath}/${page.file}`, { redirect: 'manual' });
      assert.equal(alias.headers.get('location'), basePath + page.path);
    }
    const cssUrl = new URL(basePath + '/styles/site.css', origin);
    const css = await (await fetch(cssUrl)).text();
    for (const [, path] of css.matchAll(/url\("([^\"]+)"\)/g)) {
      const fontUrl = new URL(path, cssUrl);
      assert.ok(fontUrl.pathname.startsWith(basePath + '/'));
      assert.equal((await fetch(fontUrl)).status, 200);
    }
    assert.equal((await fetch(origin + '/styles/site.css')).status, 404);
  } finally {
    if (server) await new Promise(resolve => server.close(resolve));
    assert.ok(output.startsWith(resolve(projectRoot, '.test-site-')));
    await rm(output, { recursive: true, force: true });
  }
});
