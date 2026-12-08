# PRD: Website Portofolio Mas Roby Kusno

Status: Draft v0.1 · Tanggal: 8 Desember 2026

> Bagian bertanda `[ISI]` harus diisi pemilik proyek. Agent **tidak boleh** mengarang isinya.

## 1. Latar belakang dan tujuan
Saya ingin punya website portofolio yang membuat calon klien cepat paham **apa yang saya kerjakan, bukti hasilnya, dan cara menghubungi saya**. Struktur dan gaya visualnya mengacu pada pola situs portofolio jasa yang mobile-first (lihat `reference/`), tetapi dibuat dengan identitas, konten, dan kode sendiri.

**Tujuan utama:** menghasilkan kontak masuk (WhatsApp / email) dari calon klien.

**Metrik keberhasilan**
| Metrik | Target |
|---|---|
| Klik tombol kontak per 100 kunjungan | `[ISI, mis. ≥ 5]` |
| Lighthouse mobile (Perf / A11y / BP / SEO) | ≥ 90 / 95 / 95 / 95 |
| LCP di 4G | < 2,5 dtk |
| Halaman terbuka sempurna di HP 360px | Ya |

## 2. Target pengunjung
- **Utama:** General
- **Sekunder:** `[ISI, mis. rekruter, rekan kerja, calon mitra]`
- **Perangkat dominan:** HP (asumsi: sebagian besar dibuka dari WhatsApp/Instagram). Maka desain **mobile-first**.
- **Bahasa:** Indonesia. Versi Inggris: Tidak.

## 3. Positioning
- **Nama dan peran:** Mas Roby Kusno — Business Automation Specialist
- **Janji utama (1 kalimat):** `[ISI, fokus pada hasil untuk klien, bukan daftar skill]`
- **Layanan inti (maks. 4):** `[ISI]`
- **Pembeda dari kompetitor:** `[ISI]`
- **Nada bahasa:** santai-profesional, kalimat pendek, pakai "Anda" secara konsisten.

## 4. Ruang lingkup

### 4.1 Dalam cakupan (v1)
Satu halaman utama dengan empat tujuan section yang sesuai dengan navigasi. Cara kerja menjadi subbagian layanan; demo, kuis, dan dialog studi kasus tidak dibuat pada tahap ini.

| # | Section | Tujuan | Isi (placeholder) |
|---|---|---|---|
| 1 | `#beranda` / hero | Menjelaskan janji dalam < 5 detik | Eyebrow, headline, pengantar, CTA, foto |
| 2 | `#layanan` | Pengunjung memilih konteks lalu memahami solusi dan proses | Filter usaha, kartu layanan, subbagian cara kerja 3 langkah |
| 3 | `#proyek` | Bukti kerja nyata | Tiga kartu: masalah → hasil; tanpa dialog |
| 4 | `#kontak` | Mendorong tindakan | Tombol WhatsApp dan email alternatif |
| - | Header / navigasi | Orientasi dan akses kontak cepat | Logo/nama, menu desktop, WhatsApp, bottom nav mobile |
| - | Footer | Info dasar | Nama, informasi singkat, tahun |
| - | Demo / kuis | Tidak masuk tahap ini | Kuis ditunda ke v1.1; demo tidak masuk v1 |

### 4.2 Di luar cakupan (v1)
Blog, CMS, login pengguna, pembayaran, multi-bahasa, form dengan backend, dan analytics lanjutan. Dipertimbangkan di v2.

### 4.3 Yang sengaja tidak ditiru dari referensi
Teks, foto, nama klien, nama pemilik, nomor kontak, video/klip, dan identitas merek. Hanya pola struktur dan interaksi yang dipakai.

## 5. Kebutuhan fungsional

