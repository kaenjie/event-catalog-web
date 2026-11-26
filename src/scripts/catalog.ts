import { gsap, initMotion, getLenis, EASE, STAGGER } from '../lib/motion';
import { createCart, summarize, type CartState, type CartItem } from '../lib/cart';
import { formatRupiah, todayISO } from '../lib/format';
import { buildOrderMessage, waLink } from '../lib/whatsapp';

const motion = initMotion();
const cart = createCart();
const $ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) => root.querySelector<T>(sel)!;
const $$ = <T extends Element = HTMLElement>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/* =========================================================
 * Filter kategori + pencarian
 * ======================================================= */
const chips = $$<HTMLButtonElement>('[data-chip]');
const search = $<HTMLInputElement>('[data-search]');
const gridItems = $$('[data-grid-item]');
const countEl = $('[data-result-count]');
const noResult = $('[data-no-result]');
let activeCat = '';

function applyFilter(animate = true) {
  const q = search.value.trim().toLowerCase();
  const shown: HTMLElement[] = [];
  gridItems.forEach((li) => {
    const card = $('[data-product-card]', li);
    const okCat = !activeCat || card.dataset.kategori === activeCat;
    const okQ = !q || (card.dataset.search ?? '').includes(q);
    const visible = okCat && okQ;
    li.hidden = !visible;
    if (visible) shown.push(li);
  });
  countEl.textContent = String(shown.length);
  noResult.toggleAttribute('data-show', shown.length === 0);
  if (animate && motion && shown.length) {
    gsap.fromTo(
      shown.slice(0, 12),
      { opacity: 0, y: 24 },
      { opacity: 1, y: 0, duration: 0.7, ease: EASE, stagger: STAGGER, overwrite: true, clearProps: 'transform' },
    );
  }
}

chips.forEach((chip) =>
  chip.addEventListener('click', () => {
    activeCat = chip.dataset.chip ?? '';
    chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    applyFilter();
  }),
);
let searchTimer: number | undefined;
search.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = window.setTimeout(() => applyFilter(), 180);
});

// Kartu muncul bergantian saat halaman dibuka
if (motion) {
  const first = gridItems.slice(0, 9);
  gsap.from(first, { opacity: 0, y: 28, duration: 0.8, ease: EASE, stagger: STAGGER, delay: 0.2, clearProps: 'all' });
  // Reveal "tirai" pada foto produk (hanya saat pertama dibuka, agar tidak bentrok dengan filter)
  const frames = first.map((li) => li.querySelector<HTMLElement>('.frame-img')!);
  gsap.fromTo(frames, { clipPath: 'inset(100% 0% 0% 0%)' }, {
    clipPath: 'inset(0% 0% 0% 0%)', duration: 1.1, ease: 'expo.out', stagger: STAGGER, delay: 0.3, clearProps: 'clipPath',
  });
  gsap.fromTo(frames.map((f) => f.querySelector('img')), { scale: 1.15 }, {
    scale: 1, duration: 1.4, ease: 'expo.out', stagger: STAGGER, delay: 0.3, clearProps: 'transform',
  });
}

/* =========================================================
 * Tombol + / pengatur jumlah di kartu produk
 * ======================================================= */
const cards = $$('[data-product-card]');

cards.forEach((card) => {
  const id = card.dataset.id!;
  const product = { id, nama: card.dataset.nama!, hargaPerHari: Number(card.dataset.harga) };
  $('[data-add]', card).addEventListener('click', () => cart.add(product));
  $('[data-inc]', card).addEventListener('click', () => cart.setQty(id, cart.qtyOf(id) + 1));
  $('[data-dec]', card).addEventListener('click', () => cart.setQty(id, cart.qtyOf(id) - 1));
});

function syncCards(state: CartState) {
  cards.forEach((card) => {
    const qty = state.items.find((i) => i.id === card.dataset.id)?.qty ?? 0;
    const add = $<HTMLButtonElement>('[data-add]', card);
    const stepper = $('[data-stepper]', card);
    const hadFocus = card.contains(document.activeElement);
    const wasAdd = document.activeElement === add;
    add.hidden = qty > 0;
    stepper.hidden = qty === 0;
    $('[data-qty]', card).textContent = String(qty);
    // Jaga fokus keyboard ketika tombol berganti
    if (hadFocus && wasAdd && qty > 0) $<HTMLButtonElement>('[data-inc]', card).focus();
    if (hadFocus && qty === 0 && stepper.contains(document.activeElement)) add.focus();
    if (hadFocus && qty === 0 && document.activeElement === document.body) add.focus();
  });
}

