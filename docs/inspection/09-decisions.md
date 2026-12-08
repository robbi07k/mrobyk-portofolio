# 09 - Keputusan Tahap Fondasi

| Hal | Keputusan |
|---|---|
| Nama | Mas Roby Kusno |
| Bidang / peran | Business Automation Specialist |
| Target pengunjung utama | General |
| Stack | HTML + CSS + JS vanilla, tanpa build step, dikembangkan dengan ekstensi Live Server |
| Arsitektur halaman | Satu DOM responsif; tidak ada duplikasi konten mobile/desktop; satu h1 |
| Navigasi | HP (<900px): bottom nav fixed 4 tautan anchor Beranda, Layanan, Proyek, Kontak + scroll-spy. Desktop (≥900px): menu inline di header |
| Jumlah dan tujuan section | Empat section mengikuti nav: `#beranda`, `#layanan`, `#proyek`, `#kontak`; cara kerja menjadi subbagian `#layanan` |
| Pemilih jenis usaha | Berada di `#layanan`, di atas grid kartu layanan; filter tombol satu pilihan aktif |
| Studi kasus v1 | Tampil sebagai kartu tanpa dialog; tautan sementara menuju `#kontak` |
| Breakpoint | Mobile-first; 900px utama; 600px/1180px opsional hanya bila perlu |
| Konten | Ditulis langsung di HTML; JS hanya sebagai progressive enhancement |
| Kuis | Ditunda ke v1.1 |
| Pemilih jenis usaha | Masuk v1, dibangun pada tahap berikutnya |
| Demo interaktif | Tidak masuk v1 |
| Proyek klien | Disamarkan |
| Cara kerja | 3 langkah |
| Warna aksen | `#0f766e` teal |
| Font | Judul Plus Jakarta Sans; isi DM Sans; tahap fondasi memakai system font stack dulu |
| Dark mode | Tidak di v1 |
| Bahasa | Indonesia |
| Nomor WhatsApp | `+6281348934399` |

Keputusan satu DOM responsif dipilih agar konten, struktur heading, landmark, tautan, dan SEO tidak diduplikasi untuk perangkat yang berbeda. Referensi menyimpan tampilan mobile sebagai DOM/variant terpisah dan menampilkan beberapa h1 per pane, sedangkan proyek ini memerlukan satu pohon HTML yang sama untuk semua ukuran layar.

## Keputusan struktur untuk perakitan section

- Halaman utama mempunyai tepat empat section bernavigasi: `#beranda`, `#layanan`, `#proyek`, dan `#kontak`. Section terpisah `#cara-kerja` tidak dipakai; penjelasan tiga langkah ditempatkan sebagai subbagian di bawah `#layanan`, karena cara kerja menjelaskan layanan dan scroll-spy/bottom nav hanya menyediakan empat tujuan.
- Pemilih jenis usaha berada di `#layanan`, sebelum daftar kartu. Kontrol filter memakai tombol dengan satu pilihan aktif, bukan tab/pane.
- Studi kasus v1 ditampilkan sebagai kartu tanpa dialog. Tautan sementara menuju `#kontak` dengan komentar TODO untuk menggantinya nanti.
