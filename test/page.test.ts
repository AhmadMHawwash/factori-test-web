import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice, productPage } from '../src/page.ts';
import type { Product } from '../src/product.ts';

const mug: Product = {
  id: 'mug',
  name: 'Coffee mug',
  priceMinor: 12900,
  currency: 'SEK',
  inStock: true,
};

test('shows the price in whole units with its currency', () => {
  assert.equal(formatPrice(mug), '129.00 SEK');
});

test('shows the name, the price and that it is in stock', () => {
  assert.equal(productPage(mug), '<h1>Coffee mug</h1><p>129.00 SEK</p><p>In stock</p>');
});

test('says when the product is out of stock', () => {
  assert.equal(
    productPage({ ...mug, inStock: false }),
    '<h1>Coffee mug</h1><p>129.00 SEK</p><p>Out of stock</p>',
  );
});

test('escapes the name', () => {
  assert.match(productPage({ ...mug, name: '<b>' }), /&lt;b&gt;/);
});
