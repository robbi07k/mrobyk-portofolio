(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});

  const OWNER = {
    name: "Mas Roby Kusno",
    shortName: "Mas Roby",
    role: "Business Automation Specialist",
    waNumber: "6281348934399",
    email: "robbi07k@gmail.com",
    defaultWaText:
      "Halo Mas Roby, saya melihat portofolio Anda. Saya ingin berdiskusi tentang otomatisasi pekerjaan di usaha saya."
  };

  function waUrl(text = OWNER.defaultWaText) {
    return `https://wa.me/${OWNER.waNumber}?text=${encodeURIComponent(text)}`;
  }

  const DEMOS = {
  kasir: {
    title: "Kasir & stok",
    subtitle: "Jualan, stok, dan bon pelanggan dari HP kasir.",
    group: "Stok & operasional",
    img: "./assets/img/screen-kasir.svg",
    wide: false,
    points: [
      "Input transaksi cepat dari HP atau tablet kasir.",
      "Stok barang berkurang otomatis setiap nota tersimpan.",
      "Rekap omzet harian dan bon pelanggan langsung rapi."
    ]
  },
  "stok-opname": {
    title: "Stok opname",
    subtitle: "Selisih hitung fisik vs sistem, dan barang keluar tanpa alasan.",
    group: "Stok & operasional",
    img: "./assets/img/screen-stok-opname.svg",
    wide: false,
    points: [
      "Bandingkan jumlah stok fisik dengan catatan sistem secara langsung.",
      "Tandai selisih dan barang keluar yang belum tercatat.",
      "Siap diekspor ke laporan evaluasi gudang."
    ]
  },
  jastip: {
    title: "Rekap jastip",
    subtitle: "Pesanan per pelanggan, daftar belanja per toko, sisa tagihan.",
    group: "Stok & operasional",
    img: "./assets/img/screen-jastip.svg",
    wide: false,
    points: [
      "Kelompokkan pesanan berdasarkan toko agar belanja lebih cepat.",
      "Hitung otomatis DP, pelunasan, dan sisa tagihan tiap pelanggan.",
      "Status barang (dibeli, dikirim, selesai) mudah dipantau."
    ]
  },
  "status-order": {
    title: "Status order per nota",
    subtitle: "Nota yang telat janji dan yang siap diambil, per staf.",
    group: "Stok & operasional",
    img: "./assets/img/screen-status-order.svg",
    wide: false,
    points: [
      "Lacak progres tiap nota dari masuk hingga siap diambil.",
      "Soroti pekerjaan yang mendekati atau melewati tenggat.",
      "Pantau beban kerja masing-masing staf."
    ]
  },
  inventory: {
    title: "Stok toko & gudang",
    subtitle: "Barang yang perlu dikirim dan dipesan hari ini.",
    group: "Stok & operasional",
    img: "./assets/img/screen-inventory.svg",
    wide: false,
    points: [
      "Peringatan otomatis saat stok menyentuh batas minimum.",
      "Pantau perpindahan stok antar gudang dan cabang.",
      "Daftar belanja supplier tersusun otomatis."
    ]
  },
  "tutup-toko": {
    title: "Laporan tutup toko",
    subtitle: "Kas, checklist, dan selisih tiap outlet tiap malam.",
    group: "Stok & operasional",
    img: "./assets/img/screen-tutup-toko.svg",
    wide: false,
    points: [
      "Checklist standar tutup toko yang wajib diisi staf.",
      "Cocokkan kas tunai, transfer, dan QRIS sebelum serah terima.",
      "Ringkasan langsung terbaca oleh pemilik dari HP."
    ]
  },
  booking: {
    title: "Booking & DP",
    subtitle: "Jadwal, uang muka, dan aturan batal yang tertulis.",
    group: "Stok & operasional",
    img: "./assets/img/screen-booking.svg",
    wide: false,
    points: [
      "Kalender jadwal layanan agar tidak bentrok.",
      "Catat status DP dan sisa pembayaran pelanggan.",
      "Pengingat jadwal sebelum hari pelaksanaan."
    ]
  },
  "property-kpi": {
    title: "Kos-kosan",
    subtitle: "Kamar terisi, kosong, dan yang telat bayar.",
    group: "Stok & operasional",
    img: "./assets/img/screen-property-kpi.svg",
    wide: false,
    points: [
      "Peta okupansi kamar terisi dan kamar siap huni.",
      "Daftar penghuni yang mendekati atau melewati jatuh tempo.",
      "Rekap pemasukan sewa bulanan otomatis."
    ]
  },
  rental: {
    title: "Sewa properti, 2 bahasa",
    subtitle: "Tunggakan sewa dan kontrak yang mau habis.",
    group: "Stok & operasional",
    img: "./assets/img/screen-rental.svg",
    wide: false,
    points: [
      "Pantau status sewa unit dan jadwal perpanjangan kontrak.",
      "Catatan tunggakan dan riwayat pembayaran per penyewa.",
      "Mendukung tampilan antarmuka Indonesia & Inggris."
    ]
  },
  kanban: {
    title: "Papan proyek tim",
    subtitle: "Tugas yang telat dan siapa yang kebanyakan kerjaan.",
    group: "Stok & operasional",
    img: "./assets/img/screen-kanban.svg",
    wide: false,
    points: [
      "Papan status tugas (Antre, Dikerjakan, Review, Selesai).",
      "Deteksi tugas yang melewati deadline lebih awal.",
      "Lihat pembagian beban kerja antar anggota tim."
    ]
  },
  coaching: {
    title: "Progres klien",
    subtitle: "Klien yang mulai kendor ketahuan lebih dulu.",
    group: "Stok & operasional",
    img: "./assets/img/screen-coaching.svg",
    wide: false,
    points: [
      "Pantau keterlibatan dan progres berkala tiap klien.",
      "Tandai klien yang butuh tindak lanjut segera.",
      "Riwayat sesi dan catatan pendampingan tersimpan rapi."
    ]
  },
  "laporan-tim": {
    title: "Laporan harian tim",
    subtitle: "Siapa sudah lapor, siapa di bawah target, catatan tiap orang.",
    group: "HR & gaji",
    img: "./assets/img/screen-laporan-tim.svg",
    wide: false,
    points: [
      "Form laporan harian ringkas yang diisi staf lewat HP.",
      "Rekap otomatis siapa yang sudah dan belum melapor.",
      "Bandingkan capaian harian terhadap target."
    ]
  },
  payroll: {
    title: "Gaji, BPJS & PPh 21",
    subtitle: "Perhitungan gaji, potongan, dan slip gaji otomatis.",
    group: "HR & gaji",
    img: "./assets/img/screen-payroll.svg",
    wide: false,
    points: [
      "Hitung gaji pokok, lembur, tunjangan, dan potongan otomatis.",
      "Simulasi perhitungan BPJS serta PPh 21 terstruktur.",
      "Buat slip gaji siap bagikan per karyawan."
    ]
  },
  "hr-attrition": {
    title: "Turnover karyawan",
    subtitle: "Pantau tingkat keluar-masuk karyawan per divisi.",
    group: "HR & gaji",
    img: "./assets/img/screen-hr-attrition.svg",
    wide: false,
    points: [
      "Lacak rasio turnover tiap cabang atau departemen.",
      "Peringatan dini saat angka keluar-masuk melewati batas wajar.",
      "Membantu HR menyusun retensi berbasis data."
    ]
  },
  happyhere: {
    title: "Portal kegiatan karyawan",
    subtitle: "Acara kantor, panitia, anggaran, dan dokumentasi.",
    group: "HR & gaji",
    img: "./assets/img/screen-happyhere.svg",
    wide: false,
    points: [
      "Jadwal kegiatan internal dan daftar panitia terpusat.",
      "Pantau realisasi anggaran acara secara transparan.",
      "Kelola pengajuan dan dokumentasi tim dalam satu tempat."
    ]
  },
  "sales-crm": {
    title: "Pipeline penjualan",
    subtitle: "Deal yang closing bulan ini dan yang macet.",
    group: "Sales & calon pelanggan",
    img: "./assets/img/screen-sales-crm.svg",
    wide: false,
    points: [
      "Kelompokkan prospek per tahap negosiasi hingga closing.",
      "Soroti penawaran yang terlalu lama berhenti di satu tahap.",
      "Estimasi nilai omzet dari pipeline aktif."
    ]
  },
  commission: {
    title: "Komisi tim sales",
    subtitle: "Siapa capai target, dan rincian hitung komisinya.",
    group: "Sales & calon pelanggan",
    img: "./assets/img/screen-commission.svg",
    wide: false,
    points: [
      "Hitung komisi otomatis berdasarkan transaksi yang sudah lunas.",
      "Transparansi target dan tier pencapaian tiap sales.",
      "Kurangi salah hitung saat tutup buku bulanan."
    ]
  },
  leads: {
    title: "Calon pelanggan dari semua kanal",
    subtitle: "WhatsApp, Instagram, dan web jadi satu daftar.",
    group: "Sales & calon pelanggan",
    img: "./assets/img/screen-leads.svg",
    wide: false,
    points: [
      "Satukan data prospek masuk dari berbagai saluran.",
      "Bagikan status follow-up ke admin atau tim sales.",
      "Hindari calon pembeli terlewat atau terlambat dibalas."
    ]
  },
  "website-usaha": {
    title: "Website & landing page usaha",
    subtitle: "Halaman usaha yang rapi di HP, dengan tombol langsung ke WhatsApp.",
    group: "Sales & calon pelanggan",
    img: "./assets/img/screen-website-usaha.svg",
    wide: false,
    points: [
      "Tampilan responsif rapi di HP maupun desktop, dengan tombol langsung ke WhatsApp.",
      "Menampilkan produk/layanan, galeri foto, lokasi, jam buka, dan FAQ usaha.",
      "Termasuk penyiapan SEO dasar serta bantuan online-kan website sampai siap diakses."
    ]
  },
  hpp: {
    title: "HPP & untung per produk",
    subtitle: "Harga bahan naik, untung per kanal langsung kelihatan.",
    group: "Kas & untung",
    img: "./assets/img/screen-hpp.svg",
    wide: false,
    points: [
      "Perbarui harga bahan baku sekali, margin semua produk ikut terhitung.",
      "Bandingkan margin jual langsung vs marketplace.",
      "Bantu tentukan harga jual yang tetap sehat."
    ]
  },
  budget: {
    title: "Kas & anggaran",
    subtitle: "Sisa kas akhir bulan dan pos yang lewat anggaran.",
    group: "Kas & untung",
    img: "./assets/img/screen-budget.svg",
    wide: false,
    points: [
      "Catat pemasukan, pengeluaran, dan saldo kas secara rapi.",
      "Pantau pos biaya yang mendekati atau melebihi batas anggaran.",
      "Laporan keuangan ringkas tanpa menunggu akhir bulan."
    ]
  },
  "laporan-keuangan": {
    title: "Laporan keuangan otomatis di Excel",
    subtitle: "Catat transaksi sekali, laba rugi dan arus kas terhitung otomatis.",
    group: "Kas & untung",
    img: "./assets/img/screen-laporan-keuangan.svg",
    wide: false,
    points: [
      "Input transaksi masuk/keluar sekali langsung memperbarui Laba Rugi, Arus Kas, dan Ringkasan Pemilik.",
      "Setoran modal, pinjaman usaha, dan pelunasan piutang otomatis dipisah dari pendapatan.",
      "Pantau saldo kas berjalan serta daftar piutang dan utang yang mendekati jatuh tempo."
    ]
  },
  "root-cause": {
    title: "Kenapa omzet turun",
    subtitle: "Cabang, segmen, dan channel yang paling berpengaruh.",
    group: "Laporan & dashboard",
    img: "./assets/img/screen-root-cause.svg",
    wide: false,
    points: [
      "Pecah perubahan omzet berdasarkan cabang, produk, dan kanal.",
      "Temukan titik penurunan terbesar tanpa bongkar file satu-satu.",
      "Dasar cepat untuk menentukan langkah perbaikan."
    ]
  },
  trend: {
    title: "Proyeksi omzet",
    subtitle: "Estimasi omzet bulan depan termasuk periode ramai.",
    group: "Laporan & dashboard",
    img: "./assets/img/screen-trend.svg",
    wide: false,
    points: [
      "Baca pola musiman dari riwayat penjualan sebelumnya.",
      "Bantu siapkan stok dan jadwal tim sebelum puncak promo.",
      "Visualisasi tren mingguan yang mudah dipahami."
    ]
  },
  "dash-ads": {
    title: "Dashboard iklan: mana yang balik modal",
    subtitle: "Simulasi dashboard biaya, leads, dan ROAS kampanye.",
    group: "Laporan & dashboard",
    img: "./assets/img/card-dash-ads.svg",
    wide: true,
    points: [
      "Gabungkan data belanja iklan dengan hasil penjualan.",
      "Lihat kampanye mana yang menghasilkan dan mana yang boros.",
      "Dapat dibangun di atas Google Sheets atau Looker Studio."
    ]
  },
  "dash-prod": {
    title: "Produk mana yang benar-benar untung",
    subtitle: "Simulasi analisis margin bersih per produk & channel.",
    group: "Laporan & dashboard",
    img: "./assets/img/card-dash-prod.svg",
    wide: true,
    points: [
      "Urutkan produk dari volume vs keuntungan bersih.",
      "Identifikasi produk laris yang ternyata marginnya tipis.",
      "Tampilan ringkas untuk evaluasi stok."
    ]
  },
  "dash-mrr": {
    title: "Langganan: pendapatan dan churn",
    subtitle: "Simulasi pantauan pendapatan berulang dan retensi.",
    group: "Laporan & dashboard",
    img: "./assets/img/card-dash-mrr.svg",
    wide: true,
    points: [
      "Pantau pelanggan baru, perpanjangan, dan yang berhenti.",
      "Hitung pertumbuhan pendapatan berulang tiap bulan.",
      "Mudah dipantau pemilik usaha jasa/langganan."
    ]
  },
  "app-clean": {
    title: "100 ribu baris berantakan jadi rapi",
    subtitle: "Simulasi pembersihan dan penggabungan data otomatis.",
    group: "Laporan & dashboard",
    img: "./assets/img/card-app-clean.svg",
    wide: true,
    points: [
      "Rapikan format tanggal, duplikat, dan penamaan yang tidak seragam.",
      "Gabungkan banyak file mentah ke satu master tabel tepercaya.",
      "Siap dipakai sebagai sumber laporan otomatis."
    ]
  },
  "ai-agent": {
    title: "AI Agent untuk Operasional Usaha",
    subtitle: "Asisten AI yang terhubung ke data usaha Anda. Cukup perintah lewat chat.",
    group: "AI & otomasi",
    img: "./assets/img/card-ai-agent.svg",
    wide: true,
    points: [
      "Terhubung ke WhatsApp, Telegram, Slack, Microsoft Teams, Email, database pribadi, spreadsheet, Google Drive, Google Calendar, serta kasir, ERP, akuntansi, dan marketplace (sesuai akses API yang tersedia).",
      "Mendukung cek stok, catat order, rekap harian, pengingat tagihan, jadwal maintenance alat, hingga laporan kerusakan unit.",
      "Server dan database khusus tiap usaha, hanya pengguna yang diizinkan, serta aksi penting menunggu persetujuan."
    ]
  },
  ai: {
    title: "AI balas chat dan angkat telepon",
    subtitle: "Jawaban dicek ke data usaha dulu sebelum dikirim.",
    group: "AI & otomasi",
    img: "./assets/img/card-ai-telepon.svg",
    wide: true,
    points: [
      "Menjawab pertanyaan umum dan cek ketersediaan jadwal/stok.",
      "Mencatat permintaan atau booking pelanggan secara otomatis.",
      "Meneruskan ringkasan tugas ke tim Anda."
    ]
  }
};

  const PROJECTS = {
    hris: {
      badge: "Proyek contoh · Sistem Web",
      title: "HRIS: absen GPS sampai slip gaji",
      subtitle: "Absensi, cuti, dan lembur tersusun otomatis ke slip gaji.",
      img: "./assets/img/card-hris.svg",
      demoKey: "payroll",
      problem: "Absensi, izin cuti, dan lembur masih dicatat manual di banyak file sehingga rekap gaji bulanan memakan waktu lama dan rawan selisih.",
      solution: "Sistem web absensi berbasis lokasi yang langsung terhubung ke rekap lembur, perhitungan potongan BPJS/PPh, dan pembuatan slip gaji otomatis.",
      deliverables: [
        "Formulir absen & pengajuan izin dari HP karyawan",
        "Rekap kehadiran dan lembur otomatis per periode",
        "Perhitungan gaji dan pembuatan slip gaji PDF otomatis"
      ]
    },
    "sales-app": {
      badge: "Proyek contoh · Aplikasi Lapangan",
      title: "Aplikasi tim sales lapangan",
      subtitle: "Kunjungan, omzet, dan KPI tiap sales di satu tampilan.",
      img: "./assets/img/card-sales-app.svg",
      demoKey: "sales-crm",
      problem: "Kunjungan sales lapangan tidak tercatat rapi sehingga pemilik usaha kesulitan memantau progres prospek, omzet, dan KPI tiap orang.",
      solution: "Aplikasi mobile-friendly untuk mencatat kunjungan pelanggan, pesanan di tempat, serta dashboard ringkasan target per sales.",
      deliverables: [
        "Catatan kunjungan harian dan status prospek dari HP",
        "Input order langsung terhubung ke rekap penjualan",
        "Pantauan pencapaian target & estimasi komisi tiap sales"
      ]
    },
    "owner-dash": {
      badge: "Proyek contoh · Dashboard",
      title: "Dashboard owner & pengingat tagihan",
      subtitle: "Omzet, tagihan lewat tempo, dan prioritas penagihan.",
      img: "./assets/img/card-owner-dash.svg",
      demoKey: "budget",
      problem: "Data penjualan tersebar di banyak file dan tagihan yang melewati jatuh tempo sering terlambat diketahui oleh pemilik usaha.",
      solution: "Dashboard ringkas untuk pemilik usaha berisi omzet berjalan, daftar piutang jatuh tempo, serta prioritas penagihan.",
      deliverables: [
        "Penggabungan data transaksi ke satu ringkasan harian",
        "Daftar tagihan mendekati dan lewat jatuh tempo",
        "Notifikasi pengingat otomatis lewat WhatsApp atau email"
      ]
    },
    "customer-app": {
      badge: "Proyek contoh · Portal Pelanggan",
      title: "Aplikasi pelanggan B2B",
      subtitle: "Pelanggan cek order, surat jalan, dan invoice sendiri dari HP.",
      img: "./assets/img/card-customer-app.svg",
      demoKey: "status-order",
      problem: "Pelanggan terus menanyakan status pesanan, surat jalan, dan tagihan lewat chat satu per satu sehingga menyita waktu admin.",
      solution: "Portal pelanggan mandiri untuk mengecek progres order, riwayat pengiriman, dan invoice secara real-time.",
      deliverables: [
        "Halaman cek status pesanan per nomor transaksi",
        "Daftar invoice dan status pembayaran terkini",
        "Mengurangi beban tanya-jawab manual admin"
      ]
    },
    "app-pm": {
      badge: "Proyek contoh · Manajemen Tim",
      title: "Papan proyek & beban kerja tim",
      subtitle: "Pantau progres tugas dan kapasitas tim secara langsung.",
      img: "./assets/img/card-app-kanban.svg",
      demoKey: "kanban",
      problem: "Manajer sulit melihat siapa mengerjakan tugas apa dan tugas mana yang berisiko terlambat sebelum tenggat waktu tiba.",
      solution: "Papan proyek terpusat yang menampilkan status tiap pekerjaan, tenggat waktu, dan kapasitas anggota tim.",
      deliverables: [
        "Tampilan daftar & papan progres per proyek",
        "Penanda otomatis untuk tugas melewati tenggat",
        "Ringkasan beban kerja per anggota tim"
      ]
    },
    "ai-telepon": {
      badge: "Proyek contoh · AI & Alur Kerja",
      title: "Asisten AI untuk telepon & pemesanan jasa",
      subtitle: "Catat permintaan dan booking otomatis lalu teruskan ke tim.",
      img: "./assets/img/card-ai-telepon.svg",
      demoKey: "ai",
      problem: "Panggilan dan pesan masuk di luar jam kerja sering terlewat, atau staf tersita waktunya hanya untuk menjawab pertanyaan berulang.",
      solution: "Alur otomatis berbasis AI yang merespons pelanggan sesuai data layanan, mencatat jadwal booking, dan meneruskan ringkasan ke tim.",
      deliverables: [
        "Pencatatan data booking & kebutuhan pelanggan otomatis",
        "Terhubung ke jadwal ketersediaan tim",
        "Ringkasan permintaan dikirim langsung ke grup tim"
      ]
    },
    "old-support": {
      badge: "Proyek contoh · AI & Data",
      title: "Asisten layanan pelanggan berbasis data",
      subtitle: "Cek data stok dan status order dulu sebelum membalas pelanggan.",
      img: "./assets/img/card-old-support.svg",
      demoKey: "ai",
      problem: "Balasan otomatis biasa rawan memberi informasi keliru karena tidak memeriksa data stok atau harga terbaru terlebih dahulu.",
      solution: "Alur asisten yang selalu membaca data master terlebih dahulu sebelum menyusun draf atau jawaban untuk pelanggan.",
      deliverables: [
        "Pengecekan stok dan status order ke tabel sumber",
        "Validasi aturan sebelum pesan dikirim",
        "Eskalasi otomatis ke admin untuk kasus khusus"
      ]
    },
    "old-sync": {
      badge: "Proyek contoh · Otomasi Order",
      title: "Sinkronisasi pesanan toko online anti-hilang",
      subtitle: "Verifikasi otomatis agar tidak ada order yang terlewat.",
      img: "./assets/img/card-old-sync.svg",
      demoKey: "leads",
      problem: "Sebagian pesanan dari kanal penjualan berisiko gagal tercatat saat terjadi lonjakan transaksi atau gangguan koneksi.",
      solution: "Alur sinkronisasi dengan verifikasi ulang dan log error sehingga tidak ada pesanan yang diam-diam terlewat.",
      deliverables: [
        "Penarikan data pesanan terjadwal & real-time",
        "Pengecekan duplikat dan verifikasi jumlah transaksi",
        "Peringatan instan jika ada data gagal masuk"
      ]
    },
    "old-invoice": {
      badge: "Proyek contoh · Dokumen",
      title: "Pembacaan & pengecekan invoice supplier",
      subtitle: "Ekstrak faktur PDF dan deteksi nomor invoice duplikat otomatis.",
      img: "./assets/img/card-old-invoice.svg",
      demoKey: "budget",
      problem: "Invoice PDF dari supplier harus diketik ulang ke pembukuan, memakan waktu lama dan rawan salah total atau tagihan ganda.",
      solution: "Ekstraksi otomatis item dan nominal invoice, pencocokan nomor faktur ganda, dan pencatatan langsung ke rekap.",
      deliverables: [
        "Pembacaan rincian item, pajak, dan total faktur",
        "Deteksi otomatis nomor invoice duplikat",
        "Rekap langsung masuk ke tabel pembukuan"
      ]
    },
    "old-report": {
      badge: "Proyek contoh · Laporan",
      title: "Laporan mingguan otomatis & tervalidasi",
      subtitle: "Kompilasi laporan rutin lengkap dengan pengecekan konsistensi angka.",
      img: "./assets/img/card-old-report.svg",
      demoKey: "trend",
      problem: "Menyusun laporan mingguan manual memakan waktu berjam-jam dan angka yang keliru bisa ikut terkirim ke manajemen.",
      solution: "Generator laporan berkala dengan pemeriksaan konsistensi angka otomatis sebelum dikirimkan.",
      deliverables: [
        "Kompilasi data mingguan otomatis sesuai jadwal",
        "Pengecekan anomali angka sebelum distribusi",
        "Format laporan siap baca di HP maupun desktop"
      ]
    }
  };

