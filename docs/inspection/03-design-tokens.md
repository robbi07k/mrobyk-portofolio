# 03 - Design Tokens

## Sumber
Nilai utama berasal dari `reference/dekstop version/Muji Rachmat _ Data & Automation untuk Usaha Anda_files/site.css:2-21` dan `app.css:12-15`.

## Warna
| Token | Nilai | Peran |
|---|---|---|
| `--bg` | `#f4f6f9` | background desktop |
| `--bg2` | `#ffffff` | surface menu |
| `--card` | `#ffffff` | kartu |
| `--line` | `#e3e8ee` | border utama |
| `--line2` | `#cfd8e1` | border secondary |
| `--ink` | `#101820` | teks utama |
| `--mute` | `#56626e` | teks sekunder |
| `--blue` | `#2563eb` | aksen utama |
| `--blue-hover` | `#1d4ed8` | hover |
| `--blue-soft` | `rgba(37,99,235,.10)` | surface aksen |
| `--blue-ink` | `#ffffff` | teks di atas aksen |
| `--green` | `#0f7a42` | status positif |
| `--dot` | `#22c55e` | indikator live |
| `--bezel` | `#1f2933` | border phone |
| `--pic` | `#e9edf2` | placeholder gambar |

Palet mobile override:
- ink `#0f1722`
- mute `#5d6875`
- faint `#98a3b0`
- line `#e4e9f0`
- hair `#edf0f5`
- blue `#2563eb`
- blue2 `#1d4ed8`
- soft `#eaf1ff`
- card `#ffffff`

Bukti: `app.css:12-15`.

## Kontras
Perkiraan rasio berbasis nilai CSS:
- `#101820` pada `#f4f6f9`: sekitar 16:1
- `#56626e` pada `#ffffff`: sekitar 5.7:1
- `#2563eb` pada `#ffffff`: sekitar 5.17:1
- `#ffffff` pada `#2563eb`: sekitar 5.17:1
- `#98a3b0` pada `#ffffff`: sekitar 2.57:1, hanya cocok untuk elemen non-text/dekoratif
- `#0f7a42` pada `#ffffff`: sekitar 5.9:1

Catatan: teks `#98a3b0` tidak boleh dipakai sebagai teks penting tanpa penyesuaian.

## Tipografi
- Font utama: Inter, fallback system-ui, -apple-system, Segoe UI.
- Display: Bricolage Grotesque, Inter, sans-serif.
- Serif aksen: Instrument Serif, Georgia, serif.
- Bukti preload dan stack: HTML `:12-15`, `site.css:23-34`, `app.css:73-78`.
- Weight yang ditemukan: 400, 600, 700, 800.
- H1 clamp desktop: `clamp(44px, 4.6vw, 62px)` pada >=900px.
- H1 mobile: `clamp(29px, 8.2vw, 34px)`.
- H1 desktop awal: `clamp(31px, 8.6vw, 36px)`.
- H2: 26px mobile, 36px desktop.
- Line-height: 1.04 untuk H1, 1.1 untuk H2 desktop.
- Letter-spacing negatif pada heading; aksen serif memakai letter-spacing 0 atau -.005em.
- `clamp()` dipakai untuk ukuran phone dan heading.

## Spacing
Nilai berulang yang ditemukan:
- 8px, 10px, 12px, 14px, 16px, 18px, 20px, 22px, 24px, 26px, 30px, 44px, 56px, 72px.
- Container horizontal: 18px mobile, 32px desktop.
- Pembatas section: 44px-56px mobile; 72px-80px desktop.
- TIDAK DITEMUKAN satu spacing scale resmi sebagai custom property.

## Radius
- Kartu: 18px-28px.
- Icon tile: 12px-19px.
- Pill: 999px.
- Phone: 34px desktop / 24px-28px app.
- Bottom nav: 999px.

## Elevation
- Shadow utama: `--shadow: 0 1px 2px rgba(...), 0 8px 24px rgba(...)`.
- Shadow mobile: `--sh: 0 1px 1px ..., 0 6px 18px -6px ..., 0 22px 44px -26px ...`.

## Z-index
- Tidak ada scale z-index formal.
- Header app: 20.
- Demo jump bar: 12.
- Bottom nav/action: 30.
- Skip link: 60.
- Menu sheet: 20 di desktop.

## Durasi dan easing
- `--ease: cubic-bezier(.23,1,.32,1)`
- `--drawer: cubic-bezier(.32,.72,0,1)`
- 160ms-300ms untuk press/hover.
- 0.44s-0.6s untuk drawer/entrance.

## Dark mode
- TIDAK DITEMUKAN `prefers-color-scheme`.
- Referensi memakai light theme dan tidak menyediakan dark token.
