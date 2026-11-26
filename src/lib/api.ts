/**
 * Lapisan akses data. Semua komponen mengambil produk lewat fungsi di sini.
 *
 * TODO(backend): ganti isi fungsi dengan fetch ke API, misalnya:
 *   const res = await fetch(`${import.meta.env.PUBLIC_API_URL}/products`);
 *   return (await res.json()) as ApiResponse<Product[]>;
 * Karena situs di-build statis, fetch ini berjalan saat build. Untuk data
 * real-time, panggil API dari skrip klien (src/scripts/catalog.ts).
 */
import { productsResponse, type ApiResponse, type Product, type Category } from '../data/products';

export type { Product, Category, ApiResponse };

export async function getProducts(): Promise<ApiResponse<Product[]>> {
  return productsResponse;
}

export async function getFeaturedProducts(limit = 8): Promise<Product[]> {
  const { data } = await getProducts();
  return data.slice(0, limit);
}
