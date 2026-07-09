# 🌍 Wanderly — Travel Booking Platform

Website travel booking premium yang dibangun murni dengan **HTML5, CSS3, dan Vanilla JavaScript (ES6+)** — tanpa framework apa pun. Terinspirasi oleh pengalaman pengguna Airbnb, Booking.com, Agoda, Traveloka, dan Tiket.com.

> ⚠️ **Catatan jujur:** Ini adalah proyek demo front-end. Semua data (destinasi, hotel, paket, testimoni, booking) bersifat dummy dan tersimpan di **LocalStorage browser**, bukan di server/database sungguhan. Tidak ada proses pembayaran nyata.

---

## ✨ Fitur

- **Navigasi:** Navbar sticky transparan di hero, berubah warna saat discroll, menu mobile (hamburger), dark mode toggle, login dummy.
- **Hero:** Slider gambar otomatis, judul & subjudul, form pencarian booking dengan validasi, animated statistics counter.
- **Search & Discovery:** Autocomplete destinasi, quick search modal (`Ctrl+K` / `Cmd+K`), riwayat pencarian.
- **Filter:** Filter destinasi (harga, negara, rating) dan hotel (harga, bintang, fasilitas: WiFi, kolam renang, sarapan, parkir, pet friendly).
- **Kartu Destinasi & Hotel:** Rating bintang, jumlah ulasan, harga, tombol favorit (tersimpan di LocalStorage), hover animation.
- **Gallery:** Grid masonry + lightbox dengan navigasi keyboard (←/→/Esc).
- **Booking:** Form booking lengkap dengan validasi penuh, notifikasi toast, riwayat booking (cari/edit/hapus) tersimpan di LocalStorage.
- **Testimonial:** Slider otomatis dengan foto, rating, dan komentar.
- **Bonus:** Weather widget (siap disambungkan ke OpenWeather API), currency converter (kurs demo statis), countdown promo, promo banner berjalan, FAQ accordion, newsletter subscription, back-to-top, scroll progress bar, floating chat button, custom cursor (desktop), deteksi offline, skeleton loading, custom scrollbar, keyboard shortcut (`Ctrl+K` cari, `Esc` tutup modal).
- **404 Page** kustom dengan tombol kembali ke beranda.
- **Responsive** penuh: desktop, laptop, tablet, mobile.

---

## 🛠️ Teknologi yang Digunakan

| Kategori | Teknologi |
|---|---|
| Markup | HTML5 semantik |
| Styling | CSS3 (Custom Properties, Flexbox, Grid, Glassmorphism, Gradient) |
| Logika | Vanilla JavaScript ES6+ (ES Modules, Async/Await, Fetch API, IntersectionObserver) |
| Ikon | Font Awesome 6 (via CDN) |
| Font | Poppins (Google Fonts) |
| Penyimpanan | Browser LocalStorage |
| Cuaca | OpenWeather API *(opsional, butuh API key sendiri)* |

Tidak ada React, Vue, Angular, jQuery, Bootstrap, Tailwind, atau bundler apa pun — seluruh kode adalah HTML/CSS/JS murni yang bisa langsung dibuka di browser.

---

## 📁 Struktur Folder

```
travel-booking/
│
├── index.html
├── 404.html
├── netlify.toml
├── README.md
│
├── pages/
│   ├── destinations.html
│   ├── hotels.html
│   ├── packages.html
│   ├── gallery.html
│   ├── booking.html
│   ├── testimonials.html
│   ├── about.html
│   └── contact.html
│
├── css/
│   ├── variables.css      # Design tokens (warna, font, spacing, dark mode)
│   ├── style.css          # Layout inti & komponen utama
│   ├── components.css     # Komponen kecil (modal, badge, gallery, dll)
│   ├── animation.css      # Scroll reveal, hover, keyframes
│   └── responsive.css     # Breakpoint desktop/tablet/mobile
│
├── js/
│   ├── app.js        # Bootstrap utama — inisialisasi semua modul
│   ├── data.js        # Dataset dummy (destinasi, hotel, paket, testimoni)
│   ├── storage.js     # Wrapper LocalStorage (tema, favorit, booking, riwayat cari)
│   ├── search.js      # Form pencarian, autocomplete, quick search (Ctrl+K)
│   ├── filter.js      # Filter & render kartu destinasi/hotel
│   ├── booking.js     # Form booking + riwayat booking (CRUD)
│   ├── gallery.js     # Masonry gallery + lightbox
│   ├── slider.js      # Hero slider & testimonial slider
│   ├── toast.js       # Sistem notifikasi toast
│   ├── counter.js     # Animasi angka statistik
│   ├── weather.js     # Integrasi OpenWeather API (placeholder)
│   └── utils.js        # Fungsi utilitas (format currency, validasi, dll)
│
└── assets/
    ├── images/
    ├── icons/
    └── logo/
```

---

## 🚀 Cara Menjalankan Proyek Secara Lokal

Karena proyek ini menggunakan **ES Modules** (`import`/`export`), Anda perlu menjalankannya lewat local server (tidak bisa dibuka langsung via `file://`).

**Opsi 1 — VS Code Live Server**
1. Buka folder `travel-booking` di VS Code.
2. Install ekstensi **Live Server**.
3. Klik kanan `index.html` → **Open with Live Server**.

**Opsi 2 — Python**
```bash
cd travel-booking
python3 -m http.server 8080
```
Lalu buka `http://localhost:8080` di browser.

**Opsi 3 — Node.js (npx serve)**
```bash
cd travel-booking
npx serve .
```

---

## ☁️ Cara Deploy ke Netlify

**Opsi A — Drag & Drop (paling cepat)**
1. Buka [app.netlify.com/drop](https://app.netlify.com/drop).
2. Seret seluruh folder `travel-booking` ke halaman tersebut.
3. Selesai — Netlify akan memberi Anda URL langsung.

**Opsi B — Netlify CLI**
```bash
npm install -g netlify-cli
cd travel-booking
netlify deploy --prod
```

**Opsi C — Hubungkan ke Git repository**
1. Push folder ini ke GitHub/GitLab/Bitbucket.
2. Di Netlify dashboard: **Add new site → Import an existing project**.
3. Build command: *(kosongkan, tidak perlu build step)*.
4. Publish directory: `.` (root proyek).
5. Deploy.

File `netlify.toml` sudah disediakan untuk konfigurasi publish directory dan security headers dasar.

---

## 🌤️ Mengaktifkan Fitur Cuaca (Opsional)

Fitur cuaca menggunakan [OpenWeather API](https://openweathermap.org/api). Untuk mengaktifkannya:
1. Daftar dan dapatkan API key gratis di OpenWeather.
2. Buka `js/weather.js`.
3. Isi variabel `API_KEY` dengan key Anda.

Tanpa API key, widget cuaca akan menampilkan pesan placeholder alih-alih data live — ini sengaja dibuat demikian agar key pribadi Anda tidak perlu di-hardcode ke kode publik.

---

## 📸 Screenshot

> Tambahkan screenshot tampilan website Anda di sini setelah deploy.

```
assets/images/screenshot-home.png
assets/images/screenshot-hotels.png
assets/images/screenshot-booking.png
```

---

## 📄 License

Proyek ini dibuat untuk tujuan pembelajaran/demo dan bebas digunakan, dimodifikasi, serta didistribusikan ulang di bawah **MIT License**.

```
MIT License — Copyright (c) 2026 Wanderly
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files, to deal in the Software
without restriction, including without limitation the rights to use, copy,
modify, merge, publish, distribute, sublicense, and/or sell copies of the
Software, subject to the inclusion of this copyright notice.
```
