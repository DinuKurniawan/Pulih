# Perbaikan Design System: Navbar Dynamic Island & Carousel Marquee Testimoni (`PERBAIKAN-DESIGN-SYSTEM.md`)

**Dokumen Terkait:** `DESIGN-SYSTEM.md`, `PRD.md`

**Fokus Perbaikan:**
1. Transformasi *Sticky Header/Navbar* menjadi bentuk **Dynamic Island** (kapsul mengambang) saat halaman digulir ke bawah.
2. Implementasi **Carousel Marquee (Infinite Auto-Scroll)** pada bagian kartu testimoni pelanggan agar lebih dinamis dan hemat ruang vertikal.

---

## Bagian 1: Navbar Dynamic Island

### 1.1. Konsep & Perilaku Visual

Ketika pengguna berada di posisi paling atas halaman (*Hero section*), navbar tampil melebar penuh (*full-width*) dan transparan. Begitu halaman digulir melewati batas ambang (*scroll threshold*), navbar secara halus menyusut dan berubah menjadi **kapsul mengambang di tengah atas layar** menyerupai *Dynamic Island*.

| Properti | State Awal (Top / `scrollY < 80px`) | State Scrolled (**Dynamic Island** / `scrollY >= 80px`) | 
| ----- | ----- | ----- | 
| **Lebar (`max-width`)** | `100%` (`max-w-7xl` di dalam) | Menyusut padat (`max-w-fit` atau `~680px–780px` di desktop) | 
| **Posisi Atas (`top`)** | `0px` | `16px` (`top-4`) mengambang dari tepi atas | 
| **Sudut (`border-radius`)** | `0px` | `9999px` (`rounded-full` / kapsul penuh) | 
| **Latar Belakang** | Transparan (`bg-transparent`) | Gelap semi-transparan dengan efek kaca (`bg-[#0F2928]/85 backdrop-blur-xl`) | 
| **Border & Shadow** | Tanpa border & shadow | `border border-white/15 shadow-2xl shadow-black/25` | 
| **Tinggi (`height`)** | `80px` | `56px` (lebih ringkas & fokus) | 
| **Padding Horizontal** | `px-6 lg:px-8` | `pl-5 pr-2 py-2` (tombol CTA menempel rapi di tepi kanan kapsul) | 

### 1.2. Anatomi & Penyesuaian Elemen di Dalam Island

1. **Logo / Brand Mark:** Ukuran ikon logo sedikit mengecil agar proporsional dengan tinggi kapsul `56px`.
2. **Menu Navigasi (Desktop):** Ukuran teks `text-sm font-medium text-white/85 hover:text-white`, jarak antar item `gap-5`, item aktif ditandai *highlight* hijau lembut atau titik `brand-primary` (`#0E9F4D`).
3. **Tombol Aksi Utama (CTA WhatsApp):** Tetap *pill button* berwarna `brand-primary` (`#0E9F4D`) dengan teks ringkas (`"Konsultasi"` / `"Chat WA"`).
4. **Versi Mobile (`< 768px`):** Memanjang proporsional (`w-[calc(100%-2rem)] max-w-sm`), menampilkan Logo (kiri) + Tombol WA mini & Menu Hamburger (kanan).

### 1.3. Spesifikasi Animasi & Transisi

```css
.navbar-island {
  transition:
    top 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    width 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    max-width 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    padding 0.4s cubic-bezier(0.22, 1, 0.36, 1),
    border-radius 0.45s cubic-bezier(0.22, 1, 0.36, 1),
    background-color 0.35s ease,
    box-shadow 0.35s ease;
}
```

### 1.4. Contoh Implementasi (HTML + Tailwind CSS + Vanilla JS)

```html
<header id="navbar-wrapper" class="fixed inset-x-0 top-0 z-50 flex justify-center pointer-events-none transition-all duration-500">
  <nav id="navbar" class="navbar-island pointer-events-auto w-full max-w-7xl px-6 lg:px-8 h-20 flex items-center justify-between text-white">
    <a href="#" class="flex items-center gap-2 font-bold text-lg shrink-0">
      <span class="w-8 h-8 rounded-full bg-brand-primary flex items-center justify-center text-white text-sm">HP</span>
      <span class="brand-text">FixPro</span>
    </a>

    <ul class="hidden md:flex items-center gap-6 text-sm font-medium text-white/85">
      <li><a href="#layanan" class="hover:text-brand-primary transition-colors">Layanan</a></li>
      <li><a href="#harga" class="hover:text-brand-primary transition-colors">Harga</a></li>
      <li><a href="#garansi" class="hover:text-brand-primary transition-colors">Garansi</a></li>
      <li><a href="#cara-kerja" class="hover:text-brand-primary transition-colors">Cara Kerja</a></li>
      <li><a href="#testimoni" class="hover:text-brand-primary transition-colors">Testimoni</a></li>
      <li><a href="#kontak" class="hover:text-brand-primary transition-colors">Lokasi</a></li>
    </ul>

    <a href="https://wa.me/6281234567890" target="_blank" class="bg-brand-primary hover:bg-brand-hover text-white text-sm font-semibold px-5 py-2.5 rounded-full flex items-center gap-2 shrink-0 transition-colors">
      <span>Chat WA</span>
    </a>
  </nav>
</header>
```

