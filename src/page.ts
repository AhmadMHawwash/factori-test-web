import type { Product } from './product.ts';

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => escapes[char] ?? char);

export function formatPrice(product: Product): string {
  const fixed = (product.priceMinor / 100).toFixed(2);
  return `${fixed.replace(/\B(?=(\d{3})+\.)/g, ' ')} ${product.currency}`;
}

export function productPage(product: Product): string {
  return `<h1>${escapeHtml(product.name)}</h1><p>${formatPrice(product)}</p>`;
}
