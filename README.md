# Kala Event — Landing & Katalog

Situs statis jasa sewa perlengkapan acara (Astro + Tailwind CSS v4 + GSAP ScrollTrigger + Lenis).
Semua data masih **dummy**: belum ada backend, database, ataupun pembayaran.

## Menjalankan

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # hasil di folder dist/
npm run preview   # pratinjau hasil build
```

Butuh Node 18.20+ (disarankan Node 20/22).

## Letak data dummy

| File | Isi |
| --- | --- |
| `src/data/config.ts` | Nama bisnis, tagline, tahun berdiri, nomor WhatsApp (format `62xxx`), alamat, sosial media, angka pencapaian, layanan, testimoni, FAQ, portofolio, foto hero |
| `src/data/products.ts` | 24 alat sewa dummy dalam 5 kategori (Tenda, Kursi & Meja, Sound System, Lighting, Panggung & Dekorasi), dibungkus seperti respons API: `{ success, data, meta }` |
| `public/products/*.svg` | Foto placeholder produk |

Foto hero, portofolio, dan testimoni memakai URL Unsplash. Ganti URL-nya di `config.ts`.

## Titik sambung ke backend

Cari komentar `TODO(backend)` di kode. Titik utamanya:

1. **`src/lib/api.ts`** berisi `getProducts()` dan `getFeaturedProducts()`. Ganti isinya dengan `fetch()` ke API.
   Tipe `Product` dan `ApiResponse` ada di `src/data/products.ts`.
   Karena situs dibuild statis, data diambil saat build. Untuk stok/harga real-time,
   ambil data dari skrip klien `src/scripts/catalog.ts`.
2. **`src/lib/cart.ts`** adalah store keranjang dan data pemesan, yang sekarang disimpan di `localStorage`.
   Ganti `load()`/`persist()` dengan API bila keranjang harus tersimpan di server.
3. **`src/lib/whatsapp.ts`** dan handler tombol checkout di `src/scripts/catalog.ts` menyusun pesan WhatsApp.
   Di sini Anda bisa menambahkan `POST /api/orders` sebelum membuka WhatsApp, lalu menyertakan nomor pesanan di pesannya.

## Struktur singkat

```
src/
  data/        config.ts, products.ts         ← data dummy
  lib/         api, cart, whatsapp, format, motion, img
  components/  ui/ layout/ home/ catalog/     ← komponen per bagian
  scripts/     home.ts, catalog.ts            ← interaksi & animasi klien
  pages/       index.astro, katalog.astro
  styles/      global.css                     ← token warna & font (@theme)
```

Warna (Tailwind): `cream` #F5F2EA, `forest` #0E1F17, `terracotta` #D9773A.
Untuk teks terakota di atas latar krem dipakai `terracotta-ink` (#A8521F) supaya kontrasnya lolos AA.

Animasi dan smooth scroll otomatis dimatikan bila pengguna mengaktifkan *prefers-reduced-motion*.

## Deploy ke Cloudflare Pages

1. Push repo ke GitHub/GitLab.
2. Cloudflare Dashboard → **Workers & Pages** → **Create** → **Pages** → hubungkan repo.
3. Isi pengaturan build:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - (Opsional) Environment variable `NODE_VERSION` = `22`
4. Deploy. Setelah domain final diketahui, ubah `site` di `astro.config.mjs` agar URL Open Graph dan canonical benar.

Alternatif lewat CLI: `npx wrangler pages deploy dist`.