```javascript
const navbarWrapper = document.getElementById('navbar-wrapper');
const navbar = document.getElementById('navbar');

window.addEventListener('scroll', () => {
  const isScrolled = window.scrollY > 80;

  if (isScrolled) {
    navbarWrapper.classList.add('top-4', 'px-4');
    navbarWrapper.classList.remove('top-0');

    navbar.classList.add(
      'max-w-fit', 'md:gap-8', 'h-14', 'rounded-full',
      'bg-[#0F2928]/85', 'backdrop-blur-xl',
      'border', 'border-white/15', 'shadow-2xl', 'shadow-black/25',
      'pl-4', 'pr-2'
    );
    navbar.classList.remove('w-full', 'max-w-7xl', 'h-20', 'px-6', 'lg:px-8');
  } else {
    navbarWrapper.classList.remove('top-4', 'px-4');
    navbarWrapper.classList.add('top-0');

    navbar.classList.remove(
      'max-w-fit', 'md:gap-8', 'h-14', 'rounded-full',
      'bg-[#0F2928]/85', 'backdrop-blur-xl',
      'border', 'border-white/15', 'shadow-2xl', 'shadow-black/25',
      'pl-4', 'pr-2'
    );
    navbar.classList.add('w-full', 'max-w-7xl', 'h-20', 'px-6', 'lg:px-8');
  }
});
```

---

## Bagian 2: Carousel Marquee pada Kartu Testimoni

### 2.1. Konsep & Perilaku Visual

Bagian testimoni pelanggan tidak lagi menggunakan *grid* statis, melainkan **Infinite Horizontal Marquee Carousel** yang bergerak mulus tanpa putus. Desain ini menampilkan lebih banyak ulasan pelanggan tanpa memakan ruang vertikal berlebihan sekaligus memberikan kesan modern.

* **Arah Gerak:** Kanan ke kiri secara konstan dengan kecepatan lambat agar mudah dibaca (opsional: 2 baris dengan arah berlawanan untuk variasi desktop).
* **Interaksi Pengguna (*Pause on Hover*):** Saat kursor diarahkan ke salah satu kartu (atau disentuh di layar *mobile*), pergerakan *marquee* berhenti sejenak agar pengguna dapat membaca ulasan lengkap dengan nyaman.
* **Edge Fade Effect:** Sisi kiri dan kanan *container* diberi efek gradasi memudar (*mask gradient*) agar kartu terlihat muncul dan menghilang secara halus.

### 2.2. Anatomi Kartu Testimoni

| Elemen | Spesifikasi Gaya |
| ----- | ----- |
| **Ukuran Kartu** | Lebar tetap `w-[300px] sm:w-[340px]`, `shrink-0` |
| **Container** | `bg-white border border-gray-100 rounded-2xl p-6 shadow-sm` |
| **Rating Bintang** | 5 ikon bintang warna hijau/emas (`text-amber-400` atau `text-brand-primary`) |
| **Teks Ulasan** | `text-sm text-gray-600 leading-relaxed line-clamp-4` |
| **Header / Footer Profil** | Avatar bulat `w-10 h-10 rounded-full object-cover`, Nama pelanggan (`font-bold text-gray-900`), serta jenis perbaikan / merek HP (`text-xs text-brand-primary`, contoh: *Ganti LCD iPhone 13*). |

### 2.3. Spesifikasi Animasi CSS (Infinite Loop)

Kunci agar animasi *marquee* tidak pernah melompat atau kosong adalah **menduplikasi daftar kartu di dalam 1 track** dan menggeser track sejauh `-50%` secara linear:

