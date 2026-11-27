/**
 * Konfigurasi & konten statis situs.
 * TODO(backend): bagian ini bisa dipindah ke CMS / database bila perlu.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const site = {
  name: 'Kala Event',
  tagline: 'Sewa perlengkapan acara, siap antar dan pasang.',
  description:
    'Kala Event — sewa perlengkapan acara di Jabodetabek: tenda, kursi & meja, sound system, lighting, serta panggung & dekorasi. Harga sewa per hari, siap antar, pasang, dan bongkar.',
  since: 2016,
  /**
   * Nomor WhatsApp format wa.me: kode negara tanpa "+" dan tanpa "0" di depan
   * (085536792699 → 6285536792699). Dipakai oleh SEMUA tombol WA lewat waLink().
   */
  whatsapp: '6285536792699',
  whatsappDisplay: '0855-3679-2699',
  email: 'halo@kalaevent.id',
  address: 'Jl. Contoh Raya No. 12, Kemang, Jakarta Selatan 12730',
  instagram: { handle: '@kalaevent', url: 'https://instagram.com/kalaevent' },
  socials: [
    { label: 'Instagram', url: 'https://instagram.com/kalaevent' },
    { label: 'TikTok', url: 'https://tiktok.com/@kalaevent' },
    { label: 'YouTube', url: 'https://youtube.com/@kalaevent' },
  ],
};

export const nav = [
  { label: 'Kategori', href: '/#kategori' },
  { label: 'Produk', href: '/#produk' },
  { label: 'Portofolio', href: '/#portofolio' },
  { label: 'FAQ', href: '/#faq' },
];

export const heroPhotos = [
  { src: u('1695393386569-cf141ff2c552', 600), alt: 'Tenda putih terpasang di atas rumput' },
  { src: u('1620735692151-26a7e0748429', 600), alt: 'Meja bulat bertaplak dengan kursi kayu' },
  { src: u('1563680401337-b77b5e0be9f7', 600), alt: 'Speaker line array tergantung di rangka truss' },
  { src: u('1576514129883-2f1d47a65da6', 600), alt: 'Panggung kosong dengan lampu sorot' },
  { src: u('1775476793931-cb484f197760', 600), alt: 'Interior tenda dengan susunan meja dan kursi' },
  { src: u('1483000805330-4eaf0a0d82da', 600), alt: 'Mixer audio dengan tombol menyala' },
  { src: u('1653518882586-588362773209', 600), alt: 'Deretan kursi putih di taman' },
  { src: u('1762952805560-130ccc74c3fa', 600), alt: 'Konsol mixer digital dengan lampu biru' },
];

export const statement = {
  title: 'Alat terawat, stok lengkap, dan tim pemasangan yang sigap.',
  body: 'Setiap tenda, kursi, dan perangkat audio kami cek dan bersihkan sebelum berangkat. Stok di gudang sendiri membuat pesanan ratusan unit tetap aman, dan tim kami mengantar, memasang, serta membongkar sesuai jadwal.',
};

export const stats = [
  { value: 5000, suffix: '+', label: 'Unit alat tersedia' },
  { value: 1200, suffix: '+', label: 'Acara terlayani' },
  { value: 10, suffix: '', label: 'Tahun pengalaman' },
  { value: 5, suffix: '', label: 'Kota terlayani' },
];

/** Kategori sewa — urutan & nama sama dengan kategori produk di data/products.ts. */
export const services = [
  { title: 'Tenda', desc: 'Sarnafil, dome, kerucut, hingga roder — lengkap dengan plafon kain bila diperlukan.' },
  { title: 'Kursi & Meja', desc: 'Kursi futura, chiavari, meja bulat, meja cocktail, dan sofa VIP dengan cover bersih.' },
  { title: 'Sound System', desc: 'Paket 1.000–5.000 watt, mic wireless, dan mixer digital, ditemani teknisi yang standby.' },
  { title: 'Lighting', desc: 'PAR LED, moving head, follow spot, lampu hias, dan smoke machine.' },
  { title: 'Panggung & Dekorasi', desc: 'Panggung modular, rigging truss, backdrop, dan karpet — ukuran menyesuaikan lokasi.' },
];

export const supportServices = ['Antar', 'Pasang', 'Bongkar', 'Teknisi'];

export const scrollSentence =
  'Alat yang tepat, datang tepat waktu. Kami antar, pasang, dan cek ulang semuanya sebelum tamu pertama tiba, lalu bongkar dengan rapi setelah acara selesai.';

