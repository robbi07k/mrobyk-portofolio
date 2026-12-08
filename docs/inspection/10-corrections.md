# 10 - Koreksi Inspeksi

## 1. Jumlah HTML dan pane home
- Desktop memiliki **1** file HTML: `reference/dekstop version/Muji Rachmat _ Data & Automation untuk Usaha Anda.html`, bukti lewat listing file dan ukuran 133.848 byte pada baris inventaris referensi.
- Mobile memiliki **4** file HTML:
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda.html`
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda2.html`
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda3.html`
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda4.html`
- Semua varian yang diperiksa memiliki `<section class="pane p-home" data-pane="home">`, misalnya desktop baris 31 dan mobile varian 2 baris 31.
- Karena itu ada pane home, tetapi setiap HTML menyimpan beberapa pane sekaligus dan h1 berulang. Bukti: desktop/mobile baris 31-94.

## 2. Ukuran CSS
Setiap copy CSS mempunyai ukuran identik lintas folder:
- `app.css`: 37.813 byte, 452 baris.
- `site.css`: 35.062 byte, 524 baris.
- Bukti desktop: `reference/dekstop version/Muji Rachmat _ Data & Automation untuk Usaha Anda_files/app.css:1` dan `site.css:1`.
- Semua copy mobile pada folder `_files/` mempunyai ukuran yang sama seperti daftar file aktual.
- Jadi ukuran agregat sebelumnya benar sebagai kumpulan, tetapi per-file adalah 37.813 dan 35.062 byte.

## 3. JSON-LD
Pencarian `application/ld+json` di seluruh HTML desktop dan mobile menghasilkan **TIDAK DITEMUKAN**.

## 4. Folder screenshots
**TIDAK DITEMUKAN**: `reference/screenshots/` tidak ada pada workspace saat pemeriksaan.

## 5. Kemiripan dengan referensi
`docs/inspection/_reference-tokens-DO-NOT-USE.css:2-18` meniru pola referensi secara visual dan secara eksplisit memakai palet serta keluarga font referensi:
- `--color-accent: #2563eb` - biru referensi.
- `--color-accent-hover: #1d4ed8` - biru gelap referensi.
- `--color-accent-soft: rgba(37, 99, 235, 0.10)` - aksen biru referensi.
- `--font-sans: Inter`.
- `--font-display: "Bricolage Grotesque"`.
- `--font-serif: "Instrument Serif"`.
- background `#f4f6f9`, border `#e3e8ee`, teks `#101820` juga berasal dari referensi.

Token yang wajib diganti di `src/`:
- semua warna referensi, khususnya background, surface, border, teks, teks redup, aksen, aksen hover, aksen soft, success, live.
- family font sans/display/serif; tidak boleh memakai Inter, Bricolage Grotesque, atau Instrument Serif sebagai identitas baru.
- shadow dan easing dapat dipakai sebagai pola perilaku, tetapi fondasi `src/` tetap ditulis sendiri.
