/**
 * Store keranjang + data pemesan (tanpa framework).
 * Disimpan di localStorage, semua akses dibungkus try/catch.
 *
 * TODO(backend): bila keranjang perlu tersimpan di server (mis. akun user),
 * ganti load()/persist() dengan panggilan API.
 */
import type { Product } from './api';
import { countDays } from './format';

export interface CartItem {
  id: string;
  nama: string;
  hargaPerHari: number;
  qty: number;
}

export interface Customer {
  nama: string;
  alamat: string;
  mulai: string; // YYYY-MM-DD
  selesai: string; // YYYY-MM-DD
}

export interface CartState {
  items: CartItem[];
  customer: Customer;
}

const KEY = 'kala-cart-v1';
const MAX_QTY = 999;

const empty = (): CartState => ({
  items: [],
  customer: { nama: '', alamat: '', mulai: '', selesai: '' },
});

function load(): CartState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const parsed = JSON.parse(raw) as Partial<CartState>;
    const base = empty();
    return {
      items: Array.isArray(parsed.items)
        ? parsed.items.filter((i) => i && typeof i.id === 'string' && i.qty > 0)
        : [],
      customer: { ...base.customer, ...(parsed.customer ?? {}) },
    };
  } catch {
    return empty();
  }
}

function persist(state: CartState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* storage penuh / diblokir — keranjang tetap jalan di memori */
  }
}

type Listener = (state: CartState, change?: { type: 'add' | 'qty' | 'remove' | 'customer'; id?: string }) => void;

export function createCart() {
  let state = load();
  const listeners = new Set<Listener>();

  const emit: Listener = (s, c) => {
    persist(s);
    listeners.forEach((l) => l(s, c));
  };

  return {
    get: () => state,
    subscribe(fn: Listener) {
      listeners.add(fn);
      fn(state);
      return () => listeners.delete(fn);
    },
    qtyOf: (id: string) => state.items.find((i) => i.id === id)?.qty ?? 0,
    add(p: Pick<Product, 'id' | 'nama' | 'hargaPerHari'>) {
      const existing = state.items.find((i) => i.id === p.id);
      if (existing) return this.setQty(p.id, existing.qty + 1);
      state = { ...state, items: [...state.items, { id: p.id, nama: p.nama, hargaPerHari: p.hargaPerHari, qty: 1 }] };
      emit(state, { type: 'add', id: p.id });
    },
    setQty(id: string, qty: number) {
      if (qty <= 0) return this.remove(id);
      const q = Math.min(MAX_QTY, Math.floor(qty));
      state = { ...state, items: state.items.map((i) => (i.id === id ? { ...i, qty: q } : i)) };
      emit(state, { type: 'qty', id });
    },
    remove(id: string) {
      state = { ...state, items: state.items.filter((i) => i.id !== id) };
      emit(state, { type: 'remove', id });
    },
    setCustomer(patch: Partial<Customer>) {
      state = { ...state, customer: { ...state.customer, ...patch } };
      emit(state, { type: 'customer' });
    },
  };
}

export type Cart = ReturnType<typeof createCart>;

export function summarize(state: CartState) {
  const days = countDays(state.customer.mulai, state.customer.selesai);
  const totalItems = state.items.reduce((s, i) => s + i.qty, 0);
  const perDay = state.items.reduce((s, i) => s + i.qty * i.hargaPerHari, 0);
  const c = state.customer;
  const customerComplete = c.nama.trim() !== '' && c.alamat.trim() !== '' && days > 0;
  return {
    days,
    totalItems,
    perDay,
    total: perDay * Math.max(days, 0),
    customerComplete,
    canCheckout: customerComplete && state.items.length > 0,
  };
}
