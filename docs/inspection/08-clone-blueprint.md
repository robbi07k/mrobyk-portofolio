# 08 - Clone Blueprint

## 1. Ringkasan desain
Referensi menggabungkan:
- fondasi terang, netral, dan biru sebagai aksen tunggal;
- kartu putih dengan border tipis dan shadow lembut;
- radius medium-besar 18px-28px;
- tile glass/gradient dengan ikon berwarna untuk kategori;
- typografi display tebal dengan aksen serif miring;
- ritme section yang konsisten: heading, subtext, grid/list, CTA.

Mobile memakai app shell dengan header sticky, bottom nav gelap, grouped list, sheet bawah, dan spacing 16px. Desktop memakai container lebar, hero dua kolom, tab finder vertikal, catalog 3 kolom, dan CTA WhatsApp.

## 2. Peta section ke PRD

| Section PRD | Pola referensi | Komponen |
|---|---|---|
| Header/navigasi | Header sticky app / top header desktop | brand, menu, WhatsApp, bottom nav |
| Hero | H1, lead, pemilih usaha, featured card | heading, icon tile, CTA |
| Pemilih kebutuhan/usaha | Finder desktop + sheet mobile | tablist, card grid, preview |
| Cara kerja | 4-step mobile / 3-step desktop | numbered step |
| Demo | Jumps + grouped list mobile; 3-column catalog desktop | card baris/card grid |
| Proyek/studi kasus | Swipe mobile + grid desktop | project card/sheet |
| Kuis | Cek bisnis 4 steps | quiz tiles/options/progress/result |
| CTA penutup | WhatsApp card/section | button pill |
| Footer | Footer desktop basic | link/brand |
| Bottom nav mobile | Fixed floating bar | tabs/chat |

Bukti struktur referensi: `02-page-structure.md` dan HTML desktop/mobile.

## 3. Komponen harus dibangun (urut dependensi)
1. Tokens dan reset/base.
2. Tipografi dan container.
3. Header/top bar.
4. Button dan CTA.
5. Icon tile dan chip.
6. Card/list/section header.
7. Bottom navigation mobile.
8. Desktop menu sheet.
9. Hero.
10. Pemilih usaha.
11. Cara kerja.
12. Demo catalog.
13. Project cards/case-study sheet.
14. Quiz.
15. Footer dan closing CTA.
16. Scroll spy/carousel/video progressive enhancement.

## 4. Struktur src yang direkomendasikan
```
src/
  index.html
  css/
    tokens.css
    base.css
    components.css
    layout.css
  js/
    tabs.js
    quiz.js
    carousel.js
    sheet.js
  data/
  assets/
    img/
    fonts/
    icons/
```
Struktur sesuai `AGENTS.md` dan stack vanilla HTML/CSS/JS.

## 5. Sengaja tidak ditiru
- Semua teks marketing dan nama orang.
- Nomor/tautan WhatsApp, domain, URL, ID tracking.
- Foto, logo, poster, screenshot proyek, dan video.
- Palet, font, dan komposisi 1:1 sebagai identitas.
- Kode CSS/JS disalin utuh; implementasi akan ditulis ulang dengan nama baru.

## 6. Risiko dan pertanyaan terbuka
- Pemilik/profil dan positioning belum diisi.
- Palet sendiri belum ditentukan.
- Font sendiri belum dipilih.
- Layanan dan domain/hosting belum ditentukan.
- Apakah kuis masuk v1?
- Apakah demo interaktif masuk v1?
- Apakah proyek boleh ditampilkan dengan nama asli?
- Versi bahasa/tema dark belum diputuskan.
- Navigasi dan copy harus dibuat asli.
