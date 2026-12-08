# AGENTS.md

Instruksi untuk AI agent (Copilot, Claude Code, dll.) yang bekerja di workspace ini. Baca juga `PRD.md` sebelum mengerjakan apa pun.

## 1. Ringkasan proyek
Website portofolio pribadi, bahasa Indonesia, mobile-first. Strukturnya terinspirasi dari sebuah situs referensi yang disimpan di `reference/`, tetapi **identitas, teks, aset, dan kontennya sepenuhnya milik pemilik proyek**.

Pemilik: `Mas Roby Kusno`
Bidang: `Business Automation Specialist`
Target deploy: `[ISI]`

## 2. Struktur folder
```
My Portfolio/
├── AGENTS.md
├── PRD.md
├── reference/                  ← READ-ONLY
│   ├── dekstop version/        (nama folder memang typo, jangan diganti)
│   ├── mobile version/
│   └── screenshots/
├── docs/
│   └── inspection/             ← hasil inspeksi referensi
├── src/                        ← kode proyek kita (dibuat setelah inspeksi)
│   ├── index.html
│   ├── css/
│   │   ├── tokens.css          ← design tokens
│   │   ├── base.css            ← reset, tipografi dasar
│   │   ├── components.css
│   │   └── layout.css
│   ├── js/
│   ├── assets/
│   │   ├── img/
│   │   ├── fonts/
│   │   └── icons/
└── README.md
```

## 3. Aturan wajib

### 3.1 Folder `reference/` itu read-only
- **Jangan** mengedit, memindah, mengganti nama, atau menghapus apa pun di `reference/`.
- **Jangan** menjalankan formatter, linter, atau auto-fix di folder itu.
- Jangan membuka file referensi di browser lalu menyimpannya ulang.

### 3.2 Ekstrak pola, bukan konten
Yang **boleh** dipelajari dan ditiru secara pola: struktur section, grid, spacing, hirarki tipografi, jenis komponen, perilaku interaksi, dan pendekatan responsive.

Yang **tidak boleh** disalin ke proyek ini:
- Teks (judul, tagline, deskripsi, microcopy)
- Foto, logo, ikon khas, ilustrasi, video, screenshot proyek klien
- Nama orang, nama klien, nomor telepon/WhatsApp, email, URL, ID analytics
- Kode JS/CSS yang disalin utuh. Tulis ulang dengan struktur dan penamaan sendiri.
- Warna dan kombinasi font yang identik 1:1 sebagai identitas merek. Buat token baru dengan identitas visual proyek sendiri.

Kalau ragu apakah sesuatu itu "pola" atau "konten", anggap itu konten dan tulis versi sendiri.

### 3.3 Jangan mengarang
- Setiap klaim tentang referensi harus bisa ditunjuk ke file dan baris. Kalau tidak tahu, tulis `TIDAK DITEMUKAN` atau `ASUMSI`.
- Jangan membuat testimoni, angka, nama klien, atau proyek palsu. Untuk konten yang belum ada, pakai placeholder yang jelas, misalnya `[Judul proyek]`, `[Deskripsi 1 kalimat]`, `[Foto 1200×630]`.

### 3.4 Minta konfirmasi sebelum
- Menambah dependency atau library baru
- Mengubah stack atau struktur folder yang sudah disepakati
- Menghapus file yang bukan buatanmu
- Menjalankan perintah yang memakai jaringan

## 4. Stack dan konvensi kode

**Stack default (ubah di sini kalau berbeda):** HTML5 + CSS3 + JavaScript vanilla. Tanpa framework dan tanpa build step, supaya mudah di-deploy dan dipelajari. Library hanya kalau benar-benar perlu.

