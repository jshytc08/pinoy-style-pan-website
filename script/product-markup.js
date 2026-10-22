import { products, currency } from './products.js';
import { publicPath } from './paths.js';

/** Shared by static page generation and client-side filtering. */
export function productMarkup(filter = 'All', headingLevel = 3, basePath = '') {
  const heading = headingLevel === 2 ? 'h2' : 'h3';
  return products
    .filter(product => filter === 'All' || product.category === filter)
    .map(product => `
      <article class="product">
        <div class="product-image">
          <img src="${publicPath('/assets/images/' + product.image, basePath)}" alt="${product.name}" width="640" height="480" loading="lazy">
          <span class="tag">${product.category}</span>
        </div>
        <div class="product-content">
          <div class="product-title">
            <${heading}>${product.name}</${heading}>
            <span class="product-price">${currency(product.price)}<small>per pie</small></span>
          </div>
          <p>${product.description}</p>
          <button class="button secondary" data-add="${product.id}" aria-label="Add ${product.name} to bag">Add to bag <span aria-hidden="true">+</span></button>
        </div>
      </article>`).join('\n');
}
