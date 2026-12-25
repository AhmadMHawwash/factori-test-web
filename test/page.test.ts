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

test('keeps a price below 1000 whole units ungrouped', () => {
  assert.equal(formatPrice({ ...mug, priceMinor: 99900 }), '999.00 SEK');
});

test('groups exactly 1000 whole units with a space', () => {
  assert.equal(formatPrice({ ...mug, priceMinor: 100000 }), '1 000.00 SEK');
});

test('groups a price in the millions in threes', () => {
  assert.equal(formatPrice({ ...mug, priceMinor: 123456700 }), '1 234 567.00 SEK');
});

test('groups a DKK price the same way', () => {
  assert.equal(formatPrice({ ...mug, priceMinor: 249500, currency: 'DKK' }), '2 495.00 DKK');
});

test('shows the grouped price on the page', () => {
  assert.equal(
    productPage({ ...mug, priceMinor: 100000 }),
    '<h1>Coffee mug</h1><p>1 000.00 SEK</p>',
  );
});
