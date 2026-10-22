import { products, currency } from './products.js';
import { CART_KEY, loadCart, cartTotal, setQuantity } from './cart.js';
import { productMarkup } from './product-markup.js';
import { publicPath } from './paths.js';
const basePath = document.documentElement.dataset.basePath || '';
document.documentElement.classList.replace('no-js', 'js');
let storage;
try { storage = window.localStorage; } catch { /* Cart remains usable in memory. */ }
let cart = loadCart(storage);
const status = document.querySelector('#status');
let announcementTimer;
function announce(message) {
  clearTimeout(announcementTimer);
  status.textContent = message;
  announcementTimer = setTimeout(() => { status.textContent = ''; }, 6000);
}
function save() {
  try { storage.setItem(CART_KEY, JSON.stringify(cart)); }
  catch { announce('Your bag is updated, but this browser cannot save it after you leave.'); }
  update();
}
function update() {
  document.querySelectorAll('[data-count]').forEach(el => { el.textContent = Object.values(cart).reduce((a, b) => a + b, 0); });
  const bag = document.querySelector('#bag-items');
  if (!bag) return;
  const focused = bag.contains(document.activeElement) ? { id: document.activeElement.dataset.id, change: document.activeElement.dataset.change, remove: document.activeElement.dataset.remove } : null;
  bag.replaceChildren();
  for (const p of products.filter(p => cart[p.id])) {
    const row = document.createElement('article');
    row.className = 'bag-row';
    row.innerHTML = `<img src="${publicPath("/assets/images/" + p.image, basePath)}" alt="${p.name}" width="100" height="100"><div class="bag-detail"><h2>${p.name}</h2><p>${currency(p.price)} each</p><div class="quantity"><button data-change="-1" data-id="${p.id}" aria-label="Decrease ${p.name} quantity">−</button><span aria-label="Quantity">${cart[p.id]}</span><button data-change="1" data-id="${p.id}" aria-label="Increase ${p.name} quantity" ${cart[p.id] >= 99 ? 'disabled' : ''}>+</button><button class="remove" data-remove="${p.id}">Remove<span class="sr-only"> ${p.name}</span></button></div></div><strong>${currency(p.price * cart[p.id])}</strong>`;
    bag.append(row);
  }
  const empty = !Object.keys(cart).length;
  document.querySelector('#empty-bag').hidden = !empty;
  document.querySelector('#download-summary').disabled = empty;
  document.querySelector('#clear-bag').disabled = empty;
  document.querySelector('#total').textContent = currency(cartTotal(cart));
  if (focused) {
    const replacement = focused.remove
      ? bag.querySelector(`[data-remove="${focused.remove}"]`)
      : bag.querySelector(`[data-id="${focused.id}"][data-change="${focused.change}"]:not(:disabled)`);
    (replacement || bag.querySelector('button:not(:disabled)') || document.querySelector('#empty-bag a')).focus();
  }
}
function renderProducts(filter = 'All') {
  const grid = document.querySelector('#products');
  if (!grid) return;
  grid.innerHTML = productMarkup(filter, document.body.classList.contains('page-menu') ? 2 : 3, basePath);
  const count = document.querySelector('#product-count');
  if (count) count.textContent = `${products.filter(p => filter === 'All' || p.category === filter).length} flavors`;
  announce(`${filter === 'All' ? 'All' : filter} pies shown.`);
}
document.addEventListener('click', event => {
  const button = event.target.closest('button');
  if (!button) return;
  if (button.dataset.add) {
    const id = button.dataset.add;
    if ((cart[id] || 0) >= 99) { announce('You have reached the limit of 99 pies for this flavor.'); return; }
    cart = setQuantity(cart, id, (cart[id] || 0) + 1);
    announce(`${products.find(p => p.id === id).name} added to your bag.`);
    save();
  }
  if (button.dataset.change) {
    const id = button.dataset.id;
    cart = setQuantity(cart, id, cart[id] + Number(button.dataset.change));
    announce('Bag quantity updated.'); save();
  }
  if (button.dataset.remove) { cart = setQuantity(cart, button.dataset.remove, 0); announce('Item removed from your bag.'); save(); }
  if (button.dataset.filter) {
    document.querySelectorAll('[data-filter]').forEach(el => el.setAttribute('aria-pressed', String(el === button)));
    renderProducts(button.dataset.filter);
  }
});
document.querySelector('#clear-bag')?.addEventListener('click', () => { cart = {}; announce('Your bag is cleared.'); save(); document.querySelector('#empty-bag a').focus(); });
document.querySelector('#download-summary')?.addEventListener('click', () => {
  const text = ['PINOY STYLE PAN — BAG SUMMARY', '', ...products.filter(p => cart[p.id]).map(p => `${cart[p.id]} × ${p.name}: ${currency(cart[p.id] * p.price)}`), '', `Estimated total: ${currency(cartTotal(cart))}`, '', 'This is a planning summary, not a placed or confirmed order. Prices and availability require confirmation. No payment has been collected.'].join('\n');
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const link = Object.assign(document.createElement('a'), { href: url, download: 'pinoy-style-pan-summary.txt' });
  link.click(); setTimeout(() => URL.revokeObjectURL(url), 1000);
  announce('Summary downloaded. No order has been placed.');
});
const navToggle = document.querySelector('#nav-toggle');
const navigation = document.querySelector('#navigation');
const mobileNavigation = window.matchMedia('(max-width: 900px)');

function setMenuOpen(open, restoreFocus = false) {
  navToggle.setAttribute('aria-expanded', String(open));
  navToggle.querySelector('[data-menu-label]').textContent = open ? 'Close menu' : 'Open menu';
  navigation.classList.toggle('open', open);
  if (restoreFocus) navToggle.focus();
}

navToggle.addEventListener('click', () => {
  setMenuOpen(navToggle.getAttribute('aria-expanded') !== 'true');
});
navigation.addEventListener('click', event => {
  if (mobileNavigation.matches && event.target.closest('a')) setMenuOpen(false);
});
document.addEventListener('click', event => {
  if (!navigation.contains(event.target) && !navToggle.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('focusin', event => {
  if (mobileNavigation.matches && !navigation.contains(event.target) && !navToggle.contains(event.target)) setMenuOpen(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && navigation.classList.contains('open')) {
    event.preventDefault();
    setMenuOpen(false, true);
  }
});
mobileNavigation.addEventListener('change', () => {
  const focusedLink = navigation.contains(document.activeElement);
  const focusedToggle = document.activeElement === navToggle;
  setMenuOpen(false, mobileNavigation.matches && focusedLink);
  if (!mobileNavigation.matches && focusedToggle) navigation.querySelector('a').focus();
});
window.addEventListener('storage', event => { if (event.key === CART_KEY || event.key === null) { cart = loadCart(storage); update(); } });
document.querySelector('[data-year]').textContent = new Date().getFullYear();
update();
