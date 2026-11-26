/**
 * Data produk dummy — strukturnya meniru respons API (GET /api/products).
 * TODO(backend): hapus file ini setelah lib/api.ts mengambil data dari server.
 */

export type Category = 'Kategori A' | 'Kategori B' | 'Kategori C' | 'Kategori D';

export interface Product {
  id: string;
  nama: string;
  kategori: Category;
  /** Harga sewa per hari dalam Rupiah (integer). */
  hargaPerHari: number;
  foto: string;
  deskripsiSingkat: string;
}

export interface ApiResponse<T> {
  success: boolean;
  data: T;
  meta: { total: number; categories: Category[] };
}

const categories: Category[] = ['Kategori A', 'Kategori B', 'Kategori C', 'Kategori D'];

const lorem = [
  'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
  'Sed do eiusmod tempor incididunt ut labore et dolore.',
  'Ut enim ad minim veniam, quis nostrud exercitation.',
  'Duis aute irure dolor in reprehenderit in voluptate.',
  'Excepteur sint occaecat cupidatat non proident.',
  'Nemo enim ipsam voluptatem quia voluptas sit aspernatur.',
];

const prices = [
  25000, 150000, 75000, 450000, 35000, 1250000, 90000, 200000,
  15000, 600000, 120000, 50000, 850000, 300000, 40000, 175000,
  65000, 2000000, 100000, 275000, 20000, 500000, 80000, 350000,
];

const products: Product[] = prices.map((harga, i) => {
  const n = i + 1;
  return {
    id: `prd-${String(n).padStart(3, '0')}`,
    nama: `Produk ${n}`,
    kategori: categories[i % categories.length],
    hargaPerHari: harga,
    foto: `/products/produk-${n}.svg`,
    deskripsiSingkat: lorem[i % lorem.length],
  };
});

export const productsResponse: ApiResponse<Product[]> = {
  success: true,
  data: products,
  meta: { total: products.length, categories },
};