### HTML
- Semantik: `header`, `nav`, `main`, `section`, `footer`. Satu `h1` per halaman, heading berurutan.
- `lang="id"`. Meta viewport: `width=device-width, initial-scale=1, viewport-fit=cover`.
- Gambar: `alt` bermakna (atau `alt=""` kalau dekoratif), `width` dan `height` eksplisit, `loading="lazy"` kecuali gambar di atas lipatan.
- Sediakan skip link "Langsung ke isi".
- Konten portofolio ditulis langsung di HTML. Jangan menjadikan `src/data/*.json` sebagai sumber konten wajib.
- Pengembangan memakai ekstensi Live Server karena skrip `type="module"` tidak berjalan saat file dibuka langsung melalui `file://`.

### CSS
- **Mobile-first**: gaya dasar untuk HP, lalu `@media (min-width: …)` untuk layar lebih besar.
- Semua warna, spacing, radius, shadow, dan font dari custom property di `tokens.css`. Gunakan token untuk nilai desain; konstanta teknis mengikuti pengecualian di paragraf berikut.
- Konstanta teknis seperti ukuran border 1px atau teknik visually-hidden tidak perlu token; token dipakai untuk nilai desain yang mungkin berubah.
- Penamaan class konsisten (BEM ringan: `.card`, `.card__title`, `.card--featured`).
- Gunakan `rem`, `clamp()`, `dvh`/`svh` bila perlu. Tangani `env(safe-area-inset-*)` untuk elemen fixed.
- Hormati `prefers-reduced-motion` dan `prefers-color-scheme` bila dark mode dipakai.
- Fokus keyboard harus terlihat (`:focus-visible`).

### JavaScript
- Skrip `type="module"` atau IIFE, tanpa variabel global. Satu file per perilaku (`tabs.js`, `quiz.js`, `carousel.js`).
- Progressive enhancement: konten penting tetap terbaca tanpa JS.
- Komentar hanya untuk "kenapa", bukan "apa".

## 5. Alur kerja

| Tahap | Output | Syarat lanjut |
|---|---|---|
| 1. Inspeksi referensi | `docs/inspection/01…08` | Saya menyetujui `08-clone-blueprint.md` |
| 2. Fondasi | `tokens.css`, `base.css`, kerangka `index.html` | Tampil benar di 390px dan 1280px |
| 3. Komponen | `components.css` + komponen berdiri sendiri | Semua state (hover, focus, active) jalan |
| 4. Section | Section dirakit sesuai `PRD.md` | Tiap section lolos checklist di bawah |
| 5. Interaksi | JS tabs, kuis, carousel, dsb. | Bisa dipakai dengan keyboard |
| 6. Konten asli | Teks, foto, proyek milik pemilik | Tidak ada placeholder tersisa |
| 7. QA dan deploy | Lighthouse, cek kontras, tes perangkat | Memenuhi Definition of Done |

Kerjakan **satu tahap atau satu section per giliran**, lalu berhenti dan laporkan. Jangan melompat ke tahap berikutnya tanpa diminta.

## 6. Definition of Done (per section)
- [ ] Tampil benar di 360px, 390px, 768px, 1024px, dan 1440px, tanpa scroll horizontal pada body
- [ ] Hanya memakai token dari `tokens.css`
- [ ] Bisa dioperasikan dengan keyboard, fokus terlihat
- [ ] Kontras teks minimal WCAG AA (4.5:1 untuk teks normal)
- [ ] Target sentuh minimal 44×44px
- [ ] Tidak ada teks, gambar, atau nama dari referensi
- [ ] Tidak ada error di console

## 7. Target kualitas akhir
Lighthouse mobile: Performance ≥ 90, Accessibility ≥ 95, Best Practices ≥ 95, SEO ≥ 95. LCP < 2,5 dtk, CLS < 0,1.

## 8. Gaya komunikasi agent
- Balas dalam bahasa Indonesia, ringkas, langsung ke hasil.
- Setelah selesai, laporkan: file yang dibuat/diubah, apa yang sudah diverifikasi, dan apa yang belum.
- Kalau instruksi kurang jelas, ajukan **satu** pertanyaan paling penting, lalu lanjutkan dengan asumsi yang kamu tulis jelas.
