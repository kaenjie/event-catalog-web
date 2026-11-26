/**
 * Konfigurasi & konten statis situs.
 * TODO(backend): bagian ini bisa dipindah ke CMS / database bila perlu.
 */

const u = (id: string, w = 1200) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=70`;

export const site = {
  name: 'Kala Event',
  tagline: 'Merangkai momen, merapikan setiap detail.',
  description:
    'Kala Event — jasa event organizer & sewa perlengkapan acara untuk pernikahan, ulang tahun, acara kantor, seminar, dan komunitas.',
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
  { label: 'Layanan', href: '/#layanan' },
  { label: 'Produk', href: '/#produk' },
  { label: 'Portofolio', href: '/#portofolio' },
  { label: 'FAQ', href: '/#faq' },
];

export const heroPhotos = [
  { src: u('1519741497674-611481863552', 600), alt: 'Dekorasi meja pernikahan dengan bunga putih' },
  { src: u('1530103862676-de8c9debad1d', 600), alt: 'Perayaan ulang tahun dengan balon' },
  { src: u('1540575467063-178a50c2df87', 600), alt: 'Peserta seminar di ruang konferensi' },
  { src: u('1478146896981-b80fe463b330', 600), alt: 'Meja makan malam yang tertata rapi' },
  { src: u('1492684223066-81342ee5ff30', 600), alt: 'Keramaian acara komunitas di malam hari' },
  { src: u('1465495976277-4387d4b0b4c6', 600), alt: 'Pasangan pengantin bergandengan tangan' },
  { src: u('1511578314322-379afb476865', 600), alt: 'Acara kantor di ruang pertemuan' },
  { src: u('1513151233558-d860c5398176', 600), alt: 'Balon dan dekorasi pesta' },
];

export const statement = {
  title: 'Kami percaya acara terbaik terasa ringan bagi tuan rumahnya.',
  body: 'Sejak hari pertama, Kala Event membantu keluarga, perusahaan, dan komunitas menyiapkan acara dari konsep hingga bongkar muat. Anda cukup hadir — sisanya kami rapikan.',
};

export const stats = [
  { value: 850, suffix: '+', label: 'Acara terselenggara' },
  { value: 120, suffix: '+', label: 'Klien korporat' },
  { value: 98, suffix: '%', label: 'Klien puas' },
  { value: 10, suffix: '', label: 'Tahun pengalaman' },
];

export const services = [
  { title: 'Pernikahan', desc: 'Dari akad intim hingga resepsi ratusan tamu — dekorasi, tata panggung, dan koordinasi hari-H.' },
  { title: 'Ulang Tahun', desc: 'Pesta anak, sweet seventeen, hingga perayaan keluarga dengan tema yang personal.' },
  { title: 'Acara Kantor', desc: 'Gathering, peluncuran produk, dan malam apresiasi yang rapi sesuai identitas perusahaan.' },
  { title: 'Seminar', desc: 'Panggung, tata suara, registrasi, dan perlengkapan presentasi untuk acara edukatif.' },
  { title: 'Komunitas', desc: 'Festival kecil, meet-up, dan acara amal dengan anggaran yang efisien.' },
];

export const scrollSentence =
  'Setiap acara punya cerita. Tugas kami memastikan cerita itu berjalan tenang, tepat waktu, dan dikenang lama oleh semua yang hadir.';

// Judul netral — ganti dengan nama acara asli beserta fotonya.
export const portfolio = [
  { title: 'Acara 1', category: 'Dokumentasi', year: 2025, img: u('1469371670807-013ccf25f16a', 900) },
  { title: 'Acara 2', category: 'Dokumentasi', year: 2025, img: u('1511795409834-ef04bbd61622', 900) },
  { title: 'Acara 3', category: 'Dokumentasi', year: 2024, img: u('1464366400600-7168b8af9bc3', 900) },
  { title: 'Acara 4', category: 'Dokumentasi', year: 2024, img: u('1505373877841-8d25f7d46678', 900) },
  { title: 'Acara 5', category: 'Dokumentasi', year: 2024, img: u('1501281668745-f7f57925c3b4', 900) },
  { title: 'Acara 6', category: 'Dokumentasi', year: 2023, img: u('1519167758481-83f550bb49b3', 900) },
];

// Testimoni contoh (netral) — ganti dengan testimoni klien asli.
export const testimonials = [
  {
    quote: 'Semua berjalan tanpa drama. Kami benar-benar bisa menikmati acara kami sendiri.',
    name: 'Klien 1',
    role: 'Testimoni contoh',
    img: u('1515934751635-c81c6bc9a2d8', 1800),
  },
  {
    quote: 'Timnya sangat responsif. Acara selesai tepat waktu dan semuanya tertata rapi.',
    name: 'Klien 2',
    role: 'Testimoni contoh',
    img: u('1475721027785-f74eccf877e2', 1800),
  },
  {
    quote: 'Persiapannya jelas, harganya transparan. Tamu kami masih membicarakannya sampai sekarang.',
    name: 'Klien 3',
    role: 'Testimoni contoh',
    img: u('1527529482837-4698179dc6ce', 1800),
  },
];

export const steps = [
  { title: 'Pilih produk di katalog', desc: 'Telusuri perlengkapan dan tambahkan yang Anda butuhkan ke daftar pesanan.' },
  { title: 'Atur jumlah & tanggal', desc: 'Tentukan jumlah unit dan tanggal acara — estimasi biaya dihitung otomatis.' },
  { title: 'Konsultasi via WhatsApp', desc: 'Kirim ringkasan pesanan ke tim kami untuk konfirmasi ketersediaan dan detail.' },
];

export const faqs = [
  { q: 'Berapa lama sebelum acara saya harus memesan?', a: 'Idealnya 2–4 minggu sebelumnya untuk acara kecil dan 3–6 bulan untuk pernikahan. Namun kami tetap membantu pesanan mendadak selama perlengkapan tersedia.' },
  { q: 'Apakah harga di katalog sudah termasuk pengiriman?', a: 'Harga katalog adalah harga sewa per hari. Biaya pengiriman, pemasangan, dan bongkar dihitung terpisah sesuai lokasi acara dan akan dikonfirmasi saat konsultasi.' },
  { q: 'Bagaimana sistem pembayarannya?', a: 'Uang muka 50% untuk mengunci tanggal, pelunasan paling lambat H-3. Detail rekening dikirim resmi oleh tim kami melalui WhatsApp.' },
  { q: 'Apakah bisa sewa produk saja tanpa jasa EO?', a: 'Bisa. Anda dapat menyewa perlengkapan saja, memakai jasa koordinasi saja, atau paket lengkap.' },
  { q: 'Area mana saja yang dilayani?', a: 'Kami melayani Jabodetabek secara reguler. Untuk luar kota, silakan konsultasikan — kami sudah beberapa kali menangani acara di Bandung, Yogyakarta, dan Bali.' },
  { q: 'Bagaimana jika acara diundur atau dibatalkan?', a: 'Penjadwalan ulang gratis satu kali bila diinformasikan minimal 14 hari sebelumnya. Kebijakan pembatalan dijelaskan lengkap di surat perjanjian.' },
];
