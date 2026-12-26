import assert from 'node:assert/strict';
import { test } from 'node:test';
import { formatPrice, notFoundDocument, productDocument, productPage } from '../src/page.ts';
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

test('shows the product name in the tab', () => {
  const page = productDocument(mug);
  assert.ok(page.includes('<title>Coffee mug</title>'));
  assert.ok(page.includes(productPage(mug)));
});

test('escapes the name in the tab', () => {
  const page = productDocument({ ...mug, name: '<b> & "x"' });
  assert.ok(page.includes('<title>&lt;b&gt; &amp; &quot;x&quot;</title>'));
  assert.ok(!page.includes('<b>'));
});

test('shows Not found in the tab of an unknown product', () => {
  const page = notFoundDocument();
  assert.ok(page.includes('<title>Not found</title>'));
  assert.ok(page.includes('<body><h1>Not found</h1></body>'));
});
