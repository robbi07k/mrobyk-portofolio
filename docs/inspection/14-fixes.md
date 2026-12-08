# 14 - Perbaikan dan Penerapan Konten

| Bagian | File | Sebelum → sesudah | Alasan |
|---|---|---|---|
| A1 | `src/css/components.css`, `src/js/filter.js` | Menambahkan `scroll-padding-inline` pada `.chip-group` dan `scroll-margin-inline` pada `.chip`; uji CSS-only Tab/Shift+Tab di 360px masih memotong ring chip B dan D, sehingga `keepFocusRingVisible` dan listener `focusin` dipertahankan. | Browser yang diuji tidak selalu menggulir chip fokus hingga seluruh ring terlihat. |
| A2 | `src/index.html` | `.project-track` dengan `tabindex="0"` dan `role="region"` → tanpa `tabindex`, memakai `role="group"`, dengan label "Daftar contoh proyek" tetap tersedia. | Tautan di dalam kartu sudah menyediakan titik fokus keyboard. |
| A3 | `src/index.html` | `.work-process` diberi `aria-labelledby` → atribut nama dihapus; heading `h3` tetap menjadi judul subbagian. | Elemen generik tidak perlu nama aksesibel yang merujuk ke heading anak. |
| A4 | `src/css/components.css` | Penghapusan outline tautan kartu berlaku global → aturan hanya berlaku di dalam `@supports selector(:has(*))`. | Browser tanpa dukungan `:has()` tetap menampilkan outline fokus pada tautan. |
| A5 | `src/css/sections.css` | Padding `.project-track` desktop `var(--space-2)` → `0`. | Menyamakan tepi grid proyek dengan kontainer pada desktop. |
| A6 | `src/styleguide.html` | Tidak ada contoh tautan disabled yang perlu dikeluarkan dari urutan Tab; seluruh contoh disabled sudah berupa `<button disabled aria-disabled="true">`. | Tombol disabled tidak dapat diaktifkan dengan Enter; tidak perlu perubahan markup. |
| B | `src/index.html` | Placeholder hero, layanan, filter, proses, kontak, dan footer → memakai teks serta kategori yang tersedia di `docs/CONTENT.md`; tautan layanan memakai pesan khusus. | Mengisi hanya data yang diberikan tanpa mengarang isi proyek. |
| B | `src/index.html`, `src/styleguide.html` | Pesan WhatsApp placeholder → pesan awal dari konten pada CTA umum dan demo styleguide; empat kartu layanan memakai pesan khusus yang di-encode. | Mengarahkan semua tautan WhatsApp ke nomor pemilik dengan pesan yang sesuai. |
| C | `src/index.html` | Placeholder title, description, Open Graph, dan Twitter → nilai SEO dari `docs/CONTENT.md`; canonical dan `og:url` dihilangkan karena domain masih `ISI:`. | Mengisi metadata yang tersedia dan tidak menerbitkan URL yang belum diketahui. |
| C | `src/index.html` | JSON-LD Person berisi placeholder dan nomor telepon → nama, peran, dan email diisi; `url` dihilangkan karena domain belum tersedia dan `telephone` dihilangkan karena jawabannya "tidak". | Menghindari data terstruktur yang belum terverifikasi atau tidak disetujui. |
| B/D | `src/index.html`, `docs/inspection/15-placeholder-report.md` | Foto dan semua data proyek yang belum diberikan → placeholder dipertahankan dan didaftarkan bersama nomor baris. | Folder gambar belum tersedia; rincian proyek dan izin tampil masih `ISI:`. |
