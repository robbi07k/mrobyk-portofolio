(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});

  const STORAGE_KEY = "portfolio_lang";

  const UI = {
    id: {
      "meta.title": "Mas Roby Kusno | Business Automation Specialist",
      "meta.desc": "Pekerjaan manual di usaha Anda dibikin jalan sendiri. Stok, kasir, gaji, omzet, dan tagihan rapi bersama Mas Roby Kusno.",
      "meta.demoTitle": "Demo Interaktif | Mas Roby Kusno",
      "meta.demoDesc": "Coba simulasi interaktif sistem bisnis tanpa login oleh Mas Roby Kusno.",
      "skip": "Langsung ke isi",
      "skip.demo": "Langsung ke simulasi",
      "brand.role": "Business Automation Specialist",
      "aria.brand": "Mas Roby Kusno, ke beranda",
      "aria.avatar": "Foto Mas Roby Kusno",
      "aria.wa": "Chat WhatsApp",
      "aria.nav": "Navigasi",
      "aria.lang": "Pilih bahasa",
      "aria.close": "Tutup",
      "aria.menu": "Menu",
      "aria.detail": "Detail",
      "aria.pickBiz": "Pilih jenis usaha",
      "aria.jumpGroup": "Lompat ke kelompok",
      "aria.backQ": "Pertanyaan sebelumnya",
      "aria.stage": "Simulasi layar contoh sistem",
      "aria.bizList": "Jenis usaha",
      "aria.demoSwitch": "Pilih simulasi demo",
      "aria.consult": "Konsultasi",
      "aria.bizFnb": "F&B: Kafe, resto, katering",
      "aria.bizToko": "Toko & retail: Minimarket, toko bangunan",
      "aria.bizOnline": "Online shop: Marketplace, TikTok Shop, IG",
      "aria.bizJasa": "Jasa & booking: Salon, studio, laundry, klinik",
      "aria.bizDistributor": "Distributor: Grosir, tim sales lapangan",
      "aria.bizKos": "Kos & properti: Kos, kontrakan, sewa",
      "aria.bizKantor": "Kantor & tim: Perusahaan, tim 10+ orang",
      "cta.wa": "Chat WhatsApp",
      "cta.waFree": "Chat WhatsApp, gratis",
      "cta.waAsk": "Tanya Mas Roby",
      "cta.waConsult": "Konsultasi Gratis via WhatsApp",
      "cta.waNote": "30 menit, gratis · Email: robbi07k@gmail.com",
      "cta.waDesktopNote": "Ngobrol 30 menit, gratis",
      "cta.closeNotePrefix": "Ngobrol 30 menit, gratis · atau email ke ",
      "nav.home": "Beranda",
      "nav.demo": "Demo",
      "nav.cek": "Cek",
      "nav.projects": "Proyek",
      "nav.chat": "Chat",
      "menu.title": "Navigasi cepat",
      "menu.close": "Tutup",
      "menu.home": "Beranda",
      "menu.usaha": "Pilih jenis usaha",
      "menu.usahaMeta": "7 kategori",
      "menu.client": "Proyek contoh",
      "menu.clientMeta": "10 studi kasus",
      "menu.demo": "Semua simulasi",
      "menu.demoMeta": "30 contoh",
      "menu.aiAgent": "AI Agent Operasional",
      "menu.aiAgentMeta": "Simulasi",
      "menu.cara": "Cara kerja",
      "menu.caraMeta": "4 langkah",
      "menu.cek": "Cek bisnis Anda",
      "menu.cekMeta": "60 detik",
      "menu.email": "Email",
      "hero.title": "Automate bisnis Anda, <em>hemat waktu &amp; biaya.</em>",
      "hero.lead": "Sistem dan laporan rapi untuk stok, gaji, omzet, dan tagihan di atas alat kerja yang sudah Anda pakai. Pilih jenis usaha Anda di bawah.",
      "hero.pickTitle": "Usaha Anda apa?",
      "hero.pickNote": "Ketuk, lalu lihat isinya",
      "hero.pickDesktopNote": "30 simulasi alur siap dilihat.",
      "hero.stageCap": "Simulasi antarmuka sistem. Ketuk label untuk melihat detail.",
      "tag.stok": "Stok toko",
      "tag.gaji": "Gaji & BPJS",
      "tag.omzet": "Omzet & proyeksi",
      "tag.kos": "Kamar kos",
      "feat.pill": "contoh",
      "feat.title": "Lihat alurnya, tanpa login",
      "feat.go": "Lihat demo",
      "biz.fnb": "F&B",
      "biz.fnbFull": "F&B",
      "biz.fnbSub": "Kafe, resto, katering",
      "biz.toko": "Toko",
      "biz.tokoFull": "Toko & retail",
      "biz.tokoSub": "Minimarket, toko bangunan",
      "biz.online": "Online shop",
      "biz.onlineSub": "Marketplace, TikTok Shop, IG",
      "biz.jasa": "Jasa",
      "biz.jasaFull": "Jasa & booking",
      "biz.jasaSub": "Salon, studio, laundry, klinik",
      "biz.distributor": "Distributor",
      "biz.distributorSub": "Grosir, tim sales lapangan",
      "biz.kos": "Kos",
      "biz.kosFull": "Kos & properti",
      "biz.kosSub": "Kos, kontrakan, sewa",
      "biz.kantor": "Kantor",
      "biz.kantorFull": "Kantor & tim",
      "biz.kantorSub": "Perusahaan, tim 10+ orang",
      "biz.other": "Lainnya",
      "finder.title": "Pilih usaha Anda, <em>lihat yang bisa jalan sendiri.</em>",
      "finder.sub": "Setiap kartu menampilkan simulasi antarmuka dan alur kerjanya.",
      "finder.all": "Lihat semua 30 contoh",
      "finder.try": "Lihat simulasi",
      "finder.seeCase": "Lihat ringkasan",
      "finder.badgeAi": "Contoh alur AI",
      "finder.wa": "Usaha Anda butuh yang lain? Ceritakan di WhatsApp",
      "finder.capPrefix": "Simulasi layar: ",
      "about.title": "Tentang <em>saya</em>",
      "about.titlePlain": "Tentang saya",
      "about.p1": "Halo, saya Roby. Sebelumnya saya bekerja sebagai Plant Engineer di perusahaan kontraktor pertambangan. Dari sana saya memahami bahwa pekerjaan berulang dan alur yang berbelit bisa menyita waktu, biaya, dan tenaga.",
      "about.p2": "Sekarang saya membantu pemilik usaha merapikan pekerjaan seperti itu lewat sistem yang disesuaikan dengan kebutuhan, dengan tujuan:",
      "about.b1": "Hemat biaya: mengurangi pemborosan dan kerja ulang",
      "about.b2": "Kerja efisien: tugas rutin selesai lebih cepat",
      "about.b3": "Lebih produktif: tim fokus ke hal yang lebih penting",
      "about.b4": "Lebih aman: risiko dan kesalahan lebih cepat ketahuan",
      "about.b5": "Sistem sederhana: alur ringkas dan mudah diikuti",
      "about.promisesTitle": "Yang bisa saya janjikan:",
      "about.pr1": "Mulai dari satu masalah dulu, tidak langsung sistem besar",
      "about.pr2": "Dijelaskan dengan bahasa sehari-hari",
      "about.pr3": "Anda diajari sampai bisa memakainya sendiri",
      "about.close": "Ceritakan pekerjaan yang paling merepotkan, kita buat jadi lebih mudah.",
      "how.titleMobile": "Cara kerja sama",
      "how.title": "Cara <em>kerjanya</em>",
      "how.sub": "Empat langkah sederhana, mulai dari obrolan gratis.",
      "how.s1.t": "Ngobrol dulu, gratis",
      "how.s1.d": "Ngobrol 30 menit. Ceritakan pekerjaan yang paling makan waktu.",
      "how.s2.t": "Coba demonya",
      "how.s2.d": "Lihat dan coba langsung contoh sistem yang paling mirip usaha Anda.",
      "how.s3.t": "Saya bangunkan",
      "how.s3.d": "Solusi disusun di atas Google Sheets atau alat kerja yang sudah Anda pakai.",
      "how.s4.t": "Anda pantau dari HP",
      "how.s4.d": "Angka, rekap, dan pengingat berjalan lebih teratur.",
      "proj.titleMobile": "Proyek contoh",
      "proj.allLink": "Lihat semua contoh proyek",
      "proj.paneTitle": "Proyek",
      "proj.paneSub": "Contoh alur sistem & template solusi yang bisa disesuaikan untuk usaha Anda.",
      "proj.stat1": "proyek contoh",
      "proj.stat2": "demo interaktif",
      "proj.stat3": "sektor usaha",
      "proj.hint": "Ketuk kartu untuk melihat contoh masalah, solusi, dan cakupan sistem.",
      "proj.grp1": "Aplikasi & sistem",
      "proj.grp2": "AI & alur otomasi",
      "proj.secTitle": "Contoh sistem yang <em>bisa dibangun</em>",
      "proj.secSub": "Pola solusi nyata; rincian proyek asli akan diisi sesuai izin tampil.",
      "proj.swipeHint": "Geser ke samping.",
      "demo.paneTitle": "Demo",
      "demo.paneSubSuffix": "simulasi sistem & dashboard, data contoh.",
      "demo.secTitle": "Semua simulasi, <em>sekali lihat.</em>",
      "demo.secSub": "30 contoh aplikasi & dashboard dengan data simulasi. Ketuk untuk melihat alurnya.",
      "jump.stok": "Stok",
      "jump.gaji": "Gaji",
      "jump.sales": "Sales",
      "jump.kas": "Kas",
      "jump.laporan": "Laporan",
      "jump.ai": "AI Agent",
      "grp.operasional": "Stok & operasional",
      "grp.hris": "HR & gaji",
      "grp.sales": "Sales & calon pelanggan",
      "grp.keuangan": "Kas & untung",
      "grp.dashboard": "Laporan & dashboard",
      "grp.ai": "AI & otomasi",
      "aiAgent.badge": "Layanan Unggulan",
      "aiAgent.title": "AI Agent untuk Operasional Usaha",
      "aiAgent.subtitle": "Asisten AI yang terhubung ke data usaha Anda. Cukup perintah lewat chat.",
      "aiAgent.openSim": "Lihat simulasi",
      "aiAgent.openDetail": "Lihat detail & simulasi",
      "aiAgent.tryPage": "Buka Halaman Simulasi",
      "aiAgent.connTitle": "Bisa terhubung ke mana saja",
      "aiAgent.connChatLabel": "Chat",
      "aiAgent.connChatVal": "WhatsApp, Telegram, Slack, Microsoft Teams, Email",
      "aiAgent.connDataLabel": "Data",
      "aiAgent.connDataVal": "Database pribadi, spreadsheet",
      "aiAgent.connWorkLabel": "Kerja",
      "aiAgent.connWorkVal": "Google Drive, Google Calendar",
      "aiAgent.connSysLabel": "Sistem usaha",
      "aiAgent.connSysVal": "Kasir, ERP, akuntansi, marketplace (sesuai akses API yang tersedia)",
      "aiAgent.useTitle": "Contoh kegunaan",
      "aiAgent.u1": "Cek stok",
      "aiAgent.u2": "Catat order",
      "aiAgent.u3": "Rekap harian",
      "aiAgent.u4": "Pengingat tagihan",
      "aiAgent.u5": "Jadwal maintenance alat",
      "aiAgent.u6": "Laporan kerusakan unit",
      "aiAgent.secTitle": "Keamanan",
      "aiAgent.sec1": "Server dan database khusus untuk tiap usaha",
      "aiAgent.sec2": "Hanya pengguna yang diizinkan",
      "aiAgent.sec3": "Aksi penting menunggu persetujuan",
      "aiAgent.simAria": "Simulasi AI Agent untuk Operasional Usaha",
      "quiz.title": "Cek bisnis Anda",
      "quiz.sub": "4 tap. Lihat apa yang bisa di-automate.",
      "quiz.desktopSub": "4 langkah singkat untuk melihat alur yang paling cocok diotomatisasi.",
      "quiz.q1": "Bisnis Anda apa?",
      "quiz.q2": "Tim berapa orang?",
      "quiz.q3": "Sekarang dicatat di mana?",
      "quiz.q4": "Apa yang paling makan waktu?",
      "quiz.q4note": "Pilih satu atau lebih.",
      "quiz.t1": "Sendiri",
      "quiz.t2": "2 sampai 10",
      "quiz.t3": "11 sampai 50",
      "quiz.t4": "Lebih dari 50",
      "quiz.tool1": "Buku / kertas",
      "quiz.tool2": "Excel / Sheets",
      "quiz.tool3": "Chat WhatsApp",
      "quiz.tool4": "Aplikasi lain",
      "quiz.p1": "Stok & order",
      "quiz.p2": "Gaji & absen",
      "quiz.p3": "Tagihan & kas",
      "quiz.p4": "Laporan",
      "quiz.p5": "Balas chat",
      "quiz.p6": "Jadwal",
      "quiz.done": "Lihat hasil",
      "quiz.resSmall": "Hasil cek",
      "quiz.resTitle": "Ini yang bisa di-automate",
      "quiz.sendWa": "Kirim hasil ke Mas Roby",
      "quiz.redo": "Ulangi",
      "close.title": "Mulai dari <em>satu obrolan.</em>",
      "close.titlePlain": "Mulai dari ngobrol dulu.",
      "close.cek": "Atau cek bisnis Anda dulu, 60 detik",
      "footer.role": "Mas Roby Kusno · Business Automation Specialist",
      "footer.home": "Beranda",
      "footer.pick": "Pilih Usaha",
      "footer.demo": "Simulasi",
      "footer.wa": "WhatsApp",
      "modal.tryDemo": "Coba Demo Interaktif",
      "modal.askSystem": "Tanyakan sistem seperti ini",
      "modal.askFlow": "Konsultasikan alur ini",
      "modal.discussWa": "Diskusikan lewat WhatsApp",
      "modal.problem": "Masalah",
      "modal.solution": "Pendekatan Solusi",
      "modal.scope": "Cakupan Sistem",
      "modal.whatAuto": "Yang Bisa Diotomatisasi",
      "modal.point": "Poin",
      "modal.bizType": "Jenis usaha",
      "modal.consultBiz": "Konsultasi usaha",
      "modal.simSuffix": "Demo Interaktif",
      "modal.previewLabel": "Pratinjau contoh sistem",
      "modal.projectLabel": "Detail contoh proyek",
      "modal.bizLabel": "Detail jenis usaha",
      "modal.quizLabel": "Cek kebutuhan bisnis Anda",
      "demoPage.back": "Portofolio",
      "demoPage.banner": "<strong>Mode Simulasi (Tanpa Login)</strong> — Silakan klik, ubah angka, dan coba alurnya. Data contoh tidak tersimpan permanen.",
      "demoPage.ctaTitle": "Butuh alur seperti ini untuk usaha Anda?",
      "demoPage.ctaSub": "Bisa disesuaikan dengan Google Sheets, formulir web, atau aplikasi yang tim Anda pakai.",
      "wa.default": "Halo Mas Roby, saya melihat portofolio Anda. Saya ingin berdiskusi tentang otomatisasi pekerjaan di usaha saya.",
      "wa.aiAgent": "Halo Mas Roby, saya tertarik dengan AI Agent untuk operasional usaha saya.",
      "wa.website": "Halo Mas Roby, saya ingin dibuatkan website/landing page untuk usaha saya."
    },
    en: {
      "meta.title": "Mas Roby Kusno | Business Automation Specialist",
      "meta.desc": "Turn repetitive manual work into smooth automated systems. Inventory, POS, payroll, revenue, and billing built with Mas Roby Kusno.",
      "meta.demoTitle": "Interactive Demo | Mas Roby Kusno",
      "meta.demoDesc": "Try live no-login business automation simulations by Mas Roby Kusno.",
      "skip": "Skip to main content",
      "skip.demo": "Skip to simulation",
      "brand.role": "Business Automation Specialist",
      "aria.brand": "Mas Roby Kusno, back to home",
      "aria.avatar": "Photo of Mas Roby Kusno",
      "aria.wa": "Chat on WhatsApp",
      "aria.nav": "Navigation",
      "aria.lang": "Choose language",
      "aria.close": "Close",
      "aria.menu": "Menu",
      "aria.detail": "Details",
      "aria.pickBiz": "Select business type",
      "aria.jumpGroup": "Jump to category",
      "aria.backQ": "Previous question",
      "aria.stage": "Interactive system screen preview",
      "aria.bizList": "Business types",
      "aria.demoSwitch": "Select demo simulation",
      "aria.consult": "Consultation",
      "aria.bizFnb": "F&B: Cafes, restaurants, catering",
      "aria.bizToko": "Retail & stores: Minimarkets, hardware stores",
      "aria.bizOnline": "Online shop: Marketplaces, TikTok Shop, IG",
      "aria.bizJasa": "Services & booking: Salons, studios, laundry, clinics",
      "aria.bizDistributor": "Wholesale: Distributors, field sales teams",
      "aria.bizKos": "Boarding & rentals: Boarding houses, leases",
      "aria.bizKantor": "Office & teams: Companies, 10+ staff teams",
      "cta.wa": "Chat on WhatsApp",
      "cta.waFree": "Free WhatsApp Chat",
      "cta.waAsk": "Ask Mas Roby",
      "cta.waConsult": "Free Consultation via WhatsApp",
      "cta.waNote": "30-min free chat · Email: robbi07k@gmail.com",
      "cta.waDesktopNote": "Free 30-minute discovery chat",
      "cta.closeNotePrefix": "Free 30-minute chat · or email ",
      "nav.home": "Home",
      "nav.demo": "Demos",
      "nav.cek": "Check",
      "nav.projects": "Projects",
      "nav.chat": "Chat",
      "menu.title": "Quick navigation",
      "menu.close": "Close",
      "menu.home": "Home",
      "menu.usaha": "Choose business type",
      "menu.usahaMeta": "7 categories",
      "menu.client": "Sample projects",
      "menu.clientMeta": "10 case studies",
      "menu.demo": "All simulations",
      "menu.demoMeta": "30 demos",
      "menu.aiAgent": "Ops AI Agent",
      "menu.aiAgentMeta": "Simulation",
      "menu.cara": "How it works",
      "menu.caraMeta": "4 steps",
      "menu.cek": "Business checkup",
      "menu.cekMeta": "60 seconds",
      "menu.email": "Email",
      "hero.title": "Automate your business, <em>save time &amp; cost.</em>",
      "hero.lead": "Clean workflows and reports for stock, payroll, revenue, and invoices on top of the tools you already use. Pick your business below.",
      "hero.pickTitle": "What's your business?",
      "hero.pickNote": "Tap to preview solutions",
      "hero.pickDesktopNote": "30 interactive workflows ready to explore.",
      "hero.stageCap": "Simulated system screen. Tap a label to view details.",
      "tag.stok": "Store stock",
      "tag.gaji": "Payroll & tax",
      "tag.omzet": "Sales forecast",
      "tag.kos": "Rental units",
      "feat.pill": "demos",
      "feat.title": "Try it live, no login needed",
      "feat.go": "View demos",
      "biz.fnb": "F&B",
      "biz.fnbFull": "F&B",
      "biz.fnbSub": "Cafes, restaurants, catering",
      "biz.toko": "Retail",
      "biz.tokoFull": "Retail & stores",
      "biz.tokoSub": "Minimarkets, hardware stores",
      "biz.online": "Online shop",
      "biz.onlineSub": "Marketplaces, TikTok Shop, IG",
      "biz.jasa": "Services",
      "biz.jasaFull": "Services & booking",
      "biz.jasaSub": "Salons, studios, laundry, clinics",
      "biz.distributor": "Wholesale",
      "biz.distributorSub": "Distributors, field sales teams",
      "biz.kos": "Property",
      "biz.kosFull": "Boarding & rentals",
      "biz.kosSub": "Boarding houses, rentals, leases",
      "biz.kantor": "Office",
      "biz.kantorFull": "Office & teams",
      "biz.kantorSub": "Companies, 10+ staff teams",
      "biz.other": "More",
      "finder.title": "Pick your business, <em>see what can run itself.</em>",
      "finder.sub": "Each card shows an interactive screen simulation and workflow.",
      "finder.all": "View all 30 demos",
      "finder.try": "View demo",
      "finder.seeCase": "View summary",
      "finder.badgeAi": "Sample AI flow",
      "finder.wa": "Need a custom workflow? Tell me on WhatsApp",
      "finder.capPrefix": "Screen preview: ",
      "about.title": "About <em>me</em>",
      "about.titlePlain": "About me",
      "about.p1": "Hi, I'm Roby. Previously, I worked as a Plant Engineer at a mining contractor. From that experience, I learned firsthand how repetitive tasks and tangled workflows drain time, money, and energy.",
      "about.p2": "Today, I help business owners streamline that kind of work through custom-fit systems built with clear goals:",
      "about.b1": "Save costs: cut waste and eliminate rework",
      "about.b2": "Work faster: finish routine tasks in less time",
      "about.b3": "Stay productive: let your team focus on high-value work",
      "about.b4": "Stay safer: catch risks and errors before they grow",
      "about.b5": "Keep it simple: lean workflows anyone can follow",
      "about.promisesTitle": "What I can promise:",
      "about.pr1": "Start with one bottleneck first—not a huge overhaul",
      "about.pr2": "Explained in plain, everyday language",
      "about.pr3": "Hands-on guidance until you can run it yourself",
      "about.close": "Tell me which task slows you down the most, and let's make it effortless.",
      "how.titleMobile": "How we work",
      "how.title": "How it <em>works</em>",
      "how.sub": "Four simple steps, starting with a free chat.",
      "how.s1.t": "Free discovery chat",
      "how.s1.d": "A 30-minute chat to map out the manual task costing you the most time.",
      "how.s2.t": "Try the demos",
      "how.s2.d": "Explore working sample systems closest to how your business runs.",
      "how.s3.t": "I build it for you",
      "how.s3.d": "Built on top of Google Sheets or the tools your team already uses.",
      "how.s4.t": "Track from your phone",
      "how.s4.d": "Numbers, summaries, and reminders run reliably on schedule.",
      "proj.titleMobile": "Sample projects",
      "proj.allLink": "See all sample projects",
      "proj.paneTitle": "Projects",
      "proj.paneSub": "Sample system patterns and solution templates ready to tailor to your business.",
      "proj.stat1": "sample projects",
      "proj.stat2": "live demos",
      "proj.stat3": "industries",
      "proj.hint": "Tap any card to view the problem, approach, and deliverables.",
      "proj.grp1": "Apps & systems",
      "proj.grp2": "AI & automation flows",
      "proj.secTitle": "Sample systems we <em>can build</em>",
      "proj.secSub": "Proven solution patterns; real client details are added only with permission.",
      "proj.swipeHint": "Swipe sideways.",
      "demo.paneTitle": "Demos",
      "demo.paneSubSuffix": "interactive app & dashboard simulations, sample data.",
      "demo.secTitle": "All simulations, <em>at a glance.</em>",
      "demo.secSub": "30 interactive app & dashboard demos with sample data. Tap any item to explore.",
      "jump.stok": "Stock",
      "jump.gaji": "Payroll",
      "jump.sales": "Sales",
      "jump.kas": "Cash",
      "jump.laporan": "Reports",
      "jump.ai": "AI Agent",
      "grp.operasional": "Stock & operations",
      "grp.hris": "HR & payroll",
      "grp.sales": "Sales & leads",
      "grp.keuangan": "Cash & profit",
      "grp.dashboard": "Reports & dashboards",
      "grp.ai": "AI & automation",
      "aiAgent.badge": "Featured Service",
      "aiAgent.title": "AI Agent for Business Operations",
      "aiAgent.subtitle": "An AI assistant connected to your business data. Just command via chat.",
      "aiAgent.openSim": "Try simulation",
      "aiAgent.openDetail": "Details & simulation",
      "aiAgent.tryPage": "Open Full Simulation",
      "aiAgent.connTitle": "Connects anywhere you work",
      "aiAgent.connChatLabel": "Chat",
      "aiAgent.connChatVal": "WhatsApp, Telegram, Slack, Microsoft Teams, Email",
      "aiAgent.connDataLabel": "Data",
      "aiAgent.connDataVal": "Private database, spreadsheet",
      "aiAgent.connWorkLabel": "Workspace",
      "aiAgent.connWorkVal": "Google Drive, Google Calendar",
      "aiAgent.connSysLabel": "Business systems",
      "aiAgent.connSysVal": "POS, ERP, accounting, marketplace (based on available API access)",
      "aiAgent.useTitle": "What it can handle",
      "aiAgent.u1": "Check stock",
      "aiAgent.u2": "Log orders",
      "aiAgent.u3": "Daily recap",
      "aiAgent.u4": "Invoice reminders",
      "aiAgent.u5": "Equipment maintenance schedule",
      "aiAgent.u6": "Unit breakdown reports",
      "aiAgent.secTitle": "Security",
      "aiAgent.sec1": "Dedicated server and database for each business",
      "aiAgent.sec2": "Authorized users only",
      "aiAgent.sec3": "Important actions wait for approval",
      "aiAgent.simAria": "AI Agent for Business Operations simulation",
      "quiz.title": "Check your business",
      "quiz.sub": "4 taps. See what you can automate.",
      "quiz.desktopSub": "4 quick steps to spot the best workflows to automate first.",
      "quiz.q1": "What kind of business do you run?",
      "quiz.q2": "How big is your team?",
      "quiz.q3": "Where do you track things today?",
      "quiz.q4": "What takes up the most time?",
      "quiz.q4note": "Pick one or more.",
      "quiz.t1": "Just me",
      "quiz.t2": "2 to 10",
      "quiz.t3": "11 to 50",
      "quiz.t4": "Over 50",
      "quiz.tool1": "Paper / notebooks",
      "quiz.tool2": "Excel / Sheets",
      "quiz.tool3": "WhatsApp chats",
      "quiz.tool4": "Other apps",
      "quiz.p1": "Stock & orders",
      "quiz.p2": "Payroll & attendance",
      "quiz.p3": "Invoices & cash",
      "quiz.p4": "Reports",
      "quiz.p5": "Reply chats",
      "quiz.p6": "Scheduling",
      "quiz.done": "See results",
      "quiz.resSmall": "Checkup result",
      "quiz.resTitle": "Here's what you can automate",
      "quiz.sendWa": "Send results to Mas Roby",
      "quiz.redo": "Start over",
      "close.title": "Start with <em>one quick chat.</em>",
      "close.titlePlain": "Start with a quick chat.",
      "close.cek": "Or run a 60-second business checkup first",
      "footer.role": "Mas Roby Kusno · Business Automation Specialist",
      "footer.home": "Home",
      "footer.pick": "Industries",
      "footer.demo": "Demos",
      "footer.wa": "WhatsApp",
      "modal.tryDemo": "Try Interactive Demo",
      "modal.askSystem": "Ask about a system like this",
      "modal.askFlow": "Discuss this workflow",
      "modal.discussWa": "Discuss on WhatsApp",
      "modal.problem": "Problem",
      "modal.solution": "Solution Approach",
      "modal.scope": "System Scope",
      "modal.whatAuto": "What Can Be Automated",
      "modal.point": "Point",
      "modal.bizType": "Business type",
      "modal.consultBiz": "Discuss for",
      "modal.simSuffix": "Interactive Demo",
      "modal.previewLabel": "System simulation preview",
      "modal.projectLabel": "Sample project details",
      "modal.bizLabel": "Industry workflow details",
      "modal.quizLabel": "Check your business needs",
      "demoPage.back": "Portfolio",
      "demoPage.banner": "<strong>Simulation Mode (No Login)</strong> — Click around, edit numbers, and test the flow. Sample data is not saved permanently.",
      "demoPage.ctaTitle": "Want a workflow like this tailored to your business?",
      "demoPage.ctaSub": "We can adapt it to Google Sheets, web forms, or the tools your team already uses.",
      "wa.default": "Hi Mas Roby, I saw your portfolio and would like to discuss automating workflows in my business.",
      "wa.aiAgent": "Hi Mas Roby, I'm interested in the AI Agent for my business operations.",
      "wa.website": "Hi Mas Roby, I'd like a website or landing page built for my business."
    }
  };

  const DATA_EN = {
    DEMOS: {
      kasir: {
        title: "POS & stock",
        subtitle: "Record sales, deduct stock, and issue receipts from the cashier's phone.",
        group: "Stock & operations",
        points: [
          "Fast checkout from a phone or tablet POS.",
          "Inventory updates automatically on every saved receipt.",
          "Daily revenue summaries and receipts stay organized."
        ]
      },
      "stok-opname": {
        title: "Stock audit",
        subtitle: "Spot physical-vs-system discrepancies and unlogged stock exits.",
        group: "Stock & operations",
        points: [
          "Compare physical shelf counts directly against system records.",
          "Flag variances and missing items right away.",
          "Ready to export for warehouse review."
        ]
      },
      jastip: {
        title: "Personal shopper tracker",
        subtitle: "Orders by customer, shopping list by store, and remaining balances.",
        group: "Stock & operations",
        points: [
          "Group customer requests by store for faster shopping trips.",
          "Auto-calculate deposits, settlements, and open balances.",
          "Track every item from ordered to shipped."
        ]
      },
      "status-order": {
        title: "Order tracker per ticket",
        subtitle: "Overdue jobs and ready-for-pickup tickets, grouped by staff.",
        group: "Stock & operations",
        points: [
          "Track every ticket from intake to pickup.",
          "Highlight jobs approaching or past their promised deadline.",
          "Monitor workload across staff members."
        ]
      },
      inventory: {
        title: "Store & warehouse stock",
        subtitle: "Items that need restocking or branch transfers today.",
        group: "Stock & operations",
        points: [
          "Automatic low-stock alerts when items hit minimum levels.",
          "Monitor transfers between warehouse and retail branches.",
          "Auto-compiled supplier reorder list."
        ]
      },
      "tutup-toko": {
        title: "Store closing report",
        subtitle: "Cash drawer, closing checklist, and variance per outlet every night.",
        group: "Stock & operations",
        points: [
          "Standardized closing checklist completed by staff before lockup.",
          "Reconcile cash, QRIS, and bank transfers before shift handover.",
          "Instant nightly summary readable on the owner's phone."
        ]
      },
      booking: {
        title: "Booking & deposits",
        subtitle: "Schedules, down payments, and clear cancellation rules.",
        group: "Stock & operations",
        points: [
          "Conflict-free service calendar.",
          "Track deposit status and remaining customer balances.",
          "Automated reminders ahead of scheduled appointments."
        ]
      },
      "property-kpi": {
        title: "Boarding & rentals",
        subtitle: "Occupied rooms, vacant units, and overdue rent at a glance.",
        group: "Stock & operations",
        points: [
          "Live occupancy map of occupied vs ready-to-rent rooms.",
          "Tenant list showing upcoming and overdue rent.",
          "Automatic monthly rental income summary."
        ]
      },
      rental: {
        title: "Bilingual property leases",
        subtitle: "Rent arrears and contracts expiring soon.",
        group: "Stock & operations",
        points: [
          "Track unit lease status and upcoming renewal dates.",
          "Payment history and arrears log per tenant.",
          "Supports both Indonesian and English views."
        ]
      },
      kanban: {
        title: "Team project board",
        subtitle: "Overdue tasks and who is overloaded.",
        group: "Stock & operations",
        points: [
          "Status board (Queue, In Progress, Review, Done).",
          "Early warnings for tasks slipping past deadlines.",
          "See workload balance across team members."
        ]
      },
      coaching: {
        title: "Client progress tracker",
        subtitle: "Spot clients losing momentum before they drop off.",
        group: "Stock & operations",
        points: [
          "Track engagement and weekly milestones per client.",
          "Flag clients who need an immediate check-in.",
          "Keep session notes and follow-ups in one place."
        ]
      },
      "laporan-tim": {
        title: "Daily team report",
        subtitle: "Who has reported, who is below target, and notes per person.",
        group: "HR & payroll",
        points: [
          "Quick daily check-in form submitted from staff phones.",
          "Automatic summary of submitted vs missing reports.",
          "Compare daily output against targets."
        ]
      },
      payroll: {
        title: "Payroll, BPJS & income tax",
        subtitle: "Automated salary calculation, deductions, and payslips.",
        group: "HR & payroll",
        points: [
          "Auto-calculate base pay, overtime, allowances, and deductions.",
          "Structured BPJS and PPh 21 tax breakdown.",
          "Generate ready-to-share payslips per employee."
        ]
      },
      "hr-attrition": {
        title: "Employee turnover",
        subtitle: "Branches exceeding thresholds and retention risk signals.",
        group: "HR & payroll",
        points: [
          "Track turnover rates by branch or department.",
          "Early alerts when attrition crosses safe thresholds.",
          "Help HR plan retention with clear numbers."
        ]
      },
      happyhere: {
        title: "Employee activity portal",
        subtitle: "Company events, committees, budgets, and photo albums.",
        group: "HR & payroll",
        points: [
          "Centralized event schedule and committee roster.",
          "Transparent budget tracking for internal activities.",
          "Manage team requests and recaps in one place."
        ]
      },
      "sales-crm": {
        title: "Sales pipeline",
        subtitle: "Deals closing this month and deals stuck in follow-up.",
        group: "Sales & leads",
        points: [
          "Organize prospects from first contact to closing.",
          "Spotlight deals stalling too long in one stage.",
          "Estimate expected revenue from active pipeline."
        ]
      },
      commission: {
        title: "Sales team commission",
        subtitle: "Who hit target and the exact breakdown behind each payout.",
        group: "Sales & leads",
        points: [
          "Calculate commissions automatically from settled invoices.",
          "Clear visibility into targets and tier rates per rep.",
          "Eliminate manual calculation errors at month-end."
        ]
      },
      leads: {
        title: "Leads from every channel",
        subtitle: "WhatsApp, Instagram, and web inquiries in one unified list.",
        group: "Sales & leads",
        points: [
          "Combine incoming inquiries from all channels automatically.",
          "Assign follow-up ownership to admin or sales reps.",
          "Never miss or delay replying to warm prospects."
        ]
      },
      "website-usaha": {
        title: "Business website & landing page",
        subtitle: "Clean mobile-first business page with direct WhatsApp buttons.",
        group: "Sales & leads",
        points: [
          "Responsive layout tailored for phones and desktop, with direct WhatsApp inquiry buttons.",
          "Includes hero, featured products/services, gallery, location, hours, and FAQs.",
          "Includes foundational on-page SEO setup and help taking your site live online."
        ]
      },
      hpp: {
        title: "COGS & profit per product",
        subtitle: "When ingredient costs rise, channel margins update instantly.",
        group: "Cash & profit",
        points: [
          "Update raw material prices once and recalculate every SKU.",
          "Compare direct-sale margins vs marketplace commissions.",
          "Set healthy pricing with full visibility."
        ]
      },
      budget: {
        title: "Cash & budget tracker",
        subtitle: "Projected month-end cash and categories over budget.",
        group: "Cash & profit",
        points: [
          "Log inflows, outflows, and cash balance cleanly.",
          "Watch spending categories nearing or exceeding limits.",
          "Clear financial snapshots without waiting for month-end."
        ]
      },
      "laporan-keuangan": {
        title: "Automated financial statements in Excel",
        subtitle: "Log transactions once; Profit & Loss and cash flow calculate automatically.",
        group: "Cash & profit",
        points: [
          "Record cash inflows or outflows once to update Profit & Loss, Cash Flow, and Owner Summary.",
          "Capital injections, business loans, and receivable payments stay out of operating revenue.",
          "Track running cash balance plus due receivables and supplier bills in one workbook."
        ]
      },
      "root-cause": {
        title: "Why revenue dropped",
        subtitle: "See which branch, segment, or channel drove the dip.",
        group: "Reports & dashboards",
        points: [
          "Break down revenue shifts by branch, SKU, and channel.",
          "Pinpoint the biggest drop without digging through dozens of files.",
          "Actionable starting point for quick fixes."
        ]
      },
      trend: {
        title: "Revenue forecast",
        subtitle: "Next month's projected sales plus seasonal peaks.",
        group: "Reports & dashboards",
        points: [
          "Read seasonal patterns from historical sales data.",
          "Prepare stock and staffing ahead of peak promos.",
          "Easy-to-read weekly trend visualization."
        ]
      },
      "dash-ads": {
        title: "Ad dashboard: what pays back",
        subtitle: "Simulated Looker Studio / Sheets ROAS & ad spend tracker.",
        group: "Reports & dashboards",
        points: [
          "Connect ad spend directly with actual sales outcomes.",
          "Spot profitable campaigns vs wasted spend.",
          "Can be built on Google Sheets or Looker Studio."
        ]
      },
      "dash-prod": {
        title: "Which products actually profit",
        subtitle: "Simulated net-margin analysis across products & channels.",
        group: "Reports & dashboards",
        points: [
          "Rank products by sales volume vs true net profit.",
          "Catch best-sellers that silently carry razor-thin margins.",
          "Clean overview for smarter stock decisions."
        ]
      },
      "dash-mrr": {
        title: "Subscriptions: MRR & churn",
        subtitle: "Simulated recurring revenue and retention tracker.",
        group: "Reports & dashboards",
        points: [
          "Monitor new signups, renewals, and cancellations.",
          "Track monthly recurring revenue growth effortlessly.",
          "Built for service and membership businesses."
        ]
      },
      "app-clean": {
        title: "100K messy rows cleaned up",
        subtitle: "Simulated automated data cleaning and consolidation.",
        group: "Reports & dashboards",
        points: [
          "Standardize inconsistent dates, casing, and duplicates.",
          "Merge scattered raw exports into one trusted master sheet.",
          "Ready to power automated reports and dashboards."
        ]
      },
      "ai-agent": {
        title: "AI Agent for Business Operations",
        subtitle: "An AI assistant connected to your business data. Just command via chat.",
        group: "AI & automation",
        points: [
          "Connects with WhatsApp, Telegram, Slack, Microsoft Teams, Email, private databases, spreadsheets, Google Drive, Google Calendar, plus POS, ERP, accounting, and marketplaces (based on available API access).",
          "Handles stock checks, order logging, daily recaps, invoice reminders, maintenance schedules, and unit breakdown reports.",
          "Dedicated server and database per business, authorized access only, and approval gates for critical actions."
        ]
      },
      ai: {
        title: "AI chat & call assistant",
        subtitle: "Checks live business data first before replying to customers.",
        group: "AI & automation",
        points: [
          "Answers FAQs and checks live stock or schedule availability.",
          "Captures customer requests and bookings automatically.",
          "Forwards structured task summaries directly to your team."
        ]
      }
    },
    PROJECTS: {
      hris: {
        badge: "Sample project · Web App",
        title: "HRIS: GPS check-in to payslips",
        subtitle: "Attendance, leave, and overtime flow straight into monthly payslips.",
        problem: "Attendance, leave, and overtime were tracked across scattered files, making monthly payroll slow and error-prone.",
        solution: "A location-aware web check-in system linked directly to overtime summaries, BPJS/tax deductions, and automated payslip generation.",
        deliverables: [
          "Mobile check-in & leave request form for staff",
          "Automated attendance and overtime rollup per pay period",
          "One-click salary calculation and PDF payslip export"
        ]
      },
      "sales-app": {
        badge: "Sample project · Field App",
        title: "Field sales team app",
        subtitle: "Track visits, orders, and KPIs per sales rep in one view.",
        problem: "Field visits were logged inconsistently, leaving owners blind to daily rep activity, revenue, and KPIs.",
        solution: "A mobile-friendly check-in and order capture app paired with a live target tracker per rep.",
        deliverables: [
          "Mobile visit logs and prospect status updates",
          "On-site orders synced straight to sales summaries",
          "Live target & estimated commission tracking per rep"
        ]
      },
      "owner-dash": {
        badge: "Sample project · Dashboard",
        title: "Owner dashboard & invoice alerts",
        subtitle: "Revenue, overdue receivables, and collection priorities at a glance.",
        problem: "Sales records lived in separate spreadsheets and overdue invoices were often noticed too late.",
        solution: "An executive dashboard combining daily sales, aging receivables, and prioritized collection alerts.",
        deliverables: [
          "Automated consolidation of transactions into a daily view",
          "Upcoming and overdue invoice tracker",
          "Automated reminders via WhatsApp or email"
        ]
      },
      "customer-app": {
        badge: "Sample project · Portal",
        title: "B2B customer self-service portal",
        subtitle: "Buyers check order status, delivery notes, and invoices from their phone.",
        problem: "Customers constantly messaged admin one by one asking for order updates, shipping docs, and invoices.",
        solution: "A self-service portal where buyers look up order progress, delivery status, and invoices in real time.",
        deliverables: [
          "Order status lookup by transaction number",
          "Up-to-date invoice list and payment status",
          "Major reduction in repetitive admin chat inquiries"
        ]
      },
      "app-pm": {
        badge: "Sample project · Management",
        title: "Project & team workload board",
        subtitle: "Spot overdue tasks and workload capacity across the team.",
        problem: "Managers lacked clear visibility into who owned which task and which deliverables were slipping.",
        solution: "A central project board showing task status, due dates, and workload per team member.",
        deliverables: [
          "Unified list and board progress views per project",
          "Automatic highlights on overdue deliverables",
          "Team workload summary per person"
        ]
      },
      "ai-telepon": {
        badge: "Sample project · AI & Workflow",
        title: "AI assistant for calls & service bookings",
        subtitle: "Capture requests & bookings automatically and route jobs to your team.",
        problem: "After-hours calls and messages were missed, or staff spent hours answering the same booking questions.",
        solution: "An AI workflow that replies using live service data, logs bookings, and forwards job briefs to the team.",
        deliverables: [
          "Automated capture of booking details and customer needs",
          "Connected to team availability schedules",
          "Instant job summaries sent to your team group"
        ]
      },
      "old-support": {
        badge: "Sample project · AI & Data",
        title: "Data-grounded customer support assistant",
        subtitle: "Verifies live stock and order status before replying to buyers.",
        problem: "Generic auto-replies risk giving wrong pricing or stock answers because they never check live records.",
        solution: "An assistant flow that reads master inventory and order tables first before drafting any reply.",
        deliverables: [
          "Live stock and order verification against source sheets",
          "Rule validation before replies are sent",
          "Clean escalation to human admin for edge cases"
        ]
      },
      "old-sync": {
        badge: "Sample project · Automation",
        title: "Loss-proof online store order sync",
        subtitle: "Automated verification so no incoming order gets dropped.",
        problem: "High order volume or network hiccups caused some marketplace orders to silently fail syncing.",
        solution: "A resilient sync pipeline with reconciliation checks and instant failure alerts.",
        deliverables: [
          "Scheduled & real-time order ingestion",
          "Duplicate detection and order-count reconciliation",
          "Instant alert whenever a record fails validation"
        ]
      },
      "old-invoice": {
        badge: "Sample project · Documents",
        title: "Automated supplier invoice reader",
        subtitle: "Extract PDF invoices and flag duplicate billings automatically.",
        problem: "PDF supplier invoices had to be retyped manually into accounting, risking typos and duplicate payments.",
        solution: "Automated extraction of line items and totals with duplicate invoice-number checks straight into ledgers.",
        deliverables: [
          "Item, tax, and total extraction from supplier PDFs",
          "Automatic duplicate invoice number detection",
          "Clean entry straight into bookkeeping sheets"
        ]
      },
      "old-report": {
        badge: "Sample project · Reports",
        title: "Validated automated weekly reports",
        subtitle: "Compile weekly updates automatically with built-in sanity checks.",
        problem: "Building weekly management reports manually took hours and wrong figures could slip through.",
        solution: "Scheduled report generation with automated consistency checks before delivery.",
        deliverables: [
          "Automated weekly compilation on schedule",
          "Anomaly checks before reports are distributed",
          "Readable layout for both mobile and desktop"
        ]
      }
    },
    BUSINESSES: {
      "biz-fnb": {
        title: "F&B",
        sub: "Cafes, restaurants, catering",
        lead: "Sample workflows for F&B businesses to keep ingredients, POS sales, and nightly store closing tidy.",
        waText: "Hi Mas Roby, I run an F&B business (cafe/restaurant/catering) and would like to discuss automating our operations."
      },
      "biz-toko": {
        title: "Retail & stores",
        sub: "Minimarkets, hardware & retail shops",
        lead: "Track POS checkout, stock audit variances, supplier reorders, and daily cash summaries.",
        waText: "Hi Mas Roby, I run a retail store and would like to discuss stock and sales automation."
      },
      "biz-online": {
        title: "Online shop",
        sub: "Marketplaces, TikTok Shop, Instagram",
        lead: "Unify orders from every channel, track net profit per SKU, and see which ads actually pay back.",
        waText: "Hi Mas Roby, I run an online shop and want to discuss order consolidation and profit tracking."
      },
      "biz-jasa": {
        title: "Services & booking",
        sub: "Salons, studios, laundry, clinics, workshops",
        lead: "Organize appointment slots, per-ticket job status, customer reminders, and daily staff reports.",
        waText: "Hi Mas Roby, I run a service business and want to discuss booking, tickets, and customer reminders."
      },
      "biz-distributor": {
        title: "Wholesale",
        sub: "Distributors & field sales teams",
        lead: "Monitor your sales pipeline, automate rep commissions, manage warehouse stock, and track budgets.",
        waText: "Hi Mas Roby, I run a distribution business and want to discuss sales tracking, warehouse stock, and reports."
      },
      "biz-kos": {
        title: "Boarding & rentals",
        sub: "Boarding houses, rentals, leased units",
        lead: "View occupied vs vacant rooms, catch overdue rent, and log cash flow and unit maintenance.",
        waText: "Hi Mas Roby, I manage rental properties and would like to discuss automated rent and billing tracking."
      },
      "biz-kantor": {
        title: "Office & teams",
        sub: "Companies & 10+ person teams",
        lead: "Streamline attendance, payroll & BPJS calculations, daily staff reports, project boards, and budgets.",
        waText: "Hi Mas Roby, I manage an office team and would like to discuss HR and team reporting automation."
      }
    }
  };

  function detectInitialLang() {
    const params = new URLSearchParams(location.search);
    const q = params.get("lang");
    if (q === "en" || q === "id") return q;
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === "en" || saved === "id") return saved;
    } catch (_) {}
    return "id";
  }

  let currentLang = detectInitialLang();

  function getLang() {
    return currentLang;
  }

  function t(key) {
    return (UI[currentLang] && UI[currentLang][key]) || UI.id[key] || key;
  }

  function localizeImg(path) {
    if (!path || !path.includes("./assets/img/")) return path;
    const isPreview = path.includes("screen-") || path.includes("card-") || path.includes("hero-");
    if (!isPreview) return path;
    const clean = path.replace("./assets/img/en/", "./assets/img/");
    return currentLang === "en" ? clean.replace("./assets/img/", "./assets/img/en/") : clean;
  }

  function getDemo(key) {
    const base = App.DEMOS[key];
    if (!base) return null;
    const tr = currentLang === "en" ? DATA_EN.DEMOS[key] : null;
    return {
      ...base,
      ...(tr || {}),
      img: localizeImg(base.img)
    };
  }

  function getProject(key) {
    const base = App.PROJECTS[key];
    if (!base) return null;
    const tr = currentLang === "en" ? DATA_EN.PROJECTS[key] : null;
    return {
      ...base,
      ...(tr || {}),
      img: localizeImg(base.img)
    };
  }

  function getBusiness(key) {
    const base = App.BUSINESSES[key];
    if (!base) return null;
    const tr = currentLang === "en" ? DATA_EN.BUSINESSES[key] : null;
    return {
      ...base,
      ...(tr || {})
    };
  }

  function applyTranslations() {
    document.documentElement.setAttribute("lang", currentLang);

    const isDemoPage = Boolean(document.getElementById("demo-root"));
    document.title = t(isDemoPage ? "meta.demoTitle" : "meta.title");

    const setMeta = (sel, val) => {
      const el = document.querySelector(sel);
      if (el && val) el.setAttribute("content", val);
    };
    setMeta('meta[name="description"]', t(isDemoPage ? "meta.demoDesc" : "meta.desc"));
    setMeta('meta[property="og:title"]', t("meta.title"));
    setMeta('meta[property="og:description"]', t("meta.desc"));
    setMeta('meta[property="og:locale"]', currentLang === "en" ? "en_US" : "id_ID");
    setMeta('meta[name="twitter:title"]', t("meta.title"));
    setMeta('meta[name="twitter:description"]', t("meta.desc"));

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      el.textContent = t(el.getAttribute("data-i18n"));
    });

    document.querySelectorAll("[data-i18n-html]").forEach((el) => {
      el.innerHTML = t(el.getAttribute("data-i18n-html"));
    });

    document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
      el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
    });

    document.querySelectorAll("[data-i18n-alt]").forEach((el) => {
      el.setAttribute("alt", t(el.getAttribute("data-i18n-alt")));
    });

    document.querySelectorAll("[data-i18n-wa]").forEach((el) => {
      const msgKey = el.getAttribute("data-i18n-wa");
      if (msgKey === "default") {
        el.setAttribute("href", App.waUrl(t("wa.default")));
      } else if (msgKey === "ai-agent") {
        el.setAttribute("href", App.waUrl(t("wa.aiAgent")));
      } else if (msgKey.startsWith("biz-")) {
        const biz = getBusiness(msgKey);
        if (biz) el.setAttribute("href", App.waUrl(biz.waText));
      }
    });

    // Dynamic cards in index.html (finder, catalog, mobile lists, project cards, quiz options)
    document.querySelectorAll("[data-demo]").forEach((el) => {
      const d = getDemo(el.getAttribute("data-demo"));
      if (!d) return;
      const b = el.querySelector(".tx b, b");
      const small = el.querySelector(".tx small, small");
      if (b && el.matches(".fd-card, .cat-r, .a-li")) b.textContent = d.title;
      if (small && el.matches(".fd-card, .cat-r, .a-li")) small.textContent = d.subtitle;
      if (el.hasAttribute("data-poster")) {
        el.setAttribute("data-poster", d.img);
      }
    });

    document.querySelectorAll("[data-case]").forEach((el) => {
      const key = el.getAttribute("data-case");
      if (key.startsWith("biz-")) return;
      const p = getProject(key);
      if (!p) return;
      const b = el.querySelector(".tx b, .txt b");
      const small = el.querySelector(".tx small, .txt p");
      const label = el.querySelector(".txt .label");
      if (b) b.textContent = p.title;
      if (small) small.textContent = p.subtitle || p.problem;
      if (label) label.textContent = p.badge;
      if (el.hasAttribute("data-poster")) {
        el.setAttribute("data-poster", p.img);
      }
    });

    // Localize all preview SVG imgs
    document.querySelectorAll('img[src*="./assets/img/"]').forEach((img) => {
      const next = localizeImg(img.getAttribute("src"));
      if (next !== img.getAttribute("src")) img.setAttribute("src", next);
    });

    // Update finder active preview phone & caption
    const activeCard = document.querySelector(".fd-panel:not([hidden]) .fd-card.on");
    if (activeCard) {
      const capB = document.querySelector(".fd-cap b");
      const shot = document.querySelector(".fd-phone img");
      if (capB) capB.textContent = activeCard.querySelector("b")?.textContent || "";
      if (shot && activeCard.dataset.poster) shot.src = activeCard.dataset.poster;
    }

    // Update quiz option data-l attributes so WhatsApp summary uses active language
    document.querySelectorAll(".quiz [data-q]").forEach((btn) => {
      const span = btn.querySelector("[data-i18n]");
      const key = btn.getAttribute("data-i18n") || (span ? span.getAttribute("data-i18n") : "");
      if (key) {
        btn.setAttribute("data-l", t(key));
      } else {
        const text = btn.textContent.trim();
        if (text) btn.setAttribute("data-l", text);
      }
    });

    // Sync demo links with current lang
    const backLink = document.querySelector(".demo-back");
    if (backLink) {
      backLink.setAttribute("href", currentLang === "en" ? "./index.html?lang=en" : "./index.html");
    }
    document.querySelectorAll('a[href^="./demo.html?app="]').forEach((a) => {
      const base = a.getAttribute("href").replace(/&lang=(en|id)/g, "");
      a.setAttribute("href", currentLang === "en" ? `${base}&lang=en` : base);
    });

    // Sync language buttons
    document.querySelectorAll(".lang-switch button[data-lang]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.getAttribute("data-lang") === currentLang));
    });
  }

  function setLang(next) {
    if (next !== "id" && next !== "en") return;
    currentLang = next;
    try {
      localStorage.setItem(STORAGE_KEY, currentLang);
    } catch (_) {}

    if (history.replaceState) {
      const url = new URL(location.href);
      if (currentLang === "en") url.searchParams.set("lang", "en");
      else url.searchParams.delete("lang");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    }

    applyTranslations();
    document.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: currentLang } }));
  }

  function bindLangSwitches() {
    document.addEventListener("click", (e) => {
      const btn = e.target.closest(".lang-switch button[data-lang]");
      if (!btn) return;
      const next = btn.getAttribute("data-lang");
      if (next && next !== currentLang) setLang(next);
    });
  }

  App.i18n = {
    getLang,
    setLang,
    t,
    localizeImg,
    getDemo,
    getProject,
    getBusiness,
    applyTranslations
  };

  bindLangSwitches();
  applyTranslations();
})();