```css
@keyframes marquee-scroll {
  0% {
    transform: translateX(0%);
  }
  100% {
    transform: translateX(-50%);
  }
}

.marquee-track {
  display: flex;
  width: max-content;
  animation: marquee-scroll 35s linear infinite;
}

.marquee-wrapper:hover .marquee-track {
  animation-play-state: paused;
}

/* Efek memudar di tepi kiri & kanan */
.marquee-mask {
  mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
  -webkit-mask-image: linear-gradient(
    to right,
    transparent,
    black 8%,
    black 92%,
    transparent
  );
}
```

### 2.4. Contoh Implementasi (HTML + Tailwind CSS)

```html
<section id="testimoni" class="py-16 md:py-24 bg-surface-subtle overflow-hidden">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center mb-12">
    <p class="text-xs font-semibold uppercase tracking-widest text-gray-500 mb-2">Testimoni Pelanggan</p>
    <h2 class="text-2xl md:text-4xl font-bold text-gray-900">
      Dipercaya Ribuan <span class="text-brand-primary">Pelanggan Puas</span>
    </h2>
  </div>

  <!-- Marquee Wrapper -->
  <div class="marquee-wrapper marquee-mask relative w-full overflow-hidden py-4">
    <div class="marquee-track gap-6 pr-6">
      <!-- Set Kartu 1 (Original) -->
      <article class="w-[300px] sm:w-[340px] shrink-0 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex gap-1 text-amber-400 mb-3 text-sm">★★★★★</div>
          <p class="text-sm text-gray-600 leading-relaxed mb-5">
            "Layar iPhone saya pecah parah, untung langsung ketemu FixPro. Pengerjaan cepat, bisa ditunggu, dan kualitas LCD-nya jernih banget seperti asli!"
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
          <img src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80" alt="Budi Santoso" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h4 class="text-sm font-bold text-gray-900">Budi Santoso</h4>
            <p class="text-xs text-brand-primary font-medium">Ganti LCD • iPhone 13</p>
          </div>
        </div>
      </article>

      <article class="w-[300px] sm:w-[340px] shrink-0 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex gap-1 text-amber-400 mb-3 text-sm">★★★★★</div>
          <p class="text-sm text-gray-600 leading-relaxed mb-5">
            "Pelayanan transparan banget. Sebelum dikerjain dikasih tahu estimasi harganya dulu. Baterai Samsung saya sekarang awet seharian lagi."
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
          <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=200&q=80" alt="Siti Rahma" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h4 class="text-sm font-bold text-gray-900">Siti Rahma</h4>
            <p class="text-xs text-brand-primary font-medium">Ganti Baterai • Samsung S22</p>
          </div>
        </div>
      </article>

      <article class="w-[300px] sm:w-[340px] shrink-0 bg-white border border-gray-100 rounded-2xl p-6 shadow-sm flex flex-col justify-between">
        <div>
          <div class="flex gap-1 text-amber-400 mb-3 text-sm">★★★★★</div>
          <p class="text-sm text-gray-600 leading-relaxed mb-5">
            "HP Xiaomi mati total kena air, sempat panik data kerjaan hilang. Alhamdulillah di sini bisa diselamatkan semua dan dapat garansi!"
          </p>
        </div>
        <div class="flex items-center gap-3 pt-4 border-t border-gray-100">
          <img src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?auto=format&fit=crop&w=200&q=80" alt="Andi Wijaya" class="w-10 h-10 rounded-full object-cover" />
          <div>
            <h4 class="text-sm font-bold text-gray-900">Andi Wijaya</h4>
            <p class="text-xs text-brand-primary font-medium">IC & Kena Air • Xiaomi 12</p>
          </div>
        </div>
      </article>

      <!-- Set Kartu 2 (Duplikat untuk Seamless Infinite Loop) -->
      <!-- Duplikasikan kartu yang sama persis dengan Set 1 di sini agar perulangan mulus -->
    </div>
  </div>
</section>
```

---

## Bagian 3: Checklist Uji Kualitas (QA)

* \[ \] Transisi navbar dari *full-width* ke *Dynamic Island* tidak menyebabkan *layout shift* (karena menggunakan `position: fixed`).
* \[ \] Kontras teks menu di atas *backdrop-blur* tetap terbaca jelas saat melewati *section* terang maupun gelap.
* \[ \] Pada layar *mobile*, kapsul navbar tidak memotong tombol WhatsApp atau meluber melebihi lebar layar.
* \[ \] *Marquee* testimoni berputar mulus tanpa jeda/putus saat kembali ke kartu pertama.
* \[ \] Animasi *marquee* langsung berhenti (*pause*) ketika pengguna mengarahkan kursor ke kartu testimoni.