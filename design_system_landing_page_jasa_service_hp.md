# Design System: Landing Page Jasa Service Elektronik (HP)

**Versi Dokumen:** 1.0  
**Referensi Visual:** Adaptasi layout modern *clean-service* (Emerald Green & Deep Slate)  
**Tech Stack Implementasi:** HTML5, Tailwind CSS, Vanilla JS, GSAP, Three.js  

---

## 1. Prinsip Desain (Design Principles)

1. **Clean & Trustworthy:** Menggunakan dominasi latar belakang putih dan abu-abu sangat lembut agar informasi harga, garansi, dan layanan mudah dibaca tanpa distraksi visual.
2. **High-Contrast Action:** Warna hijau *emerald* terang digunakan secara konsisten untuk kata kunci penting pada *headline* dan tombol CTA utama (WhatsApp/Konsultasi) agar langsung menarik perhatian mata.
3. **Structured & Scannable:** Setiap bagian (*section*) menggunakan ritme vertikal yang lapang (*generous whitespace*), kartu bersudut membulat (*rounded cards*), dan ikonografi yang jelas.

---

## 2. Palet Warna (Color Palette)

Palet warna diadaptasi langsung dari template referensi:

### 2.1. Warna Utama (Brand Colors)
| Token Name | Hex Code | Tailwind Equivalent | Penggunaan |
| :--- | :--- | :--- | :--- |
| `brand-primary` | `#0E9F4D` | `emerald-600` (custom) | Tombol CTA utama, *highlight* kata kunci di judul, ikon aktif, *badge* nomor/aksi. |
| `brand-primary-hover` | `#0A7A3B` | `emerald-700` (custom) | State *hover* untuk tombol CTA utama. |
| `brand-light` | `#E6F7ED` | `emerald-50` | Latar belakang ikon dalam lingkaran, *hover* kartu ringan. |
| `brand-accent` | `#16A34A` | `green-600` | Aksen grafis kecil (ikon *sparkle*/bintang, garis indikator). |

### 2.2. Warna Gelap & Netral (Dark & Neutrals)
| Token Name | Hex Code | Tailwind Equivalent | Penggunaan |
| :--- | :--- | :--- | :--- |
| `surface-dark` | `#0F2928` | Custom Deep Pine | Latar belakang *section* Form Booking/Konsultasi & elemen kontras tinggi. |
| `surface-footer` | `#1F2937` | `slate-800` / `#20272F` | Latar belakang *footer* dan overlay gelap pada *Hero*. |
| `text-primary` | `#111827` | `gray-900` | Judul utama (*Heading*) dan teks penting. |
| `text-secondary` | `#4B5563` | `gray-600` | Teks paragraf, deskripsi layanan, dan *caption*. |
| `bg-page` | `#FFFFFF` | `white` | Latar belakang utama *section* terang. |
| `bg-subtle` | `#F3F6F5` | `gray-50` / Custom Mist | Latar belakang selang-seling antar *section* (Services, Steps, Team). |
| `border-subtle` | `#E5E7EB` | `gray-200` | Garis tepi tipis pada kartu atau *divider*. |

---

## 3. Tipografi (Typography)

Menggunakan font sans-serif geometris modern dari Google Fonts: **Plus Jakarta Sans** (untuk *Heading* dan UI agar terasa tegas namun ramah) atau **Inter** (sebagai *body text* yang sangat terbaca di layar ponsel).

### 3.1. Skala Tipografi
| Elemen | Ukuran (Mobile / Desktop) | Ketebalan (*Weight*) | Line Height | Catatan Gaya |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title (H1)** | `2.25rem` / `3.75rem` | `800` (ExtraBold) | `1.1` | Warna putih di atas *overlay* gelap, 1–2 kata kunci berwarna `brand-primary`. |
| **Section Title (H2)** | `1.75rem` / `2.5rem` | `700` (Bold) | `1.2` | Pola khas template: Kombinasi teks gelap + kata kunci berwarna `brand-primary`. |
| **Card Title (H3)** | `1.125rem` / `1.25rem` | `700` (Bold) | `1.3` | Digunakan pada judul kartu layanan & langkah kerja. |
| **Eyebrow / Label** | `0.75rem` / `0.8125rem` | `600` (SemiBold) | `1.4` | `uppercase`, *tracking-widest*, warna `text-secondary` dengan garis pendek kecil di atas judul. |
| **Body Text** | `0.9375rem` / `1rem` | `400` (Regular) | `1.6` | Warna `text-secondary` untuk kenyamanan membaca. |
| **Marquee / Watermark** | `3rem` / `5rem` | `800` (ExtraBold) | `1.0` | Teks besar pudar (*opacity 10-15%*) untuk pembatas antar *section* (misal: `IPHONE • ANDROID • HARDWARE • SOFTWARE`). |

---

## 4. Komponen UI (UI Components)

### 4.1. Tombol (Buttons)
Semua tombol utama mengikuti gaya **Pill Button** (*rounded-full*) dengan ikon panah lingkaran kecil di sisi kanan:
* **Primary Button (WhatsApp / CTA):**
  * Background: `brand-primary` (`#0E9F4D`), teks putih.
  * Padding: `px-6 py-3`, `rounded-full`.
  * Memiliki ikon panah kanan di dalam lingkaran putih kecil (`bg-white text-emerald-600`).
* **Secondary Dark Button (Lihat Detail / Info):**
  * Background: `text-primary` (`#111827`), teks putih.
  * Padding: `px-6 py-2.5`, `rounded-full`.

