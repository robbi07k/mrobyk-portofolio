# 07 - Aset, SEO, dan Performa

## Aset
Format utama: WebP. Tidak ada video yang disimpan langsung dalam folder HTML; URL video ditemukan sebagai referensi remote/lokal pada HTML/JS.

Contoh dimensi terverifikasi:
- profil: 480x480 atau 560px wide
- poster demo: 360x640
- aset proyek: 560x315, 560x350, 560x372, 560x402
- bukti dimensi: ffprobe pada file `_files/*.webp`.

Aset WebP ditemukan dalam jumlah 185 file di seluruh referensi. Peran:
- profil pemilik
- thumbnail proyek
- poster demo
- screenshot dashboard

Ukuran total aset WebP: sekitar 3,4 MB dalam satu pohon sumber.

## Ikon
- SVG inline, bukan icon font atau sprite terdeteksi.
- Bentuk menggunakan `viewBox="0 0 24 24"` dan SVG stroke/fill.
- Bukti HTML `:35`, `:64`, `:134`.

## SEO
Pola meta pada HTML:
- `lang="id"`
- viewport + viewport-fit cover
- theme color
- title
- description
- canonical
- Open Graph title/description/image/dimensions/url/type
- Twitter card
- favicon PNG
- bukti `:3-17`.

JSON-LD:
- TIDAK DITEMUKAN pada potongan HTML yang diperiksa.

## Meta pola performa
- Preconnect Google Fonts
- Preload stylesheet font
- Font display swap pada URL Google Fonts
- Preload poster hero sebagai image
- CSS eksternal
- JS defer
- Bukti `:12-18`, `:394-396`.

## Teknik performa
- Poster-first untuk video.
- Lazy-load poster/video dengan IntersectionObserver.
- `loading="lazy"` pada beberapa gambar.
- HEAD warm-up untuk endpoint demo.
- Scroll behavior passive pada scroll listener.
- `prefers-reduced-motion` dan data saver membatasi animasi/video.
- Bukti `site.js.download:55-75`, `app.js.download:226-236`.

## Aksesibilitas
- Skip link desktop: `:132`.
- Focus visible: `site.css:80`, `app.css:19`.
- Target 44px pada banyak button/link:
  - header button
  - WhatsApp
  - menu
- Bukti `site.css:31-44`, `app.css:308-314`.
- Gambar dekoratif memakai `alt=""` pada beberapa kartu.
- Gambar profil memakai alt bermakna pada HTML.
- Role:
  - tablist/tab/tabpanel
  - dialog
  - nav landmark
- TIDAK DITEMUKAN audit Lighthouse atau screenshot hasilnya.
