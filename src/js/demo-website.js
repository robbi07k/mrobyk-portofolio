(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { OWNER, waUrl, i18n } = App;

  const isEn = () => Boolean(i18n && i18n.getLang() === "en");
  const tx = (idText, enText) => (isEn() ? enText : idText);

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const THEMES = [
    { key: "blue", id: "Biru Cobalt", en: "Cobalt Blue", color: "#2563eb", soft: "#eff6ff", dark: "#1e3a8a" },
    { key: "emerald", id: "Hijau Zamrud", en: "Emerald Green", color: "#0d7468", soft: "#ecfdf5", dark: "#064e3b" },
    { key: "terracotta", id: "Terracotta", en: "Warm Terracotta", color: "#c2410c", soft: "#fff7ed", dark: "#7c2d12" },
    { key: "violet", id: "Ungu Royal", en: "Royal Violet", color: "#6d28d9", soft: "#f5f3ff", dark: "#4c1d95" }
  ];

  // Fictitious example businesses (NO prices, NO fake testimonials, NO client counts)
  const SITES = {
    cafe: {
      tabId: "Kafe",
      tabEn: "Cafe",
      brand: "Kopi Senja Nusantara",
      heroTagId: "Kafe & Slow Bar · Buka Tiap Hari",
      heroTagEn: "Cafe & Slow Bar · Open Daily",
      heroTitleId: "Kopi segar seduh harian & ruang kerja nyaman.",
      heroTitleEn: "Freshly brewed daily coffee & cozy workspace.",
      heroSubId: "Pesan minuman kemasan botol, reservasi meja meeting kecil, atau tanya menu musiman langsung lewat WhatsApp.",
      heroSubEn: "Order bottled coffee packs, reserve small meeting tables, or ask about seasonal drinks right via WhatsApp.",
      ctaId: "Tanya Menu & Reservasi (Simulasi)",
      ctaEn: "Ask Menu & Reserve (Simulated)",
      itemsTitleId: "Produk & Layanan Unggulan",
      itemsTitleEn: "Featured Drinks & Services",
      items: [
        { nameId: "Kopi Susu Gula Aren Botol 1L", nameEn: "1L Iced Palm Sugar Latte Bottle", descId: "Siap stok harian untuk acara kantor & keluarga", descEn: "Freshly bottled daily for office and family gatherings" },
        { nameId: "Espresso & Manual Brew Bar", nameEn: "Espresso & Manual Brew Bar", descId: "Pilihan biji arabika lokal sangrai rutin tiap pekan", descEn: "Weekly roasted single-origin beans available in-store" },
        { nameId: "Paket Snack & Pastry Pagi", nameEn: "Morning Pastry Bundles", descId: "Croissant panggang hangat bersama pilihan kopi hitam/susu", descEn: "Fresh-baked croissants paired with hot or iced coffee" }
      ],
      gallery: [
        { labelId: "Area Kerja Tenang + Wi-Fi", labelEn: "Quiet Work Corner + Wi-Fi", icon: "M4 6h16v10H4zM2 20h20" },
        { labelId: "Bar Seduh Kopi Harian", labelEn: "Daily Brew Counter", icon: "M5 8h11v6a5 5 0 0 1-5 5h-1a5 5 0 0 1-5-5Z" },
        { labelId: "Kemasan Botol Siap Kirim", labelEn: "Ready-to-Ship Bottles", icon: "M8 3h8v4l2 3v11H6V10l2-3Z" }
      ],
      locAddressId: "Jl. Melati No. 14, Kemang Selatan",
      locAddressEn: "14 Melati St, South Kemang",
      locHoursId: "Setiap hari · 08.00 – 22.00 WIB",
      locHoursEn: "Daily · 08:00 AM – 10:00 PM",
      faqs: [
        { qId: "Apakah bisa pesan kopi botol untuk rapat kantor?", qEn: "Can we pre-order coffee bottles for office meetings?", aId: "Bisa, cukup konfirmasi H-1 melalui tombol WhatsApp agar jadwal antar disiapkan.", aEn: "Yes, message us a day ahead via WhatsApp so delivery is scheduled smoothly." },
        { qId: "Apakah tersedia colokan & Wi-Fi untuk kerja?", qEn: "Are power outlets and Wi-Fi available?", aId: "Tersedia di hampir seluruh meja indoor dengan ruang tenang di lantai 2.", aEn: "Available at most indoor tables, plus a quiet floor upstairs." }
      ]
    },
    toko: {
      tabId: "Toko",
      tabEn: "Shop",
      brand: "Toko Segar Harapan",
      heroTagId: "Kebutuhan Harian & Dapur · Kirim Hari yang Sama",
      heroTagEn: "Daily Groceries & Kitchen Needs · Same-Day Local Drop",
      heroTitleId: "Belanja kebutuhan rumah & dapur tanpa antre.",
      heroTitleEn: "Everyday home and kitchen essentials without the queue.",
      heroSubId: "Cek ketersediaan sembako, sayur segar, dan kirim daftar belanja langsung ke admin toko lewat WhatsApp.",
      heroSubEn: "Check pantry staples, fresh produce, and send your shopping list to our store admin on WhatsApp.",
      ctaId: "Kirim Daftar Belanja (Simulasi)",
      ctaEn: "Send Shopping List (Simulated)",
      itemsTitleId: "Kategori Produk Toko",
      itemsTitleEn: "Store Product Categories",
      items: [
        { nameId: "Beras, Minyak & Sembako Harian", nameEn: "Rice, Oil & Daily Pantry", descId: "Kemasan ecer dan dus siap antar ke rumah tangga atau warung", descEn: "Retail packs and bulk cartons ready for home or stall delivery" },
        { nameId: "Sayur & Buah Segar Pagi", nameEn: "Morning Fresh Produce", descId: "Pasokan masuk setiap pagi dengan sortir kualitas rapi", descEn: "Fresh arrivals sorted every morning for crisp quality" },
        { nameId: "Kebutuhan Kebersihan & Rumah", nameEn: "Home & Cleaning Supplies", descId: "Deterjen, tisu, sabun cuci, hingga perlengkapan dapur", descEn: "Detergents, tissues, dish care, and kitchen supplies" }
      ],
      gallery: [
        { labelId: "Rak Sembako Tertata Rapi", labelEn: "Organized Pantry Aisles", icon: "M4 5h16M4 12h16M4 19h16" },
        { labelId: "Packing Pesanan Antar", labelEn: "Local Delivery Packing", icon: "m12 3 8 4.5v9L12 21l-8-4.5v-9Z" },
        { labelId: "Etalase Produk Segar", labelEn: "Fresh Produce Display", icon: "M5 8h14l-1 12H6Z" }
      ],
      locAddressId: "Ruko Taman Harapan Blok C2, Bekasi",
      locAddressEn: "C2 Taman Harapan Shophouse, Bekasi",
      locHoursId: "Setiap hari · 07.00 – 21.00 WIB",
      locHoursEn: "Daily · 07:00 AM – 09:00 PM",
      faqs: [
        { qId: "Bagaimana cara pesan untuk diantar ke rumah?", qEn: "How do I place a home delivery order?", aId: "Ketuk tombol WhatsApp lalu kirim daftar belanja; staf kami konfirmasi ketersediaan stok.", aEn: "Tap WhatsApp and send your list; our staff confirms availability right away." },
        { qId: "Apakah melayani pembelian grosir untuk acara?", qEn: "Do you handle bulk orders for community events?", aId: "Ya, kami melayani paket sembako atau pengadaan kebutuhan acara dengan jadwal ambil fleksibel.", aEn: "Yes, bulk packs for events can be scheduled for pickup or local delivery." }
      ]
    },
    salon: {
      tabId: "Salon",
      tabEn: "Salon",
      brand: "Salon Cantik Kirana",
      heroTagId: "Perawatan Rambut & Kecantikan · Reservasi Slot",
      heroTagEn: "Hair & Beauty Studio · Appointment Slots",
      heroTitleId: "Perawatan rambut & wajah tenang sesuai jadwal pilihan Anda.",
      heroTitleEn: "Relaxing hair and beauty care booked around your schedule.",
      heroSubId: "Lihat daftar layanan lengkap, pilih jam kunjungan tanpa menunggu lama, dan konsultasi perawatan lewat WhatsApp.",
      heroSubEn: "Browse treatments, reserve your time slot without waiting, and consult with our stylists on WhatsApp.",
      ctaId: "Booking Jadwal (Simulasi)",
      ctaEn: "Book Appointment (Simulated)",
      itemsTitleId: "Layanan Perawatan",
      itemsTitleEn: "Signature Treatments",
      items: [
        { nameId: "Potong Rambut, Styling & Blow", nameEn: "Haircut, Styling & Blowout", descId: "Konsultasi bentuk wajah sebelum pemotongan bersama stylist", descEn: "Face-shape consultation with an experienced stylist" },
        { nameId: "Creambath & Hair Spa Relaksasi", nameEn: "Creambath & Hair Spa", descId: "Nutrisi akar hingga ujung rambut di ruang perawatan tenang", descEn: "Nourishing scalp and hair treatment in a calm lounge" },
        { nameId: "Manicure, Pedicure & Nail Art", nameEn: "Manicure, Pedicure & Nail Care", descId: "Alat disterilkan rutin setelah setiap pelanggan", descEn: "Sanitized tools prepared fresh for every appointment" }
      ],
      gallery: [
        { labelId: "Ruang Styling Nyaman", labelEn: "Bright Styling Stations", icon: "M12 3v18M5 8h14M7 16h10" },
        { labelId: "Area Hair Spa Privat", labelEn: "Private Hair Spa Area", icon: "M4 12a8 8 0 0 1 16 0v6H4Z" },
        { labelId: "Sudut Perawatan Kuku", labelEn: "Nail Care Corner", icon: "M12 3.5 14 9l5.5 2-5.5 2L12 18.5 10 13l-5.5-2L10 9Z" }
      ],
      locAddressId: "Jl. Cendana No. 28, Bandung Wetan",
      locAddressEn: "28 Cendana St, Central Bandung",
      locHoursId: "Selasa – Minggu · 09.30 – 20.00 WIB",
      locHoursEn: "Tue – Sun · 09:30 AM – 08:00 PM",
      faqs: [
        { qId: "Apakah perlu reservasi sebelum datang?", qEn: "Do I need an appointment before visiting?", aId: "Disarankan booking slot lebih dulu lewat WhatsApp agar langsung dilayani saat tiba.", aEn: "Advance booking via WhatsApp is recommended so your chair is ready when you arrive." },
        { qId: "Bisakah memilih stylist yang sama?", qEn: "Can I request a specific stylist?", aId: "Bisa, cukup tulis nama stylist saat mengirim permintaan jadwal.", aEn: "Yes, simply mention your preferred stylist when booking your slot." }
      ]
    },
    kos: {
      tabId: "Kos",
      tabEn: "Boarding",
      brand: "Kos Melati Residence",
      heroTagId: "Hunian Nyaman Dekat Area Kampus & Perkantoran",
      heroTagEn: "Comfortable Stay Near Campus & Office Hub",
      heroTitleId: "Kamar bersih, tenang, dan siap huni dengan fasilitas lengkap.",
      heroTitleEn: "Clean, quiet, move-in ready rooms with complete amenities.",
      heroSubId: "Cek tipe kamar tersedia, lihat daftar fasilitas, dan jadwalkan survei lokasi langsung melalui WhatsApp pengelola.",
      heroSubEn: "Explore room types, review included amenities, and book a quick on-site tour with our manager via WhatsApp.",
      ctaId: "Jadwalkan Survei (Simulasi)",
      ctaEn: "Schedule a Tour (Simulated)",
      itemsTitleId: "Tipe Kamar & Fasilitas",
      itemsTitleEn: "Room Options & Amenities",
      items: [
        { nameId: "Kamar Standard + Kamar Mandi Dalam", nameEn: "Standard Room + Ensuite Bath", descId: "Sudah termasuk tempat tidur, lemari, meja belajar, dan Wi-Fi", descEn: "Furnished with bed, wardrobe, study desk, and Wi-Fi" },
        { nameId: "Kamar Deluxe AC + Jendela Luar", nameEn: "Deluxe AC Room + Street View", descId: "Sirkulasi cahaya alami, AC terawat, dan akses kunci pintar", descEn: "Natural daylight, serviced AC, and smart access lock" },
        { nameId: "Area Bersama: Dapur & Parkir Aman", nameEn: "Shared Kitchen & Secure Parking", descId: "Kulkas bersama, dispenser air minum, serta CCTV 24 jam", descEn: "Shared fridge, drinking water station, and 24h CCTV" }
      ],
      gallery: [
        { labelId: "Interior Kamar Rapi & Terang", labelEn: "Bright Furnished Interior", icon: "M3 10h18v9H3zM7 10V6h10v4" },
        { labelId: "Dapur & Ruang Makan Bersama", labelEn: "Shared Kitchen & Lounge", icon: "M4 5h16M4 11h16M8 17h8" },
        { labelId: "Parkir Motor & Akses Gerbang", labelEn: "Covered Bike & Gate Access", icon: "M5 20V5h8v15M13 10h6v10" }
      ],
      locAddressId: "Gg. Melati III No. 9, Dekat Stasiun & Kampus",
      locAddressEn: "9 Melati III Lane, Near Station & Campus",
      locHoursId: "Jadwal survei · 09.00 – 17.00 WIB",
      locHoursEn: "Viewing hours · 09:00 AM – 05:00 PM",
      faqs: [
        { qId: "Apakah boleh survei kamar dulu sebelum pindah?", qEn: "Can I tour the room before moving in?", aId: "Tentu, silakan jadwalkan kunjungan survei lewat tombol WhatsApp di halaman ini.", aEn: "Certainly, schedule a quick viewing window via the WhatsApp button here." },
        { qId: "Apakah tersedia parkir motor di dalam area kos?", qEn: "Is indoor motorbike parking available?", aId: "Ya, tersedia area parkir beratap dengan gerbang khusus penghuni.", aEn: "Yes, covered resident parking is included inside the gated courtyard." }
      ]
    }
  };

  function mountWebsiteDemo(container) {
    if (!container) return;

    let activeSite = "cafe";
    let viewMode = "mobile"; // mobile | desktop
    let themeKey = "blue";
    let simNotice = "";

    function draw() {
      const site = SITES[activeSite] || SITES.cafe;
      const theme = THEMES.find((t) => t.key === themeKey) || THEMES[0];
      const consultMsg = tx(
        "Halo Mas Roby, saya ingin dibuatkan website/landing page untuk usaha saya.",
        "Hi Mas Roby, I'd like a website or landing page built for my business."
      );
      const ownerWaHref = waUrl ? waUrl(consultMsg) : "https://wa.me/6281348934399";

      container.innerHTML = `
        <div class="web-demo" role="region" aria-label="${tx("Contoh desain website usaha", "Sample business website showcase")}">
          <div class="web-toolbar">
            <div class="web-toolbar__left">
              <span class="inv-sim-badge">${tx("Contoh desain", "Sample design")}</span>
              <div class="web-tabs" role="group" aria-label="${tx("Pilih jenis usaha contoh", "Select sample business")}">
                ${Object.entries(SITES)
                  .map(
                    ([k, s]) => `<button type="button" class="inv-pill" data-ws-site="${k}" aria-pressed="${activeSite === k}">${tx(s.tabId, s.tabEn)}</button>`
                  )
                  .join("")}
              </div>
            </div>

            <div class="web-toolbar__right">
              <div class="web-vp-switch" role="group" aria-label="${tx("Ganti tampilan HP dan desktop", "Switch mobile and desktop view")}">
                <button type="button" class="inv-pill" data-ws-vp="mobile" aria-pressed="${viewMode === "mobile"}">${tx("Tampilan HP", "Mobile")}</button>
                <button type="button" class="inv-pill" data-ws-vp="desktop" aria-pressed="${viewMode === "desktop"}">${tx("Tampilan Desktop", "Desktop")}</button>
              </div>
              <div class="web-swatches" role="group" aria-label="${tx("Pilih warna tema", "Choose theme color")}">
                ${THEMES.map(
                  (t) =>
                    `<button type="button" class="web-swatch ${themeKey === t.key ? "is-on" : ""}" data-ws-color="${t.key}" style="--sw:${t.color}" title="${tx(t.id, t.en)}" aria-label="${tx(t.id, t.en)}" aria-pressed="${themeKey === t.key}"></button>`
                ).join("")}
              </div>
            </div>
          </div>

          <div class="web-stage ${viewMode === "mobile" ? "is-mobile" : "is-desktop"}">
            <div class="web-browser" style="--ws-accent:${theme.color};--ws-soft:${theme.soft};--ws-dark:${theme.dark}">
              <div class="web-chrome" aria-hidden="true">
                <span class="web-dots"><i></i><i></i><i></i></span>
                <span class="web-url">${esc(site.brand.toLowerCase().replace(/\s+/g, ""))}.contoh.id</span>
                <span class="web-mode-pill">${viewMode === "mobile" ? "390px" : "Desktop"}</span>
              </div>

              ${simNotice ? `<div class="web-sim-toast" role="status">${esc(simNotice)}</div>` : ""}

              <div class="web-site-body">
                <section class="web-hero">
                  <span class="web-hero-tag">${esc(tx(site.heroTagId, site.heroTagEn))}</span>
                  <h3>${esc(site.brand)}</h3>
                  <h4>${esc(tx(site.heroTitleId, site.heroTitleEn))}</h4>
                  <p>${esc(tx(site.heroSubId, site.heroSubEn))}</p>
                  <button type="button" class="web-hero-cta" data-ws-sim-wa>${esc(tx(site.ctaId, site.ctaEn))}</button>
                </section>

                <section class="web-sec">
                  <h5>${esc(tx(site.itemsTitleId, site.itemsTitleEn))}</h5>
                  <div class="web-card-grid">
                    ${site.items
                      .map(
                        (it) => `
                      <div class="web-item-card">
                        <b>${esc(tx(it.nameId, it.nameEn))}</b>
                        <p>${esc(tx(it.descId, it.descEn))}</p>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </section>

                <section class="web-sec">
                  <h5>${tx("Galeri", "Gallery")}</h5>
                  <div class="web-gal-grid">
                    ${site.gallery
                      .map(
                        (g) => `
                      <div class="web-gal-card">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${g.icon}"></path></svg>
                        <span>${esc(tx(g.labelId, g.labelEn))}</span>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </section>

                <section class="web-sec web-loc-faq">
                  <div class="web-loc-box">
                    <h5>${tx("Lokasi & Jam Buka", "Location & Hours")}</h5>
                    <p><b>${esc(tx(site.locAddressId, site.locAddressEn))}</b></p>
                    <small>${esc(tx(site.locHoursId, site.locHoursEn))}</small>
                    <button type="button" class="web-loc-wa" data-ws-sim-wa>${tx("Simulasi Chat WhatsApp", "Simulated WhatsApp Chat")}</button>
                  </div>
                  <div class="web-faq-box">
                    <h5>${tx("FAQ", "FAQ")}</h5>
                    ${site.faqs
                      .map(
                        (f) => `
                      <div class="web-faq-item">
                        <b>${esc(tx(f.qId, f.qEn))}</b>
                        <p>${esc(tx(f.aId, f.aEn))}</p>
                      </div>
                    `
                      )
                      .join("")}
                  </div>
                </section>
              </div>
            </div>
          </div>

          <!-- Ringkasan Cakupan & Ajakan Konsultasi (Di Luar Pratinjau) -->
          <div class="web-scope-card">
            <div class="web-scope-copy">
              <h4>${tx("Yang termasuk dalam pembuatan:", "Included in the build:")}</h4>
              <ul>
                <li>${tx("Desain responsif (rapi di HP & desktop)", "Responsive layout (clean on mobile & desktop)")}</li>
                <li>${tx("Form atau tombol langsung ke WhatsApp usaha", "Inquiry form or direct WhatsApp button")}</li>
                <li>${tx("SEO dasar (judul halaman, deskripsi & struktur rapi)", "Foundational on-page SEO (clean headings & metadata)")}</li>
                <li>${tx("Bantuan online-kan website sampai siap dibuka", "Assistance getting your site live online")}</li>
              </ul>
            </div>
            <a class="web-owner-wa" href="${esc(ownerWaHref)}" target="_blank" rel="noopener">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.25.69-1.45 1.33-2 1.38-.51.05-1.16.07-1.87-.12-.43-.13-.98-.32-1.69-.62-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"></path></svg>
              <span>${tx("Konsultasikan Website Usaha Anda", "Discuss Your Business Website")}</span>
            </a>
          </div>
        </div>
      `;

      container.querySelectorAll("[data-ws-site]").forEach((btn) =>
        btn.addEventListener("click", () => {
          activeSite = btn.getAttribute("data-ws-site");
          simNotice = "";
          draw();
        })
      );

      container.querySelectorAll("[data-ws-vp]").forEach((btn) =>
        btn.addEventListener("click", () => {
          viewMode = btn.getAttribute("data-ws-vp");
          simNotice = "";
          draw();
        })
      );

      container.querySelectorAll("[data-ws-color]").forEach((btn) =>
        btn.addEventListener("click", () => {
          themeKey = btn.getAttribute("data-ws-color");
          simNotice = "";
          draw();
        })
      );

      container.querySelectorAll("[data-ws-sim-wa]").forEach((btn) =>
        btn.addEventListener("click", () => {
          simNotice = tx(
            `Simulasi tombol WhatsApp di dalam pratinjau ${site.brand} — pada website asli langsung membuka chat ke nomor usaha Anda.`,
            `Simulated WhatsApp button inside ${site.brand} preview — on a live site this opens chat with your business number.`
          );
          draw();
        })
      );
    }

    container._redrawWebDemo = draw;
    draw();
  }

  document.addEventListener("portfolio:langchange", () => {
    document.querySelectorAll("[data-web-demo]").forEach((el) => {
      if (typeof el._redrawWebDemo === "function") el._redrawWebDemo();
    });
  });

  App.mountWebsiteDemo = mountWebsiteDemo;
})();