| ID | Kebutuhan | Prioritas |
|---|---|---|
| F1 | Navigasi anchor dengan smooth scroll dan penanda section aktif | Must |
| F2 | Tombol WhatsApp dengan pesan awal terisi otomatis (`wa.me/…?text=`) | Must |
| F3 | Pemilih jenis usaha: memilih chip mengganti kartu yang tampil, bisa dengan keyboard | Must |
| F4 | Konten ditulis langsung di HTML; JS hanya untuk peningkatan progresif | Must |
| F5 | HP (<900px): bottom nav fixed 4 anchor; desktop (≥900px): menu inline header; scroll-spy aktif | Must |
| F6 | Daftar kartu proyek dengan scroll-snap dan navigasi sentuh/keyboard pada mobile, grid pada desktop | Should |
| F7 | Kuis 4 langkah dengan progres dan hasil rekomendasi | v1.1 |
| F8 | Dark mode mengikuti sistem | Tidak masuk v1 |
| F9 | Lazy-load gambar dan klip | Should |

## 6. Kebutuhan non-fungsional
- **Responsive:** desain utama 390px, diuji 360 / 768 / 1024 / 1440px. Breakpoint utama 900px (mobile-first), sesuai `09-decisions.md`.
- **Aksesibilitas:** WCAG 2.2 AA, navigasi keyboard penuh, `prefers-reduced-motion` dihormati.
- **Performa:** tanpa framework, total JS < 50 KB, gambar WebP/AVIF, font self-hosted dengan `font-display: swap`.
- **SEO:** title, meta description, Open Graph, Twitter card, canonical, JSON-LD (`Person`/`ProfessionalService`).
- **Privasi:** tanpa cookie pelacak di v1. `[Analytics sederhana tanpa cookie? Ya/Tidak]`
- **Kompatibilitas:** 2 versi terakhir Chrome, Safari (iOS 16+), Firefox, Edge.

## 7. Arah desain
Diturunkan dari `docs/inspection/03-design-tokens.md`, lalu **dimodifikasi menjadi milik sendiri**.
- **Karakter:** `[ISI]`
- **Warna aksen sendiri:** `#0f766e` (jangan memakai palet referensi 1:1)
- **Font:** Plus Jakarta Sans (judul) dan DM Sans (isi)
- **Gaya foto:** `[ISI]`
- **Ikon:** SVG inline

## 8. Konten yang harus saya siapkan
| Item | Status |
|---|---|
| Foto profil (min. 800×800) | ☐ |
| Headline dan sub-headline | ☐ |
| 3–4 layanan inti | ☐ |
| 3–6 proyek (masalah, solusi, hasil, tangkapan layar) | ☐ |
| Izin menampilkan proyek klien / versi disamarkan | ☐ |
| Demo yang bisa dicoba (jika ada) | ☐ |
| Email (nomor WhatsApp sudah tersedia) | ☐ |
| Logo atau wordmark | ☐ |
| Domain dan hosting | ☐ |

## 9. Tahapan
1. **Inspeksi referensi** → `docs/inspection/` (pakai `INSPECTION_PROMPT.md`)
2. **Review blueprint** → saya menyetujui atau merevisi `08-clone-blueprint.md`
3. **Fondasi** → tokens, base, kerangka halaman
4. **Komponen** → tombol, kartu, chip, nav, carousel
5. **Rakit section** → sesuai tabel 4.1
6. **Interaksi** → pemilih usaha, kuis, carousel
7. **Isi konten asli** → ganti semua placeholder
8. **QA dan deploy** → Lighthouse, tes perangkat, publikasi

## 10. Risiko
| Risiko | Mitigasi |
|---|---|
| Hasil terlalu mirip referensi (hak cipta dan reputasi) | Ganti palet, font, teks, foto, dan ilustrasi. Tulis ulang kode. |
| Konten klien melanggar kerahasiaan | Samarkan nama, minta izin tertulis. |
| Placeholder lolos ke produksi | Cari `[` dan `ISI` di seluruh `src/` sebelum deploy. |
| Terlalu banyak section, pesan utama kabur | Maksimal 1 tujuan per section, tinjau setelah v1. |

## 11. Pertanyaan terbuka
1. Target pengunjung "General" terlalu luas, siapa calon klien yang paling ingin dituju?
2. Janji utama, layanan inti, pembeda, dan nada komunikasi final?
3. Domain dan hosting yang dipakai?
4. Konten, foto, dan proyek klien yang boleh ditampilkan dalam bentuk disamarkan?
5. Apa alamat email untuk kontak alternatif?
