/**
 * Susun pesan WhatsApp dari isi keranjang.
 * TODO(backend): sebelum membuka WhatsApp, pesanan bisa dikirim dulu ke API
 * (mis. POST /api/orders) lalu sertakan nomor pesanan di pesan ini.
 */
import { site } from '../data/config';
import type { CartState } from './cart';
import { summarize } from './cart';
import { formatDate, formatRupiah } from './format';

export function waLink(text?: string, phone = site.whatsapp): string {
  const base = `https://wa.me/${phone}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

export function buildOrderMessage(state: CartState): string {
  const s = summarize(state);
  const c = state.customer;
  const lines = state.items.map(
    (i, idx) =>
      `${idx + 1}. ${i.nama}\n   ${i.qty} × ${formatRupiah(i.hargaPerHari)} = ${formatRupiah(i.qty * i.hargaPerHari)} /hari`,
  );

  return [
    `Halo ${site.name}, saya ingin konsultasi pesanan berikut:`,
    '',
    '*DATA PEMESAN*',
    `Nama: ${c.nama.trim()}`,
    `Alamat acara: ${c.alamat.trim()}`,
    `Tanggal: ${formatDate(c.mulai)} s.d. ${formatDate(c.selesai)}`,
    `Durasi: ${s.days} hari`,
    '',
    '*DAFTAR ITEM*',
    ...lines,
    '',
    '*RINGKASAN*',
    `Total item: ${s.totalItems}`,
    `Subtotal per hari: ${formatRupiah(s.perDay)}`,
    `Total estimasi (${s.days} hari): *${formatRupiah(s.total)}*`,
    '',
    'Mohon info ketersediaan dan detail selanjutnya. Terima kasih.',
  ].join('\n');
}
