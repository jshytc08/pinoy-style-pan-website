import { readFile } from 'node:fs/promises';
import { pages } from './routes.js';
import { productMarkup } from '../script/product-markup.js';
import { normalizeBasePath, publicPath } from '../script/paths.js';

function layout(page, content, basePath = '') {
  basePath = normalizeBasePath(basePath);
  const navigation = pages.filter(item => item.id !== 'bag').map(item =>
    `<li><a href="${item.path}"${item.id === page.id ? ' aria-current="page"' : ''}>${item.label}</a></li>`).join('\n          ');

  return `<!doctype html>
<html lang="en-PH" class="no-js" data-base-path="${basePath}">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="description" content="${page.description}">
    <meta name="theme-color" content="#253e32">
    <meta property="og:title" content="${page.title} | Pinoy Style Pan">
    <meta property="og:description" content="${page.description}">
    <meta property="og:type" content="website">
    <title>${page.title} | Pinoy Style Pan</title>
    <link rel="icon" href="/assets/images/brand-logo.png">
    <link rel="preload" href="/assets/fonts/dm-sans-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="preload" href="/assets/fonts/fraunces-latin.woff2" as="font" type="font/woff2" crossorigin>
    <link rel="stylesheet" href="/styles/site.css">
    <script type="module" src="/script/app.js"></script>
  </head>
  <body class="page-${page.id}">
    <a class="skip" href="#main">Skip to content</a>
    <div class="announcement">Filipino flavors. Pocket-sized happiness.</div>
    <header class="site-header">
      <div class="wrap header-inner">
        <a class="brand" href="/" aria-label="Pinoy Style Pan home">
          <img src="/assets/images/brand-logo.png" alt="" width="52" height="52">
          <span><strong>Pinoy Style Pan</strong><small>POCKET PIES &amp; GOOD TIMES</small></span>
        </a>
        <button id="nav-toggle" type="button" aria-expanded="false" aria-controls="navigation">
          <svg class="menu-icon" viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true"><path class="icon-open" d="M4 6h16M4 12h16M4 18h16"/><path class="icon-close" d="m6 6 12 12M18 6 6 18"/></svg>
          <span class="sr-only" data-menu-label>Open menu</span>
        </button>
        <nav id="navigation" aria-label="Main navigation"><ul>
          ${navigation}
        </ul></nav>
        <a class="bag-link" href="/bag/"${page.id === 'bag' ? ' aria-current="page"' : ''}>Bag <span data-count>0</span></a>
      </div>
    </header>
    <main id="main" tabindex="-1">
${page.id !== 'home' ? `      <div class="wrap breadcrumb"><a href="/">Home</a><span aria-hidden="true">/</span><span>${page.title}</span></div>` : ''}
      ${content}
      <noscript><div class="wrap notice">You can browse the full menu without JavaScript. Enable JavaScript to filter flavors and use the planning bag. <a href="/contact/">Contact the bakery</a> for availability.</div></noscript>
    </main>
    <footer class="site-footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="footer-brand"><p class="eyebrow">Pinoy Style Pan</p><h2>Small pie.<br>Big flavor.</h2><p>Filipino-inspired pocket pies for your everyday merienda moment.</p></div>
          <nav class="footer-links" aria-label="Explore"><p class="footer-label">Explore</p><a href="/menu/">The menu</a><a href="/about/">Our story</a><a href="/bag/">Your bag</a></nav>
          <nav class="footer-links" aria-label="Visit and contact"><p class="footer-label">Say hello</p><a href="/locations/">Location listings</a><a href="/contact/">Contact &amp; questions</a><p class="footer-note">A little taste of home,<br>wherever your day takes you.</p></nav>
        </div>
        <div class="footer-bottom"><p>© <span data-year>2026</span> Pinoy Style Pan.</p><p>Catalog &amp; planning bag · No online payments</p></div>
      </div>
    </footer>
    <div id="status" role="status" aria-live="polite" aria-atomic="true"></div>
  </body>
</html>
`.replace(/\b(href|src)="(\/(?!\/)[^"]*)"/g, (_, attribute, path) => `${attribute}="${publicPath(path, basePath)}"`);
}

export async function renderPage(page, { basePath = '' } = {}) {
  const content = await readFile(new URL(`./pages/${page.file}`, import.meta.url), 'utf8');
  return layout(page, content.replace('{{products}}', productMarkup('All', page.id === 'menu' ? 2 : 3)), basePath);
}

export function renderNotFound({ basePath = '' } = {}) {
  return layout({ id: 'not-found', title: 'Page not found', description: 'Find your way back to Pinoy Style Pan.' }, `
    <section class="wrap empty-page"><p class="eyebrow">404 · Page not found</p><h1>A little off the menu.</h1><p class="lead">We couldn’t find that page. Let’s get you back to something delicious.</p><a class="button" href="/menu/">Explore the menu</a></section>`, basePath);
}