/* =========================================================
 * A. Data pemesan
 * ======================================================= */
const fNama = $<HTMLInputElement>('[data-field="nama"]');
const fAlamat = $<HTMLTextAreaElement>('[data-field="alamat"]');
const fMulai = $<HTMLInputElement>('[data-field="mulai"]');
const fSelesai = $<HTMLInputElement>('[data-field="selesai"]');
const daysNote = $('[data-days-note]');

const initial = cart.get().customer;
fNama.value = initial.nama;
fAlamat.value = initial.alamat;
fMulai.value = initial.mulai;
fSelesai.value = initial.selesai;
fMulai.min = todayISO();
fSelesai.min = fMulai.value || todayISO();

fNama.addEventListener('input', () => cart.setCustomer({ nama: fNama.value }));
fAlamat.addEventListener('input', () => cart.setCustomer({ alamat: fAlamat.value }));
fMulai.addEventListener('change', () => {
  fSelesai.min = fMulai.value || todayISO();
  // Tanggal selesai otomatis menyesuaikan bila kosong atau lebih awal dari tanggal mulai
  if (fMulai.value && (!fSelesai.value || fSelesai.value < fMulai.value)) fSelesai.value = fMulai.value;
  cart.setCustomer({ mulai: fMulai.value, selesai: fSelesai.value });
});
fSelesai.addEventListener('change', () => cart.setCustomer({ selesai: fSelesai.value }));

function dateError(c: CartState['customer']): string | null {
  if (c.mulai && c.mulai < todayISO()) return 'Tanggal mulai sudah lewat. Pilih tanggal hari ini atau setelahnya.';
  if (c.mulai && c.selesai && c.selesai < c.mulai) return 'Tanggal selesai tidak boleh sebelum tanggal mulai.';
  return null;
}

function syncCustomer(state: CartState, days: number) {
  const err = dateError(state.customer);
  fMulai.setAttribute('aria-invalid', String(!!err && state.customer.mulai < todayISO()));
  fSelesai.setAttribute('aria-invalid', String(!!err && state.customer.selesai < state.customer.mulai));
  daysNote.toggleAttribute('data-error', !!err);
  if (err) daysNote.textContent = err;
  else if (days > 0) daysNote.innerHTML = `Durasi sewa: <strong class="font-semibold text-forest">${days} hari</strong>`;
  else daysNote.textContent = 'Pilih tanggal mulai dan selesai.';
}

/* =========================================================
 * B. Daftar item (dirender dengan key agar baris baru bisa dianimasikan)
 * ======================================================= */
const itemsList = $('[data-items]');
const emptyState = $('[data-empty]');
const rows = new Map<string, HTMLLIElement>();

function createRow(item: CartItem): HTMLLIElement {
  const li = document.createElement('li');
  li.className = 'py-3';
  li.dataset.id = item.id;
  li.innerHTML = `
    <div class="flex items-start justify-between gap-3">
      <div class="min-w-0">
        <p class="truncate font-medium" data-r-name></p>
        <p class="text-sm text-muted"><span data-r-price></span> /hari</p>
      </div>
      <button type="button" class="arrow-link shrink-0 text-sm text-terracotta-ink" data-r-remove><span class="al-text">Hapus</span></button>
    </div>
    <div class="mt-2 flex items-center justify-between gap-3">
      <div class="flex items-center rounded-full border border-forest/25">
        <button type="button" class="grid h-9 w-9 place-items-center rounded-full text-lg leading-none hover:bg-forest/5" data-r-dec>−</button>
        <input type="number" inputmode="numeric" min="1" max="999" class="w-10 bg-transparent text-center text-sm font-semibold tabular-nums [appearance:textfield] focus:outline-none [&::-webkit-inner-spin-button]:appearance-none" data-r-qty />
        <button type="button" class="grid h-9 w-9 place-items-center rounded-full text-lg leading-none hover:bg-forest/5" data-r-inc>+</button>
      </div>
      <p class="text-sm font-semibold tabular-nums" data-r-sub></p>
    </div>`;
  $('[data-r-name]', li).textContent = item.nama;
  $('[data-r-price]', li).textContent = formatRupiah(item.hargaPerHari);
  const qtyInput = $<HTMLInputElement>('[data-r-qty]', li);
  qtyInput.setAttribute('aria-label', `Jumlah ${item.nama}`);
  $('[data-r-dec]', li).setAttribute('aria-label', `Kurangi jumlah ${item.nama}`);
  $('[data-r-inc]', li).setAttribute('aria-label', `Tambah jumlah ${item.nama}`);
  $('[data-r-remove]', li).setAttribute('aria-label', `Hapus ${item.nama} dari pesanan`);

  $('[data-r-dec]', li).addEventListener('click', () => cart.setQty(item.id, cart.qtyOf(item.id) - 1));
  $('[data-r-inc]', li).addEventListener('click', () => cart.setQty(item.id, cart.qtyOf(item.id) + 1));
  $('[data-r-remove]', li).addEventListener('click', () => cart.remove(item.id));
  qtyInput.addEventListener('change', () => {
    const v = parseInt(qtyInput.value, 10);
    if (Number.isNaN(v)) qtyInput.value = String(cart.qtyOf(item.id));
    else cart.setQty(item.id, v);
  });
  return li;
}

