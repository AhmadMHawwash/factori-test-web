import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice, productPage } from '../src/page.ts';
import type { Product } from '../src/product.ts';

const mug: Product = { id: 'mug', name: 'Coffee mug', priceMinor: 12900, currency: 'SEK' };

test('shows the price in whole units with its currency', () => {
  assert.equal(formatPrice(mug), '129.00 SEK');
});

test('shows the name and the price on the page', () => {
  assert.equal(productPage(mug), '<h1>Coffee mug</h1><p>129.00 SEK</p>');
});

test('escapes the name', () => {
  assert.match(productPage({ ...mug, name: '<b>' }), /&lt;b&gt;/);
});
