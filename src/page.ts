import type { Product } from './product.ts';

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => escapes[char] ?? char);

export function formatPrice(product: Product): string {
  return `${(product.priceMinor / 100).toFixed(2)} ${product.currency}`;
}

export function productPage(product: Product): string {
  return `<h1>${escapeHtml(product.name)}</h1><p>${formatPrice(product)}</p><p>${product.inStock ? 'In stock' : 'Out of stock'}</p>`;
}
