// The contract with factori-test-api: GET /products/:id returns this shape (see README.md).
export type Product = {
  id: string;
  name: string;
  priceMinor: number;
  currency: 'SEK' | 'DKK';
  description?: string | null;
};

export async function fetchProduct(apiUrl: string, id: string): Promise<Product | undefined> {
  const res = await fetch(`${apiUrl}/products/${encodeURIComponent(id)}`);
  if (res.status === 404) return undefined;
  if (!res.ok) throw new Error(`The product API answered ${res.status}`);
  return (await res.json()) as Product;
}