function syncItems(state: CartState, changedId?: string) {
  const ids = new Set(state.items.map((i) => i.id));

  // Hapus baris yang sudah tidak ada
  rows.forEach((li, id) => {
    if (ids.has(id)) return;
    rows.delete(id);
    const hadFocus = li.contains(document.activeElement);
    if (motion) {
      gsap.to(li, {
        height: 0, autoAlpha: 0, paddingTop: 0, paddingBottom: 0, duration: 0.5, ease: EASE,
        onComplete: () => li.remove(),
      });
    } else li.remove();
    if (hadFocus) $<HTMLElement>('#order-title').focus?.();
  });

  // Tambah / perbarui baris
  state.items.forEach((item) => {
    let li = rows.get(item.id);
    if (!li) {
      li = createRow(item);
      rows.set(item.id, li);
      itemsList.appendChild(li);
      if (motion) {
        gsap.from(li, { height: 0, autoAlpha: 0, x: 16, paddingTop: 0, paddingBottom: 0, duration: 0.7, ease: EASE, clearProps: 'all' });
      }
    }
    const qtyInput = $<HTMLInputElement>('[data-r-qty]', li);
    if (document.activeElement !== qtyInput) qtyInput.value = String(item.qty);
    $('[data-r-sub]', li).textContent = formatRupiah(item.qty * item.hargaPerHari);
    if (motion && item.id === changedId) {
      gsap.fromTo($('[data-r-sub]', li), { opacity: 0.4 }, { opacity: 1, duration: 0.6, ease: EASE });
    }
  });

  emptyState.hidden = state.items.length > 0;
}

/* =========================================================
 * C. Ringkasan + D. Tombol
 * ======================================================= */
const tweened = new WeakMap<HTMLElement, { v: number }>();
function animateNumber(el: HTMLElement, value: number, fmt: (n: number) => string) {
  let obj = tweened.get(el);
  if (!obj) {
    obj = { v: value };
    tweened.set(el, obj);
    el.textContent = fmt(value);
    return;
  }
  if (!motion) {
    obj.v = value;
    el.textContent = fmt(value);
    return;
  }
  gsap.to(obj, {
    v: value, duration: 0.7, ease: 'expo.out', overwrite: true,
    onUpdate: () => (el.textContent = fmt(obj!.v)),
  });
}

const sumItems = $('[data-sum-items]');
const sumPerDay = $('[data-sum-perday]');
const sumDays = $('[data-sum-days]');
const sumDaysTotal = $('[data-sum-days-total]');
const sumTotal = $('[data-sum-total]');
const badge = $('[data-badge]');
const barItems = $('[data-bar-items]');
const barDays = $('[data-bar-days]');
const barTotal = $('[data-bar-total]');
const barBadge = $('[data-bar-badge]');
const checkout = $<HTMLButtonElement>('[data-checkout]');
const hint = $('[data-checkout-hint]');
const int = (n: number) => String(Math.round(n));

function pulse(el: HTMLElement) {
  if (!motion) return;
  gsap.fromTo(el, { scale: 1.3 }, { scale: 1, duration: 0.6, ease: EASE, overwrite: true });
}

