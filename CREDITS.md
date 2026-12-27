# Kredit & Lisensi Aset

Daftar aset pihak ketiga yang dipakai di landing page **Pulih — Klinik Smartphone**.

## Foto (Pexels)

Semua foto di `assets/img/` diunduh dari [Pexels](https://www.pexels.com) lalu dipotong (crop) dan dikonversi ke WebP. Penggunaan diatur [Pexels License](https://www.pexels.com/license/) — gratis untuk komersial, atribusi tidak diwajibkan, namun tetap dicantumkan di sini sebagai bentuk apresiasi.

| File lokal | ID foto Pexels | Fotografer | Tautan |
| --- | --- | --- | --- |
| `assets/img/hero-bg.webp` | 13625784 | Pictjoe | <https://www.pexels.com/photo/13625784/> |
| `assets/img/why-collage-1.webp` | 6755137 | Tima Miroshnichenko | <https://www.pexels.com/photo/6755137/> |
| `assets/img/why-collage-2.webp` | 10568286 | m1racle94 | <https://www.pexels.com/photo/10568286/> |
| `assets/img/service-lcd.webp` | 31884550 | Fotografia Lui Vlad | <https://www.pexels.com/photo/31884550/> |
| `assets/img/service-battery.webp` | 31862950 | Fotografia Lui Vlad | <https://www.pexels.com/photo/31862950/> |
| `assets/img/service-water.webp` | 6755053 | Tima Miroshnichenko | <https://www.pexels.com/photo/6755053/> |
| `assets/img/service-ic.webp` | 6755092 | Tima Miroshnichenko | <https://www.pexels.com/photo/6755092/> |
| `assets/img/service-software.webp` | 32942100 | Harry Tucker | <https://www.pexels.com/photo/32942100/> |
| `assets/img/service-dead.webp` | 7639432 | IT services EU | <https://www.pexels.com/photo/7639432/> |
| `assets/img/consult-photo.webp` | 37688152 | ByBulatt | <https://www.pexels.com/photo/37688152/> |

> Catatan: foto adalah stok ilustratif, bukan dokumentasi toko atau pelanggan asli. Ganti dengan foto asli usaha bila tersedia (pertahankan rasio dan kompresi WebP agar halaman tetap ringan).

## Font

Disalin ke `assets/fonts/` oleh `npm run build:assets` dari paket npm `@fontsource-variable`.

| Font | Pembuat | Lisensi | Sumber |
| --- | --- | --- | --- |
| Plus Jakarta Sans (variable) | Tokotype | SIL Open Font License 1.1 | <https://fontsource.org/fonts/plus-jakarta-sans> |
| Inter (variable) | Rasmus Andersson | SIL Open Font License 1.1 | <https://fontsource.org/fonts/inter> |

## Pustaka JavaScript & CSS

| Pustaka | Versi | Lisensi | Sumber |
| --- | --- | --- | --- |
| GSAP + ScrollTrigger | 3.15.1 | GreenSock Standard License (gratis untuk situs komersial) | <https://gsap.com/> |
| Three.js | 0.188.0 | MIT | <https://threejs.org/> |
| Tailwind CSS + `@tailwindcss/cli` | 4.3.5 | MIT | <https://tailwindcss.com/> |
| esbuild | 0.28.2 | MIT | <https://esbuild.github.io/> |

GSAP dan ScrollTrigger disalin ke `assets/vendor/` oleh `npm run build:assets`; Three.js dibundel ke `assets/js/hero-three.bundle.js` oleh `npm run build:js`.

## Ikon & Grafis

- Sprite ikon SVG inline di `index.html` (simbol `#i-*`), kartu tim monogram, ilustrasi fallback hero (SVG + CSS), dan `assets/favicon.svg` dibuat khusus untuk proyek ini.
- Ikon WhatsApp memakai bentuk glif merek WhatsApp yang lazim dipakai untuk tautan chat resmi.
