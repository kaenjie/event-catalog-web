/**
 * Data produk dummy — strukturnya meniru respons API (GET /api/products).
 * TODO(backend): hapus file ini setelah lib/api.ts mengambil data dari server.
 */

export type Category = 'Tenda' | 'Kursi & Meja' | 'Sound System' | 'Lighting' | 'Panggung & Dekorasi';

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

const categories: Category[] = ['Tenda', 'Kursi & Meja', 'Sound System', 'Lighting', 'Panggung & Dekorasi'];

// [kategori, nama, harga sewa per hari, deskripsi]
const rows: [Category, string, number, string][] = [
  ['Tenda', 'Tenda Sarnafil 5×5 m', 750000, 'Rangka baja dan atap sarnafil putih, tahan hujan, cocok untuk area 25 m².'],
  ['Tenda', 'Tenda Dome 10×10 m', 3500000, 'Bentang lebar tanpa tiang tengah untuk resepsi atau pameran.'],
  ['Tenda', 'Tenda Kerucut 3×3 m', 250000, 'Ringkas untuk stan, meja registrasi, atau area prasmanan.'],
  ['Tenda', 'Tenda Roder 10×20 m', 6500000, 'Struktur aluminium untuk acara besar, dinding samping bisa dibuka.'],
  ['Tenda', 'Plafon Kain Tenda (per 25 m²)', 300000, 'Kain plafon putih berlipit untuk merapikan bagian dalam tenda.'],
  ['Kursi & Meja', 'Kursi Futura + Cover', 8000, 'Kursi lipat ringan dengan cover kain putih yang selalu dicuci.'],
  ['Kursi & Meja', 'Kursi Chiavari Gold', 25000, 'Kursi kayu bergaya klasik, dilengkapi bantalan duduk.'],
  ['Kursi & Meja', 'Meja Bulat Ø120 cm + Taplak', 60000, 'Muat 8–10 kursi, taplak putih atau krem sesuai permintaan.'],
  ['Kursi & Meja', 'Meja Cocktail + Cover', 50000, 'Meja tinggi untuk standing party dan area coffee break.'],
  ['Kursi & Meja', 'Sofa VIP 2 Dudukan', 350000, 'Sofa empuk untuk area tamu kehormatan atau pelaminan.'],
  ['Sound System', 'Paket Sound 1.000 Watt', 1000000, 'Dua speaker aktif, mixer, dua mic, dan operator selama acara.'],
  ['Sound System', 'Paket Sound 5.000 Watt', 3500000, 'Untuk 300–500 tamu: speaker, subwoofer, mixer digital, dan teknisi.'],
  ['Sound System', 'Mic Wireless (sepasang)', 150000, 'Dua mic genggam UHF dengan receiver dan baterai cadangan.'],
  ['Sound System', 'Mixer Digital 16 Channel', 600000, 'Konsol digital dengan efek bawaan dan kontrol dari tablet.'],
  ['Sound System', 'Speaker Aktif 15" + Stand', 300000, 'Speaker aktif untuk monitor panggung atau ruang kecil.'],
  ['Lighting', 'Lampu PAR LED', 75000, 'Lampu warna RGBW untuk wash panggung atau dinding.'],
  ['Lighting', 'Moving Head Beam 230', 400000, 'Sorot tajam dengan gerakan terprogram untuk panggung hiburan.'],
  ['Lighting', 'Follow Spot 1.200 W', 350000, 'Lampu sorot manual untuk pembicara atau pengantin.'],
  ['Lighting', 'Lampu Hias String 10 m', 40000, 'Untaian bohlam hangat untuk taman, tenda, atau area foto.'],
  ['Lighting', 'Smoke Machine 1.500 W', 250000, 'Asap tipis agar sorot lampu terlihat lebih dramatis.'],
  ['Panggung & Dekorasi', 'Panggung Modular 1×2 m (per petak)', 100000, 'Rangka besi dan papan multipleks berkarpet, tinggi bisa diatur.'],
  ['Panggung & Dekorasi', 'Rigging Truss 6×4 m', 1500000, 'Rangka truss aluminium untuk gantungan lampu, speaker, atau backdrop.'],
  ['Panggung & Dekorasi', 'Backdrop Rangka 3×6 m', 900000, 'Rangka backdrop siap dipasang banner atau kain dekorasi.'],
  ['Panggung & Dekorasi', 'Karpet Merah (per 10 m)', 150000, 'Karpet jalan tamu lebar 1,5 m, dibersihkan setiap selesai sewa.'],
];

const products: Product[] = rows.map(([kategori, nama, hargaPerHari, deskripsiSingkat], i) => {
  const n = i + 1;
  return {
    id: `prd-${String(n).padStart(3, '0')}`,
    nama,
    kategori,
    hargaPerHari,
    foto: `/products/produk-${n}.svg`,
    deskripsiSingkat,
  };
});

export const productsResponse: ApiResponse<Product[]> = {
  success: true,
  data: products,
  meta: { total: products.length, categories },
};
