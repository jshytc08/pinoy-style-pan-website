import { products } from './products.js';
export const CART_KEY = 'pinoy-style-pan.cart.v1';
export function normalizeCart(value) {
  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};
  return Object.fromEntries(products.filter(p => Number.isInteger(value[p.id]) && value[p.id] > 0).map(p => [p.id, Math.min(99, value[p.id])]));
}
export function loadCart(storage) {
  try { return normalizeCart(JSON.parse(storage.getItem(CART_KEY))); } catch { return {}; }
}
export function cartTotal(cart) { return products.reduce((total, p) => total + p.price * (cart[p.id] || 0), 0); }
export function setQuantity(cart, id, quantity) {
  if (!products.some(p => p.id === id) || !Number.isInteger(quantity)) return cart;
  const next = { ...cart };
  if (quantity <= 0) delete next[id]; else next[id] = Math.min(99, quantity);
  return next;
}
