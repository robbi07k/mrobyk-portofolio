# 06 - Interaksi dan JavaScript

## Tab/pane mobile
- Pemicu: link dengan `data-tab`.
- State: `html[data-tab="<tab>"]`.
- Perubahan DOM: semua `.pane` selain tab aktif disembunyikan oleh CSS.
- Browser history: `pushState` untuk tab yang berubah.
- Bukti: `app.js.download:13-31`, `app.css:80-83`.

## Tab/pane desktop
- Desktop tidak memakai tab mobile; website memakai section + finder.
- Pemilih desktop memakai tab role:
  - pemicu klik
  - `aria-selected`
  - `tabIndex`
  - panel `hidden`
- Keyboard: ArrowLeft/Right, ArrowUp/Down, Home, End.
- Bukti `site.js.download:169-180`.

## Pemilih jenis usaha
### Mobile
- Pemicu: button `.a-ico[data-case]`.
- Mengambil `<template data-case>` dan memasukkannya ke sheet.
- State: `<dialog>` open; history push state.
- Bukti `app.js.download:76-94`.

### Desktop
- Pemicu: tab `.fd-biz button`.
- `select(biz)` mengubah `aria-selected`, `tabIndex`, dan panel hidden.
- Kartu pertama menjadi preview, dan preview mengikuti hover/focus kartu.
- Bukti `site.js.download:169-195`.

## Diagram state sederhana

Pemilih usaha:
`home -> pilih jenis -> sheet/panel terbuka -> pilih demo -> tutup sheet/kembali`

Desktop finder:
`biz-default -> klik bisnis -> panel ditampilkan -> hover/focus kartu -> preview diperbarui`

Quiz:
`step1 bisnis -> step2 tim -> step3 pencatatan -> step4 pain -> step5 rekomendasi -> WhatsApp/redo`

## Quiz
- State disimpan di variabel `ans`, `lab`, `pains`.
- Kartu pain mendukung multi-select melalui `aria-pressed`.
- Step 5 memilih 4 demo dari hasil bisnis dan pain.
- Pesan WhatsApp dibentuk dari jawaban dan dikodekan.
- State kembali reset pada redo.
- Bukti `app.js.download:103-150`.

## Scroll-spy Demo
- Pemicu scroll.
- Menghitung top section dan sticky jump bar.
- Menambahkan `.on` pada link kategori yang terlihat.
- Di paling bawah, kategori terakhir dipaksa aktif.
- Bukti `app.js.download:33-73`.

## Smooth scroll
- Digunakan untuk lompat antar group demo dan desktop finder.
- Direduksi menjadi `auto` jika prefers-reduced-motion aktif.
- Bukti `app.js.download:50-67`, `site.js.download:188-192`.

## Sheet project
- Pemicu click pada `[data-case]`.
- Template dipindahkan ke `.sh-body`.
- `showModal()` membuka dialog.
- History pushstate menjaga tombol back menutup sheet.
- Escape dan backdrop menutup.
- Bukti `app.js.download:76-94`.

## Carousel dan scroll horizontal
- `.clips` dan `.swipe` memakai scroll-snap.
- Scroll event menghitung kartu/dots aktif.
- Desktop `.clips` memiliki panah kiri/kanan dan menambah posisinya via JS.
- Bukti `site.js.download:77-120`.

## Slideshow wide
- Kartu `<figure>` berganti dengan interval 4500ms.
- State: class `.on` pada satu figure dan dot/tag.
- Tidak berjalan saat reduced motion.
- Bukti `site.js.download:109-123`, `app.js.download:238-248`.

## Video dan lazy-load
- `<source data-src>` disalin ke `src` hanya saat mendekat terlihat.
- IntersectionObserver memutar video saat intersecting, mem-pause saat keluar.
- Threshold: 0.4 app, 0.35 desktop phone, 0.6 untuk demo clips.
- Tidak berjalan untuk data saver atau prefers-reduced-motion.
- Bukti `app.js.download:226-236`, `site.js.download:49-75`.

## Animasi dan transisi
- Entrances `.pane > *`: `a-up` 0.6s ease.
- Icon pop: `a-pop` 0.5s ease.
- Sheet: 0.44s drawer masuk, 0.21s keluar.
- Scroll horizontal: scroll-snap, dots width.
- Reduced motion: kelas/selector menghentikan animation atau transition.
- Bukti `app.css:83-106`, `app.css:218-220`, `app.css:391-449`.

## Jaringan
- Ada WhatsApp link dengan pesan awal.
- Ada HEAD request ke `/demo/[slug]/data.php` untuk cache warm-up.
- Ada link eksternal Looker Studio/Google dan Cloudflare beacon.
- Tidak ada `fetch()` untuk konten utama yang dibaca sebagai JSON dalam HTML.
- Bukti `site.js.download:132`, `app.js.download:123`.
