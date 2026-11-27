import { gsap, ScrollTrigger, initMotion, EASE } from '../lib/motion';

const motion = initMotion();

/* ---------------- Hero ---------------- */
/**
 * Intro: foto masuk dari luar layar sesuai posisinya (kiri/kanan/atas/bawah) dengan sedikit
 * rotasi & skala, mendarat pelan (expo.out). Headline mulai saat foto ±setengah jalan,
 * lalu label, subjudul, dan tombol menyusul. Setelah itu foto melayang pelan.
 * Lapisan transform dipisah agar tidak saling menimpa:
 *   [data-parallax]   → yPercent (scroll)
 *   [data-mouse]      → x/y (ikut mouse)
 *   [data-float]      → y (melayang)
 *   [data-hero-photo] → x/y/rotation/scale (intro)
 * Hanya transform & opacity → tetap ringan di HP.
 */
function hero() {
  const root = document.querySelector<HTMLElement>('[data-hero]');
  if (!root || !motion) return;

  const photos = Array.from(root.querySelectorAll<HTMLElement>('[data-hero-photo]')).filter(
    (el) => el.offsetParent !== null, // abaikan foto yang disembunyikan di HP
  );
  const lines = root.querySelectorAll('[data-hero-line] > span');
  const fades = root.querySelectorAll('[data-hero-fade]');
  const vw = window.innerWidth;
  const vh = window.innerHeight;
  const GAP = 110; // cukup jauh agar bayangan foto pun tidak mengintip
  // Bila skrip terlambat dimuat (pengaman 3 detik sudah menampilkan konten), lewati intro
  const intro = document.documentElement.classList.contains('motion-ok');

  // State awal: di luar layar. Diset sinkron sebelum frame berikutnya, dan CSS
  // (.motion-ok [data-hero-photo] { opacity: 0 }) sudah menyembunyikannya sejak render pertama.
  if (intro) photos.forEach((el) => {
    const r = el.getBoundingClientRect();
    const rot = Number(el.dataset.rot) || 0;
    let x = 0;
    let y = 0;
    switch (el.dataset.from) {
      case 'left': x = -(r.right + GAP); y = -r.height * 0.15; break;
      case 'right': x = vw - r.left + GAP; y = -r.height * 0.15; break;
      case 'top': y = -(r.bottom + GAP); x = (r.left + r.width / 2 < vw / 2 ? -1 : 1) * r.width * 0.2; break;
      case 'bottom': y = vh - r.top + GAP; x = (r.left + r.width / 2 < vw / 2 ? -1 : 1) * r.width * 0.2; break;
    }
    gsap.set(el, { x, y, rotation: rot, scale: 0.85, opacity: 1, force3D: true });
  });
  const PHOTO_DUR = intro ? 1.0 : 0;
  if (intro) {
  gsap.set(lines, { yPercent: 110, y: 0 });
  const tl = gsap.timeline({ delay: 0.1 });
  tl.to(photos, {
    x: 0,
    y: 0,
    rotation: 0,
    scale: 1,
    duration: PHOTO_DUR,
    ease: 'power4.out', // fase terbang lebih terasa dibanding expo.out, tetap mendarat pelan
    stagger: { each: 0.03, from: 'random' },
  })
    // Headline: mask reveal per baris, mulai saat foto ±setengah jalan
    .to(lines, { yPercent: 0, duration: 0.8, ease: 'expo.out', stagger: 0.07 }, 0.3)
    // Label "Sejak", subjudul, tombol panah menyusul
    .fromTo(fades, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.5, ease: 'power3.out', stagger: 0.06 }, 0.6);
  }

  // Melayang pelan setelah mendarat — amplitudo & tempo berbeda tiap foto
  root.querySelectorAll<HTMLElement>('[data-float]').forEach((el, i) => {
    gsap.fromTo(
      el,
      { y: 0 },
      {
        y: (i % 2 ? 1 : -1) * (4 + (i % 3) * 2),
        duration: 2.8 + ((i * 0.7) % 2.2),
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        delay: 0.1 + PHOTO_DUR + i * 0.03,
      },
    );
  });

  // Parallax scroll, kecepatan berbeda tiap foto
  const items = Array.from(root.querySelectorAll<HTMLElement>('[data-parallax]'));
  items.forEach((el) => {
    const speed = Number(el.dataset.speed) || 1;
    gsap.to(el, {
      yPercent: -60 * speed,
      ease: 'none',
      scrollTrigger: { trigger: root, start: 'top top', end: 'bottom top', scrub: true },
    });
  });

  // Ikut mouse (hanya perangkat dengan pointer presisi)
  if (window.matchMedia('(pointer: fine)').matches) {
    const movers = items.map((el) => {
      const m = el.querySelector<HTMLElement>('[data-mouse]')!;
      return {
        x: gsap.quickTo(m, 'x', { duration: 1.2, ease: 'power3.out' }),
        y: gsap.quickTo(m, 'y', { duration: 1.2, ease: 'power3.out' }),
        speed: Number(el.dataset.speed) || 1,
      };
    });
    root.addEventListener('pointermove', (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      movers.forEach((m) => {
        m.x(nx * 40 * m.speed);
        m.y(ny * 30 * m.speed);
      });
    });
  }
}

/* ---------------- Kalimat berubah warna per kata ---------------- */
function scrollText() {
  const el = document.querySelector<HTMLElement>('[data-scroll-text]');
  if (!el || !motion) return;
  const words = el.querySelectorAll('[data-word]');
  gsap.fromTo(
    words,
    { color: '#8E8A80' } /* kontras 3:1 untuk teks besar */,
    {
      color: '#0E1F17',
      ease: 'none',
      stagger: 0.1,
      scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 45%', scrub: 0.5 },
    },
  );
}

