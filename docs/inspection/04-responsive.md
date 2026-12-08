# 04 - Responsive dan Breakpoint

## Pendekatan
Referensi menggunakan kombinasi desktop-first untuk `site.css` dan mobile-first untuk penambahan `.app`, tetapi perilaku utama adaptif adalah desktop diperluas dari mobile.
- CSS app dibatasi <=899.98px: `app.css:6`.
- CSS desktop dimulai >=900px: `site.css:167`.
- Phone app memiliki mobile-first base: `app.css:9-17`.

## Media query
| Query | Lokasi bukti | Perubahan utama |
|---|---|---|
| `max-width: 899.98px` | `app.css:6` | Menampilkan `.app`, menyembunyikan view desktop |
| `max-width: 359.98px` | `app.css:402` | Mengecilkan phone/tiles |
| `prefers-reduced-motion: reduce` | `app.css:391`, `site.css:161,248,357,480` | Animasi dinonaktifkan |
| `hover:hover` dan `pointer:fine` | `site.css:321,382,471` | Hover digunakan hanya untuk pointer presisi |
| `min-width:900px` | `site.css:167,252,295,363,465,490` | Layout desktop, grid, header, tabel |
| `min-width:1180px` | `site.css:445` | Preview phone di finder desktop |
| `min-width:900px and max-height:820px` | `site.css:493,514` | Kompaksikan finder dan katalog |

## Per breakpoint
### <360px
- Tile dan phone diperkecil.
- Bukti `app.css:402-412`.

### 360-899px
- Tampil `.app` tunggal, max-width 560px.
- Header sticky 66px.
- Grid shortcut 4 kolom.
- Bottom nav fixed.
- Padding bawah 104px + safe area.
- Bukti `app.css:9-17`, `app.css:132-138`, `app.css:308-314`.

### 900-1179px
- `.app` hilang dan view desktop tampil.
- Hero dua kolom.
- Hero phone dan labels.
- Demo/client menjadi grid.
- Bukti `site.css:167-196`, `:252-257`.

### >=1180px
- Finder punya preview phone ketiga kolom.
- Bukti `site.css:445`.

## Navigasi
Mobile:
- App bar sticky dengan brand kiri dan tombol WhatsApp kanan.
- Bottom nav fixed, width `min(calc(100%-28px),420px)`, bottom 12px + safe area.
- Bukti `app.css:132-138`, `:308-314`.

Desktop:
- Header relatif, height 76px, menu button dan WhatsApp.
- Bukti `site.css:31-44`, `:167-190`.

## Safe area
- Fixed bottom bar: `calc(14px + env(safe-area-inset-bottom))`.
- App padding: `calc(104px + env(safe-area-inset-bottom))`.
- Mobile menu sheet dan bottom action menghormati safe area.
- Bukti `site.css:100,152`, `app.css:17,221,309`.

## Unit dan container
- Unit utama: px, rem, %, dvh/svh, vw, em.
- Container desktop 1120px dan padding 18px/32px.
- Mobile app max-width 560px.
- Bukti `site.css:17-31`, `app.css:9-17`.

## Responsive assets
- Tidak ditemukan `srcset` atau `<picture>` pada HTML.
- Gambar memakai `<img>` dengan width/height pada beberapa elemen dan `loading="lazy"` untuk kartu.
- Video memakai `<source data-src>` dan lazy loading melalui JS.
- Video poster dan sumber WebM/MP4 disiapkan terpisah.
- Aspect ratio di CSS: 16/10, 9/16, 16/7, 16/11.
- Bukti `site.css:94-98`, `:220-225`, `app.css:256-273`.
