# Product Requirements Document (PRD): Landing Page Jasa Service Elektronik (HP)

**Versi Dokumen:** 1.1

**Status:** Draft

**Target Platform:** Web (Responsive: Mobile-First & Desktop)

**Model Navigasi:** One-Page Navigation (Smooth Scroll)

## 1. Ringkasan Proyek (Project Overview)

Membangun *landing page* untuk bisnis jasa service elektronik, khususnya perbaikan *smartphone* (HP). Fokus utama dari desain dan struktur informasi adalah **membangun rasa percaya (trust)** dengan cepat dan **mempermudah konversi** pelanggan untuk langsung menghubungi admin/teknisi mengingat kondisi pelanggan yang sedang mengalami kendala perangkat dan membutuhkan perbaikan cepat.

## 2. Tujuan Bisnis & Produk (Goals & Objectives)

* **Meningkatkan Kepercayaan:** Menampilkan transparansi estimasi harga, garansi, keamanan data, serta bukti sosial (testimoni & dokumentasi pengerjaan).

* **Mempercepat Konversi:** Meminimalkan friksi komunikasi dengan tombol aksi (*Call-to-Action*) WhatsApp yang selalu menonjol dan mudah diakses.

* **Optimalisasi Perangkat Mobile:** Memastikan tampilan navigasi bersih, ringan, dan mudah dioperasikan dengan satu tangan pada layar ponsel.

## 3. Target Pengguna (Target Audience)

* Pengguna *smartphone* yang perangkatnya mengalami kerusakan fisik (LCD pecah, baterai kembung/drop, kena air) atau masalah sistem (mati total, IC rusak, *software*).

* Pelanggan yang mencari kejelasan harga, jaminan garansi, serta keamanan data pribadi sebelum memutuskan datang ke toko atau memesan layanan.

## 4. Tech Stack (Teknologi yang Digunakan)

Proyek ini dibangun dengan arsitektur *front-end* yang ringan, modern, dan interaktif tanpa ketergantungan pada *framework* JavaScript berat:

* **HTML5:** Struktur dasar semantik halaman web untuk mendukung aksesibilitas dan SEO.

* **Tailwind CSS:** *Utility-first CSS framework* untuk mempercepat pengembangan antarmuka yang responsif (*mobile-first*), bersih, dan konsisten.

* **Vanilla JavaScript (ES6+):** Logika interaktif sisi klien seperti *smooth scrolling*, *toggle* navigasi *mobile* (*hamburger menu*), *modal*/interaksi UI, serta integrasi tautan WhatsApp dinamis.

* **Three.js:** Pustaka grafis 3D (WebGL) untuk menghadirkan elemen visual interaktif di bagian *Hero* atau latar belakang (misalnya model 3D *smartphone* atau partikel geometris halus yang modern dan profesional).

* **GSAP (GreenSock Animation Platform):** Pustaka animasi performa tinggi untuk transisi masuk (*entrance animations*), *scroll-triggered animations* (*ScrollTrigger*), serta *micro-interactions* agar halaman terasa hidup dan responsif.

## 5. Arsitektur Informasi & Kebutuhan Fungsional

Website menggunakan konsep **One-Page Navigation** di mana setiap item menu pada *Header/Navbar* akan menggulir (*smooth scroll*) halaman menuju bagian (*section*) terkait.

### 5.1. Header / Navbar (Menu Utama)

* **Aturan Desain:** Maksimal 5–6 item menu agar tampilan tetap bersih (*clean*) dan tidak membingungkan, terutama pada tampilan ponsel (menggunakan *hamburger menu* untuk *mobile*).

* **Daftar Menu:**

  1. Layanan

  2. Estimasi Harga

  3. Keunggulan / Garansi

  4. Cara Kerja

  5. Testimoni / Portofolio

  6. Lokasi & Kontak

### 5.2. Tombol Aksi Utama (Primary CTA Button)

* **Label:** `"Konsultasi Gratis"` atau `"Chat WhatsApp"`

* **Posisi:** Pojok kanan atas pada *Header/Navbar* (juga disarankan menggunakan *floating button* di pojok kanan bawah untuk tampilan *mobile*).