const BUSINESSES = {
  "biz-fnb": {
    tint: "t4",
    title: "F&B",
    sub: "Kafe, resto, katering",
    lead: "Contoh alur yang bisa diotomatisasi untuk usaha F&B agar stok bahan, kasir, dan laporan tutup toko lebih rapi.",
    demos: ["kasir", "tutup-toko", "hpp", "booking", "laporan-tim", "payroll", "laporan-keuangan", "website-usaha"],
    waText: "Halo Mas Roby, saya punya usaha F&B (kafe/resto/katering). Saya ingin berdiskusi tentang otomatisasi operasionalnya."
  },
  "biz-toko": {
    tint: "t1",
    title: "Toko & retail",
    sub: "Minimarket, toko bangunan, grosir ecer",
    lead: "Pantau kasir, selisih stok opname, barang yang perlu dipesan ke supplier, hingga laporan kas harian.",
    demos: ["kasir", "stok-opname", "inventory", "tutup-toko", "root-cause", "payroll", "laporan-keuangan", "website-usaha"],
    waText: "Halo Mas Roby, saya punya usaha Toko & Retail. Saya ingin berkonsultasi mengenai otomatisasi stok dan penjualan."
  },
  "biz-online": {
    tint: "t3",
    title: "Online shop",
    sub: "Marketplace, TikTok Shop, Instagram",
    lead: "Satukan pesanan dari berbagai kanal, hitung untung bersih per produk, dan pantau iklan yang paling balik modal.",
    demos: ["jastip", "hpp", "leads", "status-order", "inventory", "dash-ads", "laporan-keuangan", "website-usaha"],
    waText: "Halo Mas Roby, saya menjalankan Online Shop. Saya ingin berdiskusi tentang rekap pesanan dan margin produk."
  },
  "biz-jasa": {
    tint: "t2",
    title: "Jasa & booking",
    sub: "Salon, studio, laundry, klinik, bengkel",
    lead: "Rapikan jadwal booking, status pengerjaan per nota, pengingat pelanggan, serta laporan harian tim.",
    demos: ["booking", "status-order", "leads", "coaching", "laporan-tim", "budget", "laporan-keuangan", "website-usaha"],
    waText: "Halo Mas Roby, saya punya usaha Jasa & Booking. Saya ingin berkonsultasi soal jadwal, nota, dan pengingat pelanggan."
  },
  "biz-distributor": {
    tint: "t6",
    title: "Distributor",
    sub: "Grosir & tim sales lapangan",
    lead: "Pantau pipeline penjualan, hitung komisi tim sales otomatis, jaga stok gudang, dan pantau anggaran.",
    demos: ["sales-crm", "commission", "leads", "inventory", "budget", "root-cause", "laporan-keuangan"],
    waText: "Halo Mas Roby, saya punya usaha Distributor. Saya ingin berdiskusi tentang sistem sales, stok gudang, dan laporan."
  },
  "biz-kos": {
    tint: "t5",
    title: "Kos & properti",
    sub: "Kos, kontrakan, sewa unit",
    lead: "Lihat kamar terisi dan kosong, lacak keterlambatan bayar sewa, serta catat kas dan perbaikan unit.",
    demos: ["property-kpi", "rental", "budget", "leads", "kanban", "tutup-toko", "website-usaha"],
    waText: "Halo Mas Roby, saya mengelola Kos / Properti sewa. Saya ingin berdiskusi tentang sistem pencatatan sewa dan tagihan."
  },
  "biz-kantor": {
    tint: "t7",
    title: "Kantor & tim",
    sub: "Perusahaan & tim 10+ orang",
    lead: "Kelola absensi, perhitungan gaji & BPJS, laporan harian staf, papan proyek tim, hingga kontrol anggaran.",
    demos: ["payroll", "laporan-tim", "hr-attrition", "happyhere", "kanban", "budget"],
    waText: "Halo Mas Roby, saya mengelola tim di perusahaan/kantor. Saya ingin berkonsultasi tentang otomatisasi HR dan laporan tim."
  }
};

  App.OWNER = OWNER;
  App.waUrl = waUrl;
  App.DEMOS = DEMOS;
  App.PROJECTS = PROJECTS;
  App.BUSINESSES = BUSINESSES;
})();