// Judul netral — ganti dengan nama acara asli beserta fotonya.
export const portfolio = [
  { title: 'Acara 1', category: 'Tenda roder', year: 2025, img: u('1675376616537-c8aa9ddc9977', 900) },
  { title: 'Acara 2', category: 'Panggung & sound', year: 2025, img: u('1759306221569-028a35bc8c66', 900) },
  { title: 'Acara 3', category: 'Kursi & meja', year: 2024, img: u('1762765685319-fdaf8d22085d', 900) },
  { title: 'Acara 4', category: 'Tenda & meja', year: 2024, img: u('1780682568331-2bc7318210ce', 900) },
  { title: 'Acara 5', category: 'Lighting', year: 2024, img: u('1685746952899-6b41eb23d055', 900) },
  { title: 'Acara 6', category: 'Tenda kerucut', year: 2023, img: u('1758426637769-a00c1edbbcf8', 900) },
];

// Testimoni contoh (netral) — ganti dengan testimoni klien asli.
export const testimonials = [
  {
    quote: 'Tenda dan kursinya bersih, sudah terpasang rapi sehari sebelum acara. Kami tinggal pakai.',
    name: 'Klien 1',
    role: 'Testimoni contoh',
    img: u('1600779547877-be592ef5aad3', 1800),
  },
  {
    quote: 'Sound system jernih dari awal sampai akhir dan teknisinya standby terus. Tidak ada kendala sama sekali.',
    name: 'Klien 2',
    role: 'Testimoni contoh',
    img: u('1558620013-a08999547a36', 1800),
  },
  {
    quote: 'Pengiriman tepat jam yang dijanjikan, jumlah unit pas, dan bongkarnya cepat. Pasti sewa di sini lagi.',
    name: 'Klien 3',
    role: 'Testimoni contoh',
    img: u('1618106494700-4b0049e83ed8', 1800),
  },
];

export const steps = [
  { title: 'Pilih alat di katalog', desc: 'Telusuri tenda, kursi, sound, lighting, dan panggung, lalu tambahkan ke daftar pesanan.' },
  { title: 'Atur jumlah & tanggal sewa', desc: 'Tentukan jumlah unit dan tanggal sewa — estimasi biaya per hari dihitung otomatis.' },
  { title: 'Konsultasi via WhatsApp', desc: 'Kirim ringkasan pesanan untuk konfirmasi stok, ongkos antar-pasang, dan jadwal.' },
  { title: 'Kami antar dan pasang', desc: 'Tim kami datang tepat jadwal, memasang dan mengecek alat, lalu membongkarnya setelah acara.' },
];

export const faqs = [
  { q: 'Berapa lama minimal sewa?', a: 'Minimal sewa 1 hari. Harga di katalog dihitung per hari, jadi sewa 3 hari cukup dikalikan tiga. Untuk sewa seminggu atau lebih, tanyakan harga khusus lewat WhatsApp.' },
  { q: 'Apakah harga sudah termasuk antar dan pasang?', a: 'Belum. Harga katalog adalah harga sewa alat per hari. Biaya antar, pasang, dan bongkar dihitung terpisah sesuai jarak dan jumlah alat, lalu kami konfirmasi saat konsultasi sebelum Anda membayar.' },
  { q: 'Berapa DP-nya, dan apakah ada deposit?', a: 'DP 50% untuk mengunci tanggal dan stok, pelunasan paling lambat saat alat tiba di lokasi. Untuk alat elektronik tertentu kami meminta deposit jaminan yang dikembalikan penuh setelah alat dicek saat bongkar.' },
  { q: 'Bagaimana jika alat rusak atau hilang?', a: 'Kondisi alat kami cek bersama Anda saat serah terima dan saat bongkar. Aus karena pemakaian wajar menjadi tanggungan kami. Kerusakan berat atau kehilangan selama masa sewa dikenai biaya perbaikan atau penggantian sesuai daftar di surat sewa.' },
  { q: 'Area mana saja yang dilayani?', a: 'Jakarta, Bogor, Depok, Tangerang, dan Bekasi kami layani secara reguler. Pengiriman ke luar Jabodetabek bisa dikonsultasikan, dengan biaya transport menyesuaikan jarak.' },
  { q: 'Bisakah membatalkan atau mengubah tanggal sewa?', a: 'Perubahan tanggal gratis satu kali bila diinformasikan minimal 7 hari sebelumnya dan stok masih tersedia. Pembatalan lebih dari 7 hari sebelum tanggal sewa mendapat pengembalian 50% DP; kurang dari itu DP tidak dapat dikembalikan.' },
];
