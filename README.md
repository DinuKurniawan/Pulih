# PULIH — Klinik Smartphone · Landing Page

Landing page satu halaman (statis) berbahasa Indonesia untuk jasa service smartphone **Pulih**: cepat, transparan, dan bergaransi di Depok. Dibangun dengan HTML5, Tailwind CSS v4, Vanilla JavaScript, GSAP + ScrollTrigger, dan Three.js.

> Semua data usaha di halaman ini adalah **contoh/placeholder** (nama, nomor WhatsApp, alamat, jam buka, harga, ulasan, nama tim). Ganti dengan data asli sebelum dipublikasikan — lihat [Kustomisasi](#kustomisasi).

## Menjalankan Proyek

Aset hasil build sudah tersedia di folder `assets/`, jadi halaman bisa langsung dibuka. Untuk server lokal:

```bash
npm install        # pasang dependensi (tailwindcss, esbuild, three, gsap, fontsource)
npm run build      # salin vendor+font, kompilasi CSS, bundel Three.js
npm run dev        # server statis di http://127.0.0.1:4173 (port bisa diubah via env PORT)
```

Saat mengubah `src/input.css` atau `src/hero-three.js`:

```bash
npm run watch:css              # Tailwind mode watch (kompilasi ulang otomatis)
npm run build:js               # bundel ulang src/hero-three.js -> assets/js/hero-three.bundle.js
```

| Skrip | Fungsi |
| --- | --- |
| `npm run build:assets` | Menyalin `gsap.min.js`, `ScrollTrigger.min.js`, dan 2 font woff2 dari `node_modules` ke `assets/`. |
| `npm run build:css` | Kompilasi & minify `src/input.css` → `assets/css/styles.css`. |
| `npm run build:js` | Bundel & minify `src/hero-three.js` → `assets/js/hero-three.bundle.js` (IIFE, global `window.PulihHero`). |
| `npm run build` | Menjalankan ketiganya berurutan. |
| `npm run dev` | Server statis lokal tanpa dependensi (`scripts/serve.mjs`). |

## Fitur

- **Satu halaman, delapan bagian**: Navbar sticky → Hero → Keunggulan & Garansi → marquee pemisah → Layanan → Cara Kerja → Estimasi Harga → Testimoni & Tim Teknisi → Konsultasi (form gelap) → Lokasi & Footer.
- **Navbar Dynamic Island**: transparan penuh selebar halaman di puncak (`scrollY < 80`) lalu menyusut mulus menjadi kapsul kaca mengambang di tengah atas (`#navbar-island`, tinggi 56px, radius penuh, `backdrop-blur`) sejak `scrollY >= 80`; logo & tagline ikut mengecil, CTA ringkas menjadi "Konsultasi", scrollspy dengan `aria-current="true"`, serta menu hamburger mobile yang turun tepat di bawah kapsul (tutup lewat tautan, tombol Escape, atau `aria-expanded`).
- **Hero 3D**: scene low-poly HP dengan garis detak berdenyut (Three.js) dimuat **lazy** setelah halaman idle atau setelah `load` + `requestIdleCallback`. Berhenti merender saat keluar viewport atau tab tidak aktif. Bila WebGL tidak tersedia, gagal dimuat, atau `saveData` aktif, ilustrasi **SVG/CSS fallback** tetap tampil.
- **Animasi GSAP + ScrollTrigger**: intro hero, reveal per bagian, counter statistik (`10+`, `5.000+`, `4,9/5`, `90 hari`), dan marquee pemisah. Semua menghormati `prefers-reduced-motion: reduce` dan gagal dengan aman (konten tetap terlihat tanpa JS).
- **Marquee testimoni tanpa jeda**: 6 kartu ulasan dalam satu track berisi dua set identik (CSS murni, `translateX(0 → -50%)` linear 50 detik) dengan efek fade di tepi kiri-kanan. Animasi berhenti otomatis saat kursor atau fokus keyboard berada di area kartu, tanpa tombol kontrol tambahan.
- **Scroller layanan**: enam kartu layanan berada dalam satu baris horizontal dengan `scroll-snap`, kartu tetap memiliki lebar konsisten, scrollbar disembunyikan, dan kartu berikutnya mengintip di layar kecil sebagai petunjuk gestur geser.
- **Statistik di seam Hero**: kartu pencapaian ditempatkan sebagai panel overlap di garis batas Hero gelap dan section “Kenapa Pulih” (`#statistik`, `z-20`, margin atas negatif responsif); angka berjalan dari nol ke nilai target dengan format Indonesia dan langsung menampilkan nilai akhir saat `prefers-reduced-motion` aktif.
- **Semua tautan WhatsApp dinamis**: nomor & pesan diatur dari satu tempat (`assets/js/config.js`); tombol bulat di tiap kartu layanan membuka chat dengan pesan sesuai layanan.
- **Form konsultasi → WhatsApp**: validasi HTML5 (termasuk pola nomor telepon), lalu membuka `wa.me` dengan pesan rapi berisi nama, nomor WA, tipe HP, kendala, preferensi layanan, dan catatan. Tersedia status `aria-live` dan tautan cadangan bila popup diblokir.
- **SEO & berbagi**: meta description, Open Graph, `lang="id"`, dan JSON-LD `MobilePhoneStore` (alamat, jam buka, rating, daftar layanan).
- **Aksesibilitas**: skip link, struktur heading berurutan, label form eksplisit, teks alternatif gambar, area fokus jelas, target sentuh besar, `aria-hidden` pada elemen dekoratif.
- **Responsif & ringan**: mobile-first; gambar WebP teroptimasi; font variable self-hosted (Plus Jakarta Sans + Inter); tanpa framework runtime.

## Struktur Proyek

```text
.
├── index.html                  # Seluruh markup satu halaman + sprite ikon SVG + JSON-LD
├── assets/
│   ├── css/styles.css          # Hasil build Tailwind CSS v4 (jangan diedit langsung)
│   ├── js/
│   │   ├── config.js           # Konfigurasi bisnis (nomor WhatsApp, dll.)
│   │   ├── main.js             # Semua interaksi (navbar, menu, scrollspy, form, GSAP, loader 3D)
│   │   └── hero-three.bundle.js# Hasil bundel Three.js (jangan diedit langsung)
│   ├── vendor/                 # gsap.min.js, ScrollTrigger.min.js (salinan dari node_modules)
│   ├── fonts/                  # plus-jakarta-sans & inter (.woff2)
│   ├── img/                    # 10 foto WebP (hero, 2 kolase, 6 layanan, 1 foto konsultasi)
│   └── favicon.svg
├── src/
│   ├── input.css               # Sumber Tailwind v4: token @theme, base, komponen
│   └── hero-three.js           # Sumber scene Three.js
├── scripts/
│   ├── copy-vendor.mjs         # Penyalin vendor & font
│   └── serve.mjs               # Server statis lokal
├── docs/                       # Catatan desain tambahan
├── CREDITS.md                  # Kredit foto, font, dan pustaka
└── (dokumen PRD & design system)
```

## Kustomisasi

### 1. Nomor WhatsApp & brand — `assets/js/config.js`

```js
window.PULIH_CONFIG = {
  brand: "Pulih",
  waNumber: "6281234567890",          // format internasional tanpa "+" / spasi
  waDisplay: "0812-3456-7890",
  defaultMessage: "Halo Pulih, saya ingin konsultasi gratis ...",
};
```

Semua tautan `[data-wa]`, tautan `[data-wa-href]`, teks `[data-wa-display]`, tombol kartu layanan (`data-consult-service`), dan tautan cadangan form otomatis memakai nilai ini saat halaman dimuat.

### 2. Konten di `index.html`

| Yang diubah | Lokasi |
| --- | --- |
| Nomor telepon yang tampil (tanpa JS / sebelum hidrasi) & meta | Cari `0812-3456-7890` dan `+62-812-3456-7890` (JSON-LD) |
| Alamat, peta, jam operasional | Section `#kontak` (`<footer>`): teks alamat, URL Google Maps (`maps.google.com/maps?q=...`), tautan "Buka di Google Maps"/rute; jam buka di kartu gelap footer dan JSON-LD |
| Harga layanan | Section `#harga` (baris `.price-row`) dan `makesOffer` di JSON-LD |
| Layanan & pesan kartu | Section `#layanan` (atribut `data-consult-service` pada tombol bulat) |
| Testimoni | Section `#testimoni` (`#review-marquee`): 6 kartu `.review-card` di `.review-set` pertama **dan salinannya yang identik** di `.review-set` kedua (`aria-hidden="true"`). Bila menambah/mengubah ulasan, terapkan perubahan yang sama di kedua set agar loop tetap mulus; sesuaikan durasi `review-marquee` di `src/input.css` (50 detik untuk 6 kartu) lalu `npm run build:css`. |
| Tim teknisi | Section `#testimoni` (`.team-card`, monogram inisial + gradien; ganti dengan foto asli bila ada) |
| Domain/URL & gambar OG | `<head>`: `og:image`, `url` di JSON-LD |

> Setelah mengubah kelas Tailwind di `index.html`, jalankan `npm run build:css` agar kelas baru ikut terkompilasi.

### 3. Tema & gaya — `src/input.css`

Warna brand, font, radius, dan komponen (`.btn-primary`, `.eyebrow`, `.h2`, `.service-card`, `.price-row`, dll.) didefinisikan di blok `@theme` dan `@layer components`. Ubah token di sana lalu jalankan `npm run build:css`.

## Catatan Teknis

- **Tanpa JS / gagal muat**: konten tetap terlihat karena animasi hanya menyembunyikan elemen saat runtime GSAP aktif; fallback hero berupa SVG/CSS selalu ada di DOM.
- **Reduced motion**: `initMotion()` berhenti lebih awal, marquee pemisah diam, marquee testimoni dimatikan di posisi awal (tombol jeda disembunyikan), transisi/animasi CSS dipersingkat, smooth scroll diganti `auto`, dan scene Three.js dirender sekali secara statis.
- **Form** hanya membuka WhatsApp (`window.open`); tidak ada backend atau penyimpanan data. Jika popup diblokir, tautan cadangan (`#form-fallback`) ditampilkan.
- **Google Maps** dimuat lewat iframe embed standar tanpa API key; ganti URL `q=` dengan koordinat/alamat asli.
- **Deploy**: unggah `index.html` dan folder `assets/` ke hosting statis apa pun (Netlify, Vercel, GitHub Pages, Nginx). `node_modules/`, `src/`, `scripts/`, dan dokumen kerja tidak diperlukan saat produksi.

## Kredit

Lihat [CREDITS.md](CREDITS.md) untuk daftar foto Pexels, font, dan pustaka beserta lisensinya.
