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
});

test('shows Not found in the tab of an unknown product', () => {
  const page = notFoundDocument();
  assert.ok(page.includes('<title>Not found</title>'));
  assert.ok(page.includes('<body><h1>Not found</h1></body>'));
});

const described: Product = { ...mug, description: 'A sturdy ceramic mug for your morning coffee.' };

test('shows the description in a paragraph after the price', () => {
  assert.equal(
    productPage(described),
    '<h1>Coffee mug</h1><p>129.00 SEK</p><p>A sturdy ceramic mug for your morning coffee.</p>',
  );
});

test('shows only the name and the price when the product has no description', () => {
  const lamp: Product = { id: 'lamp', name: 'Desk lamp', priceMinor: 34900, currency: 'DKK' };
  assert.equal(productPage(lamp), '<h1>Desk lamp</h1><p>349.00 DKK</p>');
});

test('shows no description paragraph for a null, empty or blank description', () => {
  for (const description of [null, '', '   ', ' \n\t ']) {
    assert.equal(productPage({ ...mug, description }), '<h1>Coffee mug</h1><p>129.00 SEK</p>');
  }
});

test('escapes the description', () => {
  const page = productPage({ ...mug, description: '<script>alert("x")</script> & co' });
  assert.equal(
    page,
    '<h1>Coffee mug</h1><p>129.00 SEK</p><p>&lt;script&gt;alert(&quot;x&quot;)&lt;/script&gt; &amp; co</p>',
  );
  assert.ok(!page.includes('<script>'));
});

test('shows a very long description whole in one paragraph', () => {
  const long = ` ${'word '.repeat(2000)}end `;
  assert.equal(
    productPage({ ...mug, description: long }),
    `<h1>Coffee mug</h1><p>129.00 SEK</p><p>${long}</p>`,
  );
});

test('keeps only the escaped name in the tab when the product has a description', () => {
  const product: Product = { ...described, name: '<b> & "x"' };
  const page = productDocument(product);
  assert.ok(page.includes('<title>&lt;b&gt; &amp; &quot;x&quot;</title>'));
  assert.ok(page.includes(productPage(product)));
  assert.ok(page.includes('<p>A sturdy ceramic mug for your morning coffee.</p>'));
});