function syncSummary(state: CartState, s: ReturnType<typeof summarize>) {
  animateNumber(sumItems, s.totalItems, int);
  animateNumber(sumPerDay, s.perDay, formatRupiah);
  sumDays.textContent = String(s.days);
  animateNumber(sumDaysTotal, s.total, formatRupiah);
  animateNumber(sumTotal, s.total, formatRupiah);
  animateNumber(barTotal, s.total, formatRupiah);
  badge.textContent = String(s.totalItems);
  barBadge.textContent = String(s.totalItems);
  barItems.textContent = String(s.totalItems);
  barDays.textContent = String(s.days);

  const err = dateError(state.customer);
  const ok = s.canCheckout && !err;
  checkout.disabled = !ok;

  const missing: string[] = [];
  if (!state.items.length) missing.push('minimal 1 item');
  if (!state.customer.nama.trim()) missing.push('nama');
  if (!state.customer.alamat.trim()) missing.push('alamat acara');
  if (!s.days || err) missing.push('tanggal yang valid');
  hint.textContent = ok ? 'Pesan akan dibuka di WhatsApp — belum ada pembayaran.' : `Lengkapi: ${missing.join(', ')}.`;
}

checkout.addEventListener('click', () => {
  const state = cart.get();
  const s = summarize(state);
  if (!s.canCheckout || dateError(state.customer)) return;
  // TODO(backend): kirim pesanan ke API terlebih dahulu bila diperlukan.
  window.open(waLink(buildOrderMessage(state)), '_blank', 'noopener');
});

/* =========================================================
 * Drawer HP
 * ======================================================= */
const panel = $('[data-panel]');
const overlay = $('[data-overlay]');
const openBtn = $<HTMLButtonElement>('[data-panel-open]');
const closeBtn = $<HTMLButtonElement>('[data-panel-close]');
const desktop = window.matchMedia('(min-width: 1024px)');
let lastFocus: HTMLElement | null = null;

function setDrawer(open: boolean) {
  if (desktop.matches) open = false;
  panel.toggleAttribute('data-open', open);
  overlay.toggleAttribute('data-open', open);
  openBtn.setAttribute('aria-expanded', String(open));
  if (open) {
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    lastFocus = document.activeElement as HTMLElement;
    document.documentElement.style.overflow = 'hidden';
    getLenis()?.stop();
    setTimeout(() => closeBtn.focus(), 50);
  } else {
    panel.removeAttribute('role');
    panel.removeAttribute('aria-modal');
    document.documentElement.style.overflow = '';
    getLenis()?.start();
    if (lastFocus && !desktop.matches) lastFocus.focus({ preventScroll: true });
    lastFocus = null;
  }
}

openBtn.addEventListener('click', () => setDrawer(true));
closeBtn.addEventListener('click', () => setDrawer(false));
overlay.addEventListener('click', () => setDrawer(false));
desktop.addEventListener('change', () => panel.hasAttribute('data-open') && setDrawer(false));

document.addEventListener('keydown', (e) => {
  if (!panel.hasAttribute('data-open')) return;
  if (e.key === 'Escape') setDrawer(false);
  if (e.key === 'Tab') {
    // Fokus tetap di dalam drawer
    const f = $$<HTMLElement>('button:not([disabled]), input, textarea, [href]', panel).filter((el) => el.offsetParent !== null);
    if (!f.length) return;
    const first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

// Geser drawer ke bawah untuk menutup (dari area header)
let dragY: number | null = null;
const dragZone = $('header', panel);
dragZone.addEventListener('touchstart', (e) => (dragY = e.touches[0].clientY), { passive: true });
dragZone.addEventListener('touchend', (e) => {
  if (dragY !== null && e.changedTouches[0].clientY - dragY > 60) setDrawer(false);
  dragY = null;
});

/* =========================================================
 * Satu sumber kebenaran: render ulang dari state
 * ======================================================= */
let prevCount = -1;
cart.subscribe((state, change) => {
  const s = summarize(state);
  syncCards(state);
  syncCustomer(state, s.days);
  syncItems(state, change?.id);
  syncSummary(state, s);
  if (prevCount >= 0 && s.totalItems > prevCount) {
    pulse(badge);
    pulse(barBadge);
  }
  prevCount = s.totalItems;
});

applyFilter(false);
