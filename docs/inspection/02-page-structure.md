# 02 - Struktur Halaman dan Anatomi Section

## Desktop
Bukti utama: `reference/dekstop version/Muji Rachmat _ Data & Automation untuk Usaha Anda.html:134-386`.

### Hirarki landmark
- `<body>`
  - `<a class="skip">` - skip link
  - `<header class="top">`
  - `<dialog class="menu">` - menu
  - `<main id="main">`
    - `<section class="hero hero-home">`
    - `<section class="block finder" id="usaha">`
    - `<section class="block band" id="client">`
    - `<section class="block catalog" id="demo">`
    - `<section class="block band">`
    - `<section class="close">`
  - `<div class="bar">` - fixed CTA mobile
  - `<footer>`

Landmark desktop dan bar:
- header: `:134`
- dialog menu: `:146`
- main: `:164`
- footer: `:386`

### Urutan section desktop
1. Hero - orientasi dan pemilih konteks.
2. Finder usaha - tab vertikal di desktop dan preview kartu.
3. Klien/proyek - kartu horizontal.
4. Katalog demo - daftar kelompok aplikasi.
5. Cara kerja - langkah proses.
6. CTA penutup.
7. Footer.

Bukti: `:165-375`.

### Layout utama
- Hero: grid dua kolom pada >=900px, `1.05fr .95fr`: `site.css:167-190`.
- Finder: grid 224px + konten + preview pada >=1180px: `site.css:445`.
- Klien desktop: swipe menjadi grid 3 kolom pada >=900px: `site.css:167-196`.
- Demo desktop: katalog 3 kolom dengan CSS columns: `site.css:445`.
- Cara kerja: grid 3 kolom pada >=900px: `site.css:252-257`.
- Container: `max-width:1120px`, padding horizontal 18px dasar dan 32px desktop: `site.css:17-31`.

## Mobile
Bukti: `reference/mobile version/Muji Rachmat _ Data & Automation untuk Usaha Anda2.html:23-114`.

### Hirarki landmark
- `<header class="a-bar">`
- Empat `<section class="pane">`: home, demo, cek, klien
- `<nav class="a-nav">` fixed
- `<dialog class="a-sheet">`
- Desktop view tetap ada di DOM tetapi disembunyikan oleh media query.

Bukti: `app.css:6-7` menyembunyikan `.top`, `.main`, `.bar`, dan `footer`.

### Urutan pane home
1. Header sticky
2. H1
3. Pemilih konteks usaha
4. Kartu feature demo
5. Cara kerja
6. Klien/proyek ringkas
7. CTA akhir

Bukti: `Muji Rachmat _ Data & Automation untuk Usaha Anda2.html:31-59`.

Pane demo:
- H1, navigasi lompat, kelompok daftar demo.
Bukti `:61-71`.

Pane cek:
- satu kuis multi-langkah.
Bukti `:72-92`.

Pane klien:
- ringkasan proyek dan testimonial.
Bukti `:93-105`.

Navigasi bawah: Beranda, Demo, Klien, Chat.
Bukti `:106-112`.

## Komponen yang berulang
- Header/brand
- Card demo
- Card proyek
- Kartu langkah
- Button/icon tile
- Bottom nav
- Sheet modal
- CTA WhatsApp

## Mobile/desktop visibility
- `.app` hanya tampil <=899.98px: `app.css:6`.
- View desktop disembunyikan pada <=899.98px: `app.css:7`.
- Fixed WhatsApp bar desktop disembunyikan >=900px: `site.css:167-185`.
- Bottom nav mobile tetap fixed; view desktop tidak memiliki bottom nav.
- Preview phone finder hanya tampil >=1180px: `site.css:445`.

## Heading
- Desktop: satu h1 pada hero `:172`; h2 pada finder `:205`, client `:315`, demo `:349`, cara kerja `:363`, close `:375`.
- Mobile: setiap pane memiliki h1. Karena hanya satu pane ditampilkan pada satu waktu, hasil visual tetap satu h1 aktif. Bukti `:31-94`.
- h2 pada section mobile: nama elemen section dan card. Bukti `:34-50`.
- Tidak ditemukan h3-h6 pada HTML yang terbaca.

## Aksesibilitas struktur
- Skip link ditemukan: desktop `:132`.
- Focus visible pada site dan app: `site.css:80`, `app.css:19`.
- `lang="id"`: HTML `:3`.
- Landmark footer/header/main ditemukan.
- TIDAK DITEMUKAN heading h3-h6.