### 4.2. Kartu Layanan & Alur Kerja (Cards)
* **Style:** Latar belakang putih (`bg-white`), sudut membulat (`rounded-2xl`), bayangan halus (`shadow-sm hover:shadow-md transition-shadow`).
* **Aksen Kartu:** Gambar di bagian atas (`rounded-t-2xl` atau `rounded-xl m-3`), dengan tombol/badge lingkaran hijau kecil (`w-9 h-9 bg-emerald-600 text-white rounded-full`) di sudut kanan bawah foto sebagai penanda nomor langkah atau tombol aksi cepat.

### 4.3. Ikon Daftar Keunggulan (Feature List Icons)
* Ikon garis (*outline*, menggunakan Lucide Icons / Heroicons) diletakkan di dalam lingkaran hijau muda (`w-12 h-12 rounded-full bg-emerald-50 text-emerald-600`).

### 4.4. Form Konsultasi Cepat (Dark Card Section)
* Ditempatkan dalam *section* dengan latar belakang `surface-dark` (`#0F2928`).
* Input field menggunakan latar belakang transparan lembut (`bg-white/10 border border-white/20 text-white placeholder-gray-300 rounded-lg`).

---

## 5. Layout, Grid & Spacing

* **Container Max-Width:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
* **Section Vertical Padding:** `py-16 md:py-24` untuk menjaga napas visual tetap lega.
* **Header / Navbar:**
  * Tinggi: `72px`–`80px`.
  * Transparan di atas *Hero*, berubah menjadi solid gelap/putih dengan *backdrop-blur* saat di-*scroll* (*sticky navbar*).
  * Maksimal 6 tautan menu + 1 tombol CTA kanan atas.

---

## 6. Pemetaan Section (Template $\rightarrow$ Jasa Service HP)

Adaptasi langsung susunan *section* dari template referensi ke kebutuhan **PRD.md**:

1. **Navbar & Hero Section:**
   * *Layout:* Full-bleed dark photo background + teks rata kiri + CTA.
   * *Adaptasi:* Foto teknisi memperbaiki HP + elemen visual 3D tipis (**Three.js**) di sisi kanan/latar belakang.
2. **Keunggulan / Garansi (*Why Choose Us*):**
   * *Layout:* Judul tengah/kiri + 3 poin ikon hijau di kiri + 2 foto kolase bersudut membulat di kanan.
   * *Adaptasi:* Garansi Resmi, Sparepart Original/OEM, Keamanan Data 100%.
3. **Marquee Divider:**
   * *Layout:* Teks berjalan tipis di tengah layar.
   * *Adaptasi:* `GANTI LCD • BATERAI • IC POWER • MATI TOTAL • SOFTWARE`
4. **Layanan (*Services*):**
   * *Layout:* Grid/carousel kartu foto putih dengan badge lingkaran hijau.
   * *Adaptasi:* Daftar kerusakan (LCD, Baterai, Kena Air, IC/Motherboard, Software).
5. **Cara Kerja (*4–5 Easy Steps*):**
   * *Layout:* Kartu langkah berjajar horizontal.
   * *Adaptasi:* `Konsultasi` $\rightarrow$ `Cek Fisik` $\rightarrow$ `Konfirmasi Biaya` $\rightarrow$ `Pengerjaan` $\rightarrow$ `Selesai`.
6. **Estimasi Harga (*Pricing / Highlight Feature*):**
   * *Layout:* Split 2 kolom (foto/visual kiri, daftar poin harga kanan) atau tabel/kartu harga bersih.
7. **Testimoni & Tim Teknisi (*Expert Team & Client Reviews*):**
   * *Layout:* Kartu profil bergradasi hijau halus & blok testimoni pelanggan dengan *rating badge*.
8. **Form Konsultasi / Jadwal Service (Dark Green Section):**
   * *Layout:* Split 2 kolom (`surface-dark` kiri berisi form keluhan singkat yang langsung diteruskan ke WhatsApp + kanan foto teknisi & badge `"Garansi Pengerjaan"`).
9. **Lokasi & Footer:**
   * *Layout:* Footer gelap dengan integrasi alamat, jam operasional, Google Maps embed/link, dan watermark nama *brand* raksasa berwarna hijau pudar di bagian paling bawah.

---

## 7. Panduan Animasi (GSAP & Three.js)

* **Three.js (Hero Accent):** Gunakan model geometris sederhana / partikel sirkuit halus berwarna hijau *emerald* transparan dengan kecepatan gerak lambat agar tetap elegan dan tidak membebani GPU perangkat *mobile*.
* **GSAP ScrollTrigger:**
  * *Fade-up stagger* pada kartu layanan dan kartu langkah kerja (`y: 30, opacity: 0` $\rightarrow$ `y: 0, opacity: 1`).
  * *Smooth marquee* pada teks pembatas merek/layanan.
  * *Counter animation* untuk angka statistik (misal: `10+ Tahun Pengalaman`, `5000+ HP Diperbaiki`).

---

## 8. Konfigurasi Tailwind CSS (Siap Pakai)

Tambahkan konfigurasi ini pada `<script>` Tailwind CDN atau `tailwind.config.js`:

```javascript
tailwind.config = {
  theme: {
    extend: {
      colors: {
        brand: {
          primary: '#0E9F4D',
          hover: '#0A7A3B',
          light: '#E6F7ED',
          dark: '#0F2928',
        },
        surface: {
          subtle: '#F3F6F5',
          footer: '#1F2937',
        }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', 'Inter', 'sans-serif'],
      },
    }
  }
}
```