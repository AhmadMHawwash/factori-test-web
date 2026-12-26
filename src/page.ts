import type { Product } from './product.ts';

const escapes: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' };
const escapeHtml = (text: string) => text.replace(/[&<>"]/g, (char) => escapes[char] ?? char);

export function formatPrice(product: Product): string {
  return `${(product.priceMinor / 100).toFixed(2)} ${product.currency}`;
}

export function productPage(product: Product): string {
  const { description } = product;
  const descriptionMarkup = description?.trim() ? `<p>${escapeHtml(description)}</p>` : '';
  return `<h1>${escapeHtml(product.name)}</h1><p>${formatPrice(product)}</p>${descriptionMarkup}`;
}

const notFound = 'Not found';

function htmlDocument(title: string, body: string): string {
  return `<!doctype html><html><head><meta charset="utf-8"><title>${escapeHtml(title)}</title></head><body>${body}</body></html>`;
}

export function productDocument(product: Product): string {
  return htmlDocument(product.name, productPage(product));
}

export function notFoundDocument(): string {
  return htmlDocument(notFound, `<h1>${notFound}</h1>`);
}