/* ---------------- Carousel produk (tanpa autoplay) ---------------- */
function carousel() {
  const root = document.querySelector<HTMLElement>('[data-carousel]');
  if (!root) return;
  const track = root.querySelector<HTMLElement>('[data-track]')!;
  const prev = root.querySelector<HTMLButtonElement>('[data-prev]')!;
  const next = root.querySelector<HTMLButtonElement>('[data-next]')!;
  const progress = root.querySelector<HTMLElement>('[data-progress]')!;
  const slides = Array.from(track.querySelectorAll<HTMLElement>('[data-slide]'));

  const maxScroll = () => track.scrollWidth - track.clientWidth;
  const update = () => {
    const max = maxScroll();
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max - 2;
    const visible = track.clientWidth / track.scrollWidth;
    const ratio = max > 0 ? track.scrollLeft / max : 1;
    progress.style.width = `${(visible + (1 - visible) * ratio) * 100}%`;
  };

  const step = () => {
    const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
    return slides[0].getBoundingClientRect().width + gap;
  };

  const go = (dir: 1 | -1) => {
    const target = Math.max(0, Math.min(maxScroll(), Math.round(track.scrollLeft / step()) * step() + dir * step()));
    if (!motion) {
      track.scrollTo({ left: target, behavior: 'auto' });
      return;
    }
    // Matikan snap sementara agar tween tidak bentrok dengan scroll-snap
    track.style.scrollSnapType = 'none';
    gsap.to(track, {
      scrollLeft: target,
      duration: 0.6,
      ease: EASE,
      overwrite: true,
      onComplete: () => {
        track.style.scrollSnapType = '';
      },
    });
  };

  prev.addEventListener('click', () => go(-1));
  next.addEventListener('click', () => go(1));
  track.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  });
  track.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  update();
}

/* ---------------- Testimoni ---------------- */
function testimonials() {
  const root = document.querySelector<HTMLElement>('[data-testimonials]');
  if (!root) return;
  const imgs = Array.from(root.querySelectorAll<HTMLElement>('[data-t-img]'));
  const quotes = Array.from(root.querySelectorAll<HTMLElement>('[data-t-quote]'));
  const indexEl = root.querySelector<HTMLElement>('[data-t-index]')!;
  let current = 0;

  // Gambar background sedikit parallax
  if (motion) {
    gsap.fromTo(imgs, { yPercent: -6, scale: 1.12 }, {
      yPercent: 6, ease: 'none',
      scrollTrigger: { trigger: root, start: 'top bottom', end: 'bottom top', scrub: true },
    });
  }

  const show = (n: number) => {
    const next = (n + imgs.length) % imgs.length;
    if (next === current) return;
    const d = motion ? 0.6 : 0;
    gsap.to(imgs[current], { autoAlpha: 0, duration: d, ease: EASE });
    gsap.to(imgs[next], { autoAlpha: 1, duration: d, ease: EASE });

    const out = quotes[current];
    const inn = quotes[next];
    out.setAttribute('aria-hidden', 'true');
    inn.removeAttribute('aria-hidden');
    gsap.to(out, { autoAlpha: 0, y: -12, duration: d * 0.7, ease: EASE });
    gsap.fromTo(inn, { autoAlpha: 0, y: 16 }, { autoAlpha: 1, y: 0, duration: d, ease: EASE, delay: d * 0.25 });
    inn.classList.remove('invisible', 'opacity-0');

    current = next;
    indexEl.textContent = String(current + 1).padStart(2, '0');
  };

  root.querySelector('[data-t-prev]')!.addEventListener('click', () => show(current - 1));
  root.querySelector('[data-t-next]')!.addEventListener('click', () => show(current + 1));

  // Swipe di HP
  let startX = 0;
  root.addEventListener('touchstart', (e) => (startX = e.touches[0].clientX), { passive: true });
  root.addEventListener('touchend', (e) => {
    const dx = e.changedTouches[0].clientX - startX;
    if (Math.abs(dx) > 50) show(current + (dx < 0 ? 1 : -1));
  });
}

/* ---------------- FAQ accordion: hanya satu yang terbuka ---------------- */
function faq() {
  const items = Array.from(document.querySelectorAll<HTMLButtonElement>('[data-faq-btn]')).map((btn) => ({
    btn,
    panel: document.getElementById(btn.getAttribute('aria-controls')!)!,
  }));

  const setOpen = (item: (typeof items)[number], open: boolean) => {
    item.btn.setAttribute('aria-expanded', String(open));
    item.panel.toggleAttribute('data-open', open);
    item.panel.inert = !open;
  };

  items.forEach((item) => {
    item.panel.inert = true;
    item.btn.addEventListener('click', () => {
      const willOpen = item.btn.getAttribute('aria-expanded') !== 'true';
      // Tutup yang lain (tinggi + fade lewat transisi CSS), lalu buka/tutup yang diklik
      items.forEach((other) => other !== item && other.btn.getAttribute('aria-expanded') === 'true' && setOpen(other, false));
      setOpen(item, willOpen);
      // Tinggi halaman berubah → hitung ulang posisi ScrollTrigger setelah transisi
      setTimeout(() => ScrollTrigger.refresh(), 750);
    });
  });
}

hero();
scrollText();
carousel();
testimonials();
faq();
