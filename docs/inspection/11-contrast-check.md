# 11 - Contrast Check

Hitungan ulang memakai skrip Node.js tanpa paket tambahan atau jaringan. Rasio teks normal dibandingkan dengan batas WCAG AA 4.5:1; batas visual kontrol dibandingkan dengan batas WCAG 1.4.11 sebesar 3:1.

| Pasangan foreground / background | Rasio | Kriteria | Status |
|---|---:|---|---|
| Teks `#13231f` / background `#f7faf9` | 15.53:1 | Teks normal ≥4.5:1 | PASS |
| Teks `#13231f` / surface `#ffffff` | 16.31:1 | Teks normal ≥4.5:1 | PASS |
| Teks redup `#526760` / background `#f7faf9` | 5.77:1 | Teks normal ≥4.5:1 | PASS |
| Teks redup `#526760` / surface `#ffffff` | 6.06:1 | Teks normal ≥4.5:1 | PASS |
| Teks `#13231f` / aksen lembut `#e1f2ef` | 14.09:1 | Teks normal ≥4.5:1 | PASS |
| Teks redup `#526760` / aksen lembut `#e1f2ef` | 5.23:1 | Teks normal ≥4.5:1 | PASS |
| Aksen `#0f766e` / background `#f7faf9` | 5.21:1 | Teks normal ≥4.5:1 | PASS |
| Aksen `#0f766e` / surface `#ffffff` | 5.47:1 | Teks normal ≥4.5:1 | PASS |
| Aksen hover `#0b625c` / background `#f7faf9` | 6.86:1 | Teks normal ≥4.5:1 | PASS |
| Aksen hover `#0b625c` / surface `#ffffff` | 7.20:1 | Teks normal ≥4.5:1 | PASS |
| Teks putih `#ffffff` / aksen `#0f766e` | 5.47:1 | Teks normal ≥4.5:1 | PASS |
| Teks putih `#ffffff` / aksen hover `#0b625c` | 7.20:1 | Teks normal ≥4.5:1 | PASS |
| Status `#166534` / aksen lembut `#e1f2ef` | 6.16:1 | Teks normal ≥4.5:1 | PASS |
| Aksen hover `#0b625c` / aksen lembut `#e1f2ef` | 6.22:1 | Teks normal ≥4.5:1 | PASS |
| Aksen `#0f766e` / aksen lembut `#e1f2ef` | 4.73:1 | Teks normal ≥4.5:1 | PASS |
| Border dekoratif `#d5e1de` / background `#f7faf9` | 1.28:1 | Non-teks ≥3:1 jika batas kontrol | Dekoratif saja |
| Border dekoratif `#d5e1de` / surface `#ffffff` | 1.34:1 | Non-teks ≥3:1 jika batas kontrol | Dekoratif saja |
| Border kuat `#afc3be` / background `#f7faf9` | 1.76:1 | Non-teks ≥3:1 jika batas kontrol | Dekoratif saja |
| Border kuat `#afc3be` / surface `#ffffff` | 1.85:1 | Non-teks ≥3:1 jika batas kontrol | Dekoratif saja |
| Batas kontrol `#71827d` / background `#f7faf9` | 3.85:1 | Non-teks ≥3:1 | PASS |
| Batas kontrol `#71827d` / surface `#ffffff` | 4.05:1 | Non-teks ≥3:1 | PASS |

`--color-control-border` dipakai untuk input, tombol outline, chip, dan kartu tautan. `--color-border` yang berkontras rendah hanya dipakai sebagai pemisah dekoratif, bukan sebagai batas komponen interaktif. `--color-border-strong` dihapus karena tidak lagi digunakan.