* **Visual:** Menggunakan warna kontras yang menonjol dibanding warna latar belakang *navbar* (misal: hijau WhatsApp atau warna aksen *brand*).

* **Fungsionalitas:** Mengarahkan pengunjung langsung ke tautan WhatsApp Admin (`https://wa.me/...`) dengan *pre-filled text* untuk mempermudah pelanggan langsung berkonsultasi mengenai kerusakan.

### 5.3. Detail Konten per Bagian (Page Sections)

#### A. Layanan (*Services*)

* **Tujuan:** Memberikan kepastian bahwa toko mampu menangani masalah dan merek HP pelanggan.

* **Kebutuhan Konten:**

  * Daftar jenis kerusakan yang ditangani (Ganti LCD, Baterai, IC, Mati Total, Kena Air, *Software*, dll.).

  * Daftar/logo merek HP yang didukung (iPhone, Samsung, Xiaomi, Oppo, Vivo, dll.).

#### B. Estimasi Harga (*Pricing*)

* **Tujuan:** Memberikan transparansi biaya awal sebelum pelanggan datang ke toko.

* **Kebutuhan Konten:**

  * Tabel atau kartu (*card*) daftar kisaran biaya perbaikan berdasarkan jenis kerusakan/tipe HP.

  * Catatan *disclaimer* bahwa harga final akan dikonfirmasi setelah pengecekan fisik.

#### C. Keunggulan / Garansi (*Why Us / Warranty*)

* **Tujuan:** Menghilangkan keraguan pelanggan terkait kualitas dan keamanan.

* **Kebutuhan Konten:**

  * Informasi masa garansi perbaikan.

  * Penjelasan kualitas *sparepart* yang digunakan (Original / OEM).

  * Jaminan keamanan dan privasi data pribadi pelanggan selama proses pengerjaan.

#### D. Cara Kerja / Alur Service (*How It Works*)

* **Tujuan:** Menjelaskan kemudahan proses perbaikan dari awal hingga selesai.

* **Kebutuhan Konten:**

  * Diagram alur atau langkah bernomor (*step-by-step*):

    `Konsultasi` $\rightarrow$ `Cek Fisik` $\rightarrow$ `Konfirmasi Biaya` $\rightarrow$ `Pengerjaan` $\rightarrow$ `Selesai`

  * Informasi tambahan mengenai opsi layanan **Antar-Jemput** atau **Home Service** (jika tersedia).

#### E. Testimoni / Portofolio (*Testimonials & Portfolio*)

* **Tujuan:** Membuktikan kredibilitas dan keahlian teknisi (*social proof*).

* **Kebutuhan Konten:**

  * Ulasan/rating dari pelanggan sebelumnya.

  * Galeri foto atau video singkat dokumentasi pengerjaan (bisa berupa konsep *before-after*).

#### F. Lokasi & Kontak (*Location & Contact*)

* **Tujuan:** Memudahkan pelanggan yang ingin datang langsung (*walk-in*) ke toko fisik.

* **Kebutuhan Konten:**

  * Alamat lengkap toko.

  * Sematan peta interaktif (integrasi **Google Maps**).

  * Jam operasional harian.

  * Nomor telepon aktif / tombol arahkan ke WhatsApp.

## 6. Kebutuhan Non-Fungsional (Non-Functional Requirements)

* **Responsivitas:** Tampilan harus proporsional dan nyaman diakses di *desktop*, *tablet*, dan terutama *smartphone*.

* **Performa & Kecepatan:** Waktu muat halaman (*page load*) cepat, mengingat pengguna mungkin mengakses menggunakan jaringan seluler saat HP sedang bermasalah atau darurat. Penggunaan aset **Three.js** harus dioptimalkan (*low-poly* / *lazy initialization*) agar tidak memberatkan *render* di perangkat *mobile* spesifikasi menengah ke bawah.

* **Sticky Navbar:** *Header* disarankan tetap menempel di bagian atas layar (*sticky*) saat halaman digulir agar tombol CTA `"Konsultasi Gratis"` / `"Chat WhatsApp"` selalu dapat dijangkau kapan saja.

* **Aksesibilitas:** Ukuran teks mudah dibaca dan tombol CTA memiliki area sentuh (*tap target*) yang cukup besar untuk pengguna layar sentuh.