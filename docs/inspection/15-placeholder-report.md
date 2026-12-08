# 15 - Status Konten, Aset & Demo

Pembaruan setelah foto profil dipasang, placeholder `[ISI]` di bagian proyek dibersihkan menjadi proyek contoh/template jujur, dan 27 demo interaktif dibangun di `src/demo.html`.

## Yang sudah terpasang
- **Foto profil:** `src/assets/img/Foto Profile.jpg` dipotong rapi menjadi avatar persegi `560×560` di `src/assets/img/avatar-roby.webp` dan dipasang pada header mobile maupun hero desktop di `src/index.html`.
- **Proyek contoh (Point 2):** 10 kartu proyek di `src/js/portfolio-data.js` (`PROJECTS`) dan statistik tab `Proyek` (`10 proyek contoh`, `26 demo interaktif`, `7 sektor usaha`) bebas dari teks mentah `[ISI]` dan tetap berlabel `Proyek contoh` (tanpa klaim klien palsu).
- **27 Demo Interaktif (`src/demo.html` + `src/js/demo-app.js`):** Seluruh 26 simulasi sistem/dashboard + 1 demo AI dapat dicoba langsung tanpa login dari modal/sheet maupun dropdown di `demo.html`.

## Yang bersifat opsional untuk tahap deploy nanti
- Mengganti proyek contoh dengan studi kasus klien nyata (jika sudah ada izin tampil).
- Menambahkan `og:url`, `canonical`, dan gambar `og:image` `1200×630` setelah domain produksi ditentukan.
