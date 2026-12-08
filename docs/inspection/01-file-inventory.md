# 01 - Inventaris File

## Cakupan
Inspeksi hanya pada `reference/dekstop version/`, `reference/mobile version/`, dan `reference/screenshots/`. Folder screenshots tidak ada pada workspace saat inspeksi.

Bukti ukuran agregat:
- 4 file `.html`
- 10 file `.css`
- 10 file `.download` (dua JS per masing-masing bundle HTML)
- 185 file `.webp`
- 5 file tanpa ekstensi

## Pohon ringkas desktop
- `reference/dekstop version/Muji Rachmat _ Data & Automation untuk Usaha Anda.html` (133.848 byte, 399 baris)
- `_files/`
  - `site.css`, `app.css`
  - `site.js.download`, `app.js.download`
  - satu modul Cloudflare berbentuk file tanpa ekstensi
  - aset WebP profil, klien, demo, dan posting video

## Pohon ringkas mobile
- Empat HTML tersimpan, masing-masing 399 baris:
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda2.html`
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda3.html`
  - `Muji Rachmat _ Data & Automation untuk Usaha Anda4.html`
- Tiap HTML mempunyai folder `_files/` sendiri berisi CSS, JS, dan aset WebP.
- Bukti file aktif: `reference/mobile version/Muji Rachmat _ Data & Automation untuk Usaha Anda2.html:3` memakai `data-tab="demo"`; file 3 memakai `data-tab="cek"` pada baris 3; file 4 memakai `data-tab="klien"` pada baris 3.

## Distribusi aset
Contoh ukuran:
- `site.css`: 364.375 byte agregat desktop/mobile
- `app.css`: 364.375 byte agregat desktop/mobile
- `site.js.download` / `app.js.download`: 120.145 byte agregat
- Aset WebP desktop: 185 file, total sekitar 3,4 MB.

Dimensi terverifikasi dengan ffprobe:
- profil 480x480 atau 560px wide pada WebP 560
- poster demo 360x640
- aset klien/proyek umumnya 560x315 sampai 560x402
- bukti: nama file dan dimensi pada referensi `_files/`.

## CSS, JS, dan framework
- HTML memuat `site.css` lalu `app.css`: bukti desktop `:16-18`, mobile `:16-18`.
- HTML memuat `site.js.download` dan `app.js.download` dengan `defer`: bukti `:394-395`.
- Ada modul pihak ketiga/Cloudflare tanpa framework aplikasi, bukti `:396`.
- Tidak ada bukti React, Vue, Alpine, Tailwind, Bootstrap, atau GSAP. JS yang ditemukan adalah JavaScript vanilla IIFE/DOM API:
  - `app.js.download:1-6`
  - `site.js.download:1-5`
- `app.css` di-bundle dalam dua lapisan: aturan umum mobile di `@media (max-width: 899.98px)`, bukti `app.css:6`.
- `site.css` juga berisi banyak aturan bundel desktop-first dan mobile tambahan.
- Tidak ada tag `<style>` inline pada HTML; CSS seluruhnya berasal dari dua stylesheet eksternal. Bukti akhir HTML dan link baris 16-18.

## HTML desktop vs mobile
`desktop` dan `mobile` tidak disimpan sebagai satu snapshot HTML; desktop menyimpan halaman klien pada `data-tab="klien"` sedangkan mobile memiliki empat HTML untuk empat state tab. Struktur DOM inti tetap sama: `header`, `main`, section, dialog, footer, dan script. Bukti desktop `:23-146` dan mobile `:23-146`.
Perbedaan yang pasti:
1. Desktop memuat CSS/JS desktop dan view desktop; mobile memakai media query yang menyembunyikan view desktop pada `:6`.
2. `.app` hanya tampil pada lebar <=899.98px; view desktop `.top/.hero/#main/footer` disembunyikan pada mobile, bukti `app.css:6-7`.
3. Empat HTML mobile memiliki `data-tab` berbeda: `demo`, `cek`, `klien`, dan satu beranda/varian lain yang perlu diverifikasi pada file masing-masing.
4. Nama folder aset `_files/` berbeda per HTML agar browser dapat menyimpan salinan lokal.

Perbedaan konten antar mobile HTML 2/3/4:
- HTML 2 set `data-tab="demo"`.
- HTML 3 set `data-tab="cek"`.
- HTML 4 set `data-tab="klien"`.
- Bukti: `html:3` pada masing-masing file.

## Font, video, dan akses
- Google Fonts diload dengan preconnect/preload; keluarga Bricolage Grotesque, Instrument Serif, dan Inter disebut pada HTML `:12-15`.
- Gambar profil dan poster menggunakan WebP lokal.
- Video `<source>` disimpan sebagai data-src dan dimuat lazily oleh JS; bukti HTML `:?` tidak disalin ke markdown dan bukti JS `app.js.download:232`.
