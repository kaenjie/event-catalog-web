// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Ganti dengan domain produksi (dipakai untuk URL Open Graph).
  site: 'https://kala-event.pages.dev',
  output: 'static',
  vite: {
    // Cast: versi Vite milik @tailwindcss/vite bisa berbeda tipe dengan milik Astro.
    plugins: [/** @type {any} */ (tailwindcss())],
  },
});
