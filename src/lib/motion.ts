/**
 * Inisialisasi animasi global: Lenis smooth scroll + GSAP ScrollTrigger.
 * Jika prefers-reduced-motion aktif, tidak ada animasi maupun smooth scroll.
 */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export const EASE = 'power3.out';
export const STAGGER = 0.05;

let lenis: Lenis | null = null;
export const getLenis = () => lenis;

function initLenis() {
  // lerp tinggi = scroll terasa langsung, hanya sedikit dihaluskan.
  // Sentuhan (HP/tablet) memakai scroll bawaan browser (syncTouch mati).
  lenis = new Lenis({ lerp: 0.2, smoothWheel: true, syncTouch: false, wheelMultiplier: 1 });
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => lenis?.raf(time * 1000));
  gsap.ticker.lagSmoothing(0);

  // Tautan anchor (#kategori dst.) lewat Lenis
  document.addEventListener('click', (e) => {
    if (e.defaultPrevented) return;
    const a = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href*="#"]');
    if (!a) return;
    const url = new URL(a.href, location.href);
    if (url.pathname !== location.pathname || !url.hash) return;
    if (!document.querySelector(url.hash)) return;
    e.preventDefault();
    scrollToHash(url.hash);
  });
}

const NAV_OFFSET = 72;

/**
 * Gulir ke elemen #hash (lewat Lenis bila aktif, scroll bawaan bila tidak),
 * perbarui URL, lalu pindahkan fokus ke target untuk pengguna keyboard.
 */
export function scrollToHash(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  if (lenis) {
    lenis.scrollTo(target, { offset: -NAV_OFFSET, duration: 0.9 });
  } else {
    const top = target.getBoundingClientRect().top + window.scrollY - NAV_OFFSET;
    window.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' });
  }
  history.pushState(null, '', hash);
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
}

/** Fade-up bagian saat masuk layar; anak [data-reveal-item] muncul bergantian. */
function initReveals() {
  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((section) => {
    const items = section.querySelectorAll<HTMLElement>('[data-reveal-item]');
    const targets = items.length ? Array.from(items) : [section];
    gsap.from(targets, {
      y: 24,
      // opacity (bukan autoAlpha) agar konten tetap terbaca pembaca layar sebelum di-scroll
      opacity: 0,
      duration: 0.6,
      ease: EASE,
      stagger: STAGGER,
      scrollTrigger: { trigger: section, start: 'top 85%', once: true },
    });
  });
}

/**
 * Reveal "tirai": [data-curtain] terbuka dari bawah (clip-path) sambil gambar di dalamnya
 * sedikit zoom-out. Target zoom = [data-curtain-zoom] atau <img> pertama.
 * Caption <figcaption> pada <figure> yang sama ikut fade-up tipis.
 */
function initCurtains() {
  const els = gsap.utils.toArray<HTMLElement>('[data-curtain]');
  if (!els.length) return;
  const zoomOf = (el: HTMLElement) => el.querySelector<HTMLElement>('[data-curtain-zoom]') ?? el.querySelector('img');
  els.forEach((el) => {
    gsap.set(el, { clipPath: 'inset(100% 0% 0% 0%)' });
    const z = zoomOf(el);
    if (z) gsap.set(z, { scale: 1.15 });
  });
  ScrollTrigger.batch(els, {
    start: 'top 85%',
    once: true,
    onEnter: (batch) => {
      const targets = batch as HTMLElement[];
      gsap.to(targets, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.7, ease: 'expo.out', stagger: STAGGER });
      gsap.to(targets.map(zoomOf).filter(Boolean), {
        scale: 1, duration: 0.9, ease: 'expo.out', stagger: STAGGER,
        clearProps: 'transform', // kembalikan ke CSS agar hover-zoom tetap jalan
      });
      const caps = targets.map((t) => t.closest('figure')?.querySelector('figcaption')).filter(Boolean);
      if (caps.length) gsap.from(caps, { opacity: 0, y: 12, duration: 0.5, ease: EASE, stagger: STAGGER, delay: 0.15 });
    },
  });
}

/** Angka menghitung naik dari 0. */
function initCounters() {
  document.querySelectorAll<HTMLElement>('[data-count]').forEach((el) => {
    const end = Number(el.dataset.count);
    const obj = { v: 0 };
    el.textContent = '0';
    gsap.to(obj, {
      v: end,
      duration: 1.2,
      ease: 'expo.out',
      scrollTrigger: { trigger: el, start: 'top 85%', once: true },
      onUpdate: () => (el.textContent = Math.round(obj.v).toLocaleString('id-ID')),
    });
  });
}

/** Nama raksasa footer muncul perlahan mendekati akhir halaman. */
function initFooter() {
  const el = document.querySelector<HTMLElement>('[data-footer-name]');
  if (!el) return;
  gsap.fromTo(
    el,
    { yPercent: 35, autoAlpha: 0 },
    {
      yPercent: 0,
      autoAlpha: 1,
      ease: 'none',
      scrollTrigger: { trigger: el, start: 'top bottom', end: 'max', scrub: 0.6 },
    },
  );
}

let started = false;
export function initMotion(): boolean {
  if (started) return !prefersReducedMotion();
  started = true;
  if (prefersReducedMotion()) {
    document.documentElement.classList.remove('motion-ok');
    return false;
  }
  initLenis();
  initReveals();
  initCurtains();
  initCounters();
  initFooter();
  window.addEventListener('load', () => ScrollTrigger.refresh());
  return true;
}
