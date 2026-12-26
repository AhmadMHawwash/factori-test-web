import { createServer } from 'node:http';
import { notFoundDocument, productDocument } from './page.ts';
import { fetchProduct } from './product.ts';

const apiUrl = process.env.API_URL ?? 'http://localhost:4001';

createServer(async (req, res) => {
  const id = req.url?.match(/^\/products\/([\w-]+)$/)?.[1];
  try {
    const product = id ? await fetchProduct(apiUrl, id) : undefined;
    res.writeHead(product ? 200 : 404, { 'content-type': 'text/html; charset=utf-8' });
    res.end(product ? productDocument(product) : notFoundDocument());
  } catch (error) {
    console.error(error);
    res.writeHead(502, { 'content-type': 'text/html; charset=utf-8' });
    res.end('<h1>The product API is not answering</h1>');
  }
}).listen(Number(process.env.PORT ?? 4002));
