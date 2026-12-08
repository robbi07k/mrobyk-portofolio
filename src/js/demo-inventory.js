(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { i18n } = App;

  const isEn = () => Boolean(i18n && i18n.getLang() === "en");
  const tx = (idText, enText) => (isEn() ? enText : idText);
  const rp = (n) => (isEn() ? "IDR " : "Rp ") + Math.round(Number(n) || 0).toLocaleString(isEn() ? "en-US" : "id-ID");

  function esc(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const LOCATIONS = [
    { key: "all", id: "Semua Lokasi", en: "All Locations" },
    { key: "gudang", id: "Gudang", en: "Warehouse" },
    { key: "cabangA", id: "Cabang A", en: "Branch A" },
    { key: "cabangB", id: "Cabang B", en: "Branch B" }
  ];

  // Consistent initial dataset across all 14 SKUs:
  // Total All-Location summary initially: 14 SKUs, 7 below min (4 Critical, 3 Low), 7 Healthy.
  // Hero SVG static phone matches: 7 Below Min, Cup 16oz = 120, Susu UHT = 48, Sirup Vanilla = 4.
  const INITIAL_ITEMS = [
    {
      id: "cup-16oz",
      sku: "SKU-001",
      nameId: "Kemasan Cup 16oz + Tutup",
      nameEn: "16oz Cups + Lids",
      unitId: "pcs",
      unitEn: "pcs",
      supplier: "PT Kemasan Jaya",
      unitCost: 850,
      stocks: { gudang: 70, cabangA: 28, cabangB: 22 }, // total 120 vs min 200 -> Kritis
      mins: { gudang: 110, cabangA: 50, cabangB: 40 },
      daily: { gudang: 12, cabangA: 7, cabangB: 5 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "out", qty: 18, noteId: "Penjualan shift pagi-sore", noteEn: "Morning-afternoon shift sales" },
        { date: "07 Des", dateEn: "Dec 07", loc: "gudang", type: "in", qty: 100, noteId: "Restock supplier PT Kemasan Jaya", noteEn: "Supplier restock PT Kemasan Jaya" },
        { date: "06 Des", dateEn: "Dec 06", loc: "cabangB", type: "out", qty: 15, noteId: "Pemakaian harian outlet", noteEn: "Daily outlet usage" }
      ]
    },
    {
      id: "susu-uht",
      sku: "SKU-002",
      nameId: "Susu UHT Full Cream",
      nameEn: "UHT Full Cream Milk",
      unitId: "liter",
      unitEn: "L",
      supplier: "CV Bahan Segar",
      unitCost: 19500,
      stocks: { gudang: 24, cabangA: 14, cabangB: 10 }, // total 48 vs min 30 -> Aman
      mins: { gudang: 14, cabangA: 8, cabangB: 8 },
      daily: { gudang: 4, cabangA: 2, cabangB: 2 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "gudang", type: "in", qty: 24, noteId: "Penerimaan PO #118", noteEn: "Received PO #118" },
        { date: "07 Des", dateEn: "Dec 07", loc: "cabangA", type: "out", qty: 6, noteId: "Pemakaian bar minuman", noteEn: "Beverage bar usage" }
      ]
    },
    {
      id: "sirup-vanilla",
      sku: "SKU-003",
      nameId: "Sirup Vanilla 750ml",
      nameEn: "Vanilla Syrup 750ml",
      unitId: "botol",
      unitEn: "btl",
      supplier: "PT Kopi & Sirup Nusantara",
      unitCost: 115000,
      stocks: { gudang: 2, cabangA: 1, cabangB: 1 }, // total 4 vs min 6 -> Menipis (4 > floor(6*0.65)=3)
      mins: { gudang: 2, cabangA: 2, cabangB: 2 },
      daily: { gudang: 0.4, cabangA: 0.3, cabangB: 0.3 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "out", qty: 1, noteId: "Buka botol baru bar A", noteEn: "Opened bottle at Branch A" },
        { date: "05 Des", dateEn: "Dec 05", loc: "gudang", type: "in", qty: 6, noteId: "Restock bulanan", noteEn: "Monthly restock" }
      ]
    },
    {
      id: "kopi-blend",
      sku: "SKU-004",
      nameId: "Biji Kopi House Blend",
      nameEn: "House Blend Coffee Beans",
      unitId: "kg",
      unitEn: "kg",
      supplier: "PT Kopi & Sirup Nusantara",
      unitCost: 185000,
      stocks: { gudang: 10, cabangA: 4, cabangB: 4 }, // total 18 vs min 12 -> Aman
      mins: { gudang: 6, cabangA: 3, cabangB: 3 },
      daily: { gudang: 1.5, cabangA: 1, cabangB: 1 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangB", type: "out", qty: 2, noteId: "Kirim ke grinder cabang B", noteEn: "Moved to Branch B grinder" },
        { date: "06 Des", dateEn: "Dec 06", loc: "gudang", type: "in", qty: 15, noteId: "Batch roasting #44", noteEn: "Roast batch #44" }
      ]
    },
    {
      id: "matcha-powder",
      sku: "SKU-005",
      nameId: "Bubuk Matcha Ceremonial",
      nameEn: "Ceremonial Matcha Powder",
      unitId: "pack",
      unitEn: "pack",
      supplier: "PT Kopi & Sirup Nusantara",
      unitCost: 145000,
      stocks: { gudang: 3, cabangA: 1, cabangB: 1 }, // total 5 vs min 10 -> Kritis
      mins: { gudang: 4, cabangA: 3, cabangB: 3 },
      daily: { gudang: 1, cabangA: 1, cabangB: 1 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "out", qty: 2, noteId: "Promo Matcha Latte", noteEn: "Matcha Latte promo" },
        { date: "04 Des", dateEn: "Dec 04", loc: "gudang", type: "in", qty: 8, noteId: "Restock mingguan", noteEn: "Weekly restock" }
      ]
    },
    {
      id: "gula-aren",
      sku: "SKU-006",
      nameId: "Gula Aren Cair 1L",
      nameEn: "Liquid Palm Sugar 1L",
      unitId: "botol",
      unitEn: "btl",
      supplier: "CV Bahan Segar",
      unitCost: 34000,
      stocks: { gudang: 8, cabangA: 3, cabangB: 2 }, // total 13 vs min 15 -> Menipis
      mins: { gudang: 7, cabangA: 4, cabangB: 4 },
      daily: { gudang: 1.5, cabangA: 1, cabangB: 1 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangB", type: "out", qty: 2, noteId: "Pemakaian menu kopi susu", noteEn: "Palm sugar latte usage" },
        { date: "05 Des", dateEn: "Dec 05", loc: "gudang", type: "in", qty: 12, noteId: "Pasokan CV Bahan Segar", noteEn: "Delivery from CV Bahan Segar" }
      ]
    },
    {
      id: "cokelat-bubuk",
      sku: "SKU-007",
      nameId: "Cokelat Bubuk Premium",
      nameEn: "Premium Cocoa Powder",
      unitId: "kg",
      unitEn: "kg",
      supplier: "PT Kopi & Sirup Nusantara",
      unitCost: 125000,
      stocks: { gudang: 6, cabangA: 3, cabangB: 3 }, // total 12 vs min 10 -> Aman
      mins: { gudang: 4, cabangA: 3, cabangB: 3 },
      daily: { gudang: 1, cabangA: 0.5, cabangB: 0.5 },
      history: [
        { date: "07 Des", dateEn: "Dec 07", loc: "cabangA", type: "out", qty: 1, noteId: "Pemakaian harian", noteEn: "Daily consumption" }
      ]
    },
    {
      id: "croissant",
      sku: "SKU-008",
      nameId: "Croissant Butter Frozen",
      nameEn: "Frozen Butter Croissant",
      unitId: "pcs",
      unitEn: "pcs",
      supplier: "UD Bakeri Sentosa",
      unitCost: 9500,
      stocks: { gudang: 18, cabangA: 6, cabangB: 6 }, // total 30 vs min 60 -> Kritis
      mins: { gudang: 30, cabangA: 15, cabangB: 15 },
      daily: { gudang: 6, cabangA: 4, cabangB: 4 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "out", qty: 14, noteId: "Display pastry pagi", noteEn: "Morning pastry batch" },
        { date: "06 Des", dateEn: "Dec 06", loc: "gudang", type: "in", qty: 40, noteId: "Restock UD Bakeri Sentosa", noteEn: "Restock UD Bakeri Sentosa" }
      ]
    },
    {
      id: "es-kristal",
      sku: "SKU-009",
      nameId: "Es Batu Kristal 10kg",
      nameEn: "Crystal Ice Bag 10kg",
      unitId: "sak",
      unitEn: "bag",
      supplier: "CV Bahan Segar",
      unitCost: 14000,
      stocks: { gudang: 14, cabangA: 9, cabangB: 7 }, // total 30 vs min 20 -> Aman
      mins: { gudang: 8, cabangA: 6, cabangB: 6 },
      daily: { gudang: 4, cabangA: 3, cabangB: 3 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "in", qty: 10, noteId: "Pengiriman pagi", noteEn: "Morning ice drop" }
      ]
    },
    {
      id: "sedotan-steril",
      sku: "SKU-010",
      nameId: "Sedotan Kertas Steril",
      nameEn: "Wrapped Paper Straws",
      unitId: "pack",
      unitEn: "pack",
      supplier: "PT Kemasan Jaya",
      unitCost: 18000,
      stocks: { gudang: 12, cabangA: 6, cabangB: 6 }, // total 24 vs min 18 -> Aman
      mins: { gudang: 8, cabangA: 5, cabangB: 5 },
      daily: { gudang: 2, cabangA: 1, cabangB: 1 },
      history: [
        { date: "07 Des", dateEn: "Dec 07", loc: "cabangB", type: "out", qty: 3, noteId: "Pemakaian kasir", noteEn: "POS counter usage" }
      ]
    },
    {
      id: "paper-bag",
      sku: "SKU-011",
      nameId: "Kantong Paper Bag M",
      nameEn: "Medium Paper Bags",
      unitId: "pcs",
      unitEn: "pcs",
      supplier: "PT Kemasan Jaya",
      unitCost: 1400,
      stocks: { gudang: 45, cabangA: 20, cabangB: 15 }, // total 80 vs min 100 -> Menipis (80 > floor(100*0.65)=65)
      mins: { gudang: 50, cabangA: 25, cabangB: 25 },
      daily: { gudang: 10, cabangA: 5, cabangB: 5 },
      history: [
        { date: "08 Des", dateEn: "Dec 08", loc: "cabangA", type: "out", qty: 15, noteId: "Pesanan takeaway & ojol", noteEn: "Takeaway & delivery orders" }
      ]
    },
    {
      id: "box-takeaway",
      sku: "SKU-012",
      nameId: "Karton Box Takeaway",
      nameEn: "Takeaway Carton Box",
      unitId: "pcs",
      unitEn: "pcs",
      supplier: "PT Kemasan Jaya",
      unitCost: 2200,
      stocks: { gudang: 25, cabangA: 10, cabangB: 5 }, // total 40 vs min 90 -> Kritis
      mins: { gudang: 40, cabangA: 25, cabangB: 25 },
      daily: { gudang: 8, cabangA: 5, cabangB: 5 },
      history: [
        { date: "07 Des", dateEn: "Dec 07", loc: "cabangB", type: "out", qty: 12, noteId: "Order katering kantor", noteEn: "Office catering order" }
      ]
    },
    {
      id: "keju-cheddar",
      sku: "SKU-013",
      nameId: "Keju Cheddar Blok 2kg",
      nameEn: "Cheddar Cheese Block 2kg",
      unitId: "blok",
      unitEn: "blk",
      supplier: "UD Bakeri Sentosa",
      unitCost: 165000,
      stocks: { gudang: 6, cabangA: 3, cabangB: 3 }, // total 12 vs min 8 -> Aman
      mins: { gudang: 4, cabangA: 2, cabangB: 2 },
      daily: { gudang: 0.8, cabangA: 0.4, cabangB: 0.4 },
      history: [
        { date: "05 Des", dateEn: "Dec 05", loc: "gudang", type: "in", qty: 8, noteId: "Masuk kulkas penyimpanan", noteEn: "Cold storage check-in" }
      ]
    },
    {
      id: "filter-v60",
      sku: "SKU-014",
      nameId: "Filter Kertas V60 (Isi 100)",
      nameEn: "V60 Paper Filters (100ct)",
      unitId: "box",
      unitEn: "box",
      supplier: "PT Kemasan Jaya",
      unitCost: 42000,
      stocks: { gudang: 9, cabangA: 4, cabangB: 3 }, // total 16 vs min 12 -> Aman
      mins: { gudang: 6, cabangA: 3, cabangB: 3 },
      daily: { gudang: 1, cabangA: 0.5, cabangB: 0.5 },
      history: [
        { date: "04 Des", dateEn: "Dec 04", loc: "cabangA", type: "out", qty: 1, noteId: "Pemakaian manual brew bar", noteEn: "Pour-over bar usage" }
      ]
    }
  ];

  const INITIAL_CHART_OUT = {
    gudang: [68, 74, 62, 85, 79, 92, 84],
    cabangA: [42, 48, 39, 55, 51, 64, 58],
    cabangB: [34, 38, 35, 44, 41, 52, 46]
  };

  const INITIAL_TRANSFERS = [
    {
      id: "TRF-301",
      itemId: "cup-16oz",
      from: "gudang",
      to: "cabangA",
      qty: 30,
      status: "pending",
      noteId: "Menunggu konfirmasi penerimaan di Cabang A",
      noteEn: "Awaiting receipt confirmation at Branch A"
    },
    {
      id: "TRF-302",
      itemId: "croissant",
      from: "gudang",
      to: "cabangB",
      qty: 12,
      status: "pending",
      noteId: "Kurir internal dalam perjalanan ke Cabang B",
      noteEn: "Internal courier en route to Branch B"
    }
  ];

  function cloneState() {
    return {
      locFilter: "all",
      statusFilter: "all",
      search: "",
      selectedId: "cup-16oz",
      items: INITIAL_ITEMS.map((it) => ({
        ...it,
        stocks: { ...it.stocks },
        mins: { ...it.mins },
        daily: { ...it.daily },
        history: it.history.map((h) => ({ ...h }))
      })),
      chartOut: {
        gudang: [...INITIAL_CHART_OUT.gudang],
        cabangA: [...INITIAL_CHART_OUT.cabangA],
        cabangB: [...INITIAL_CHART_OUT.cabangB]
      },
      transfers: INITIAL_TRANSFERS.map((t) => ({ ...t })),
      orders: [
        { itemId: "cup-16oz", qty: 100 },
        { itemId: "sirup-vanilla", qty: 6 }
      ],
      copiedSupplier: "",
      toastMsg: ""
    };
  }

  function metricsFor(item, locKey) {
    const keys = locKey === "all" ? ["gudang", "cabangA", "cabangB"] : [locKey];
    const stock = keys.reduce((s, k) => s + item.stocks[k], 0);
    const min = keys.reduce((s, k) => s + item.mins[k], 0);
    const daily = Number(keys.reduce((s, k) => s + item.daily[k], 0).toFixed(1));
    const estDays = daily > 0 ? Math.max(0, Math.floor(stock / daily)) : 99;
    const criticalCut = Math.floor(min * 0.65);
    let status = "ok";
    if (stock <= criticalCut) status = "critical";
    else if (stock < min) status = "low";
    return {
      stock,
      min,
      daily,
      estDays,
      status,
      value: stock * item.unitCost
    };
  }

  function locLabel(key) {
    const found = LOCATIONS.find((l) => l.key === key);
    return found ? tx(found.id, found.en) : key;
  }

  function statusBadge(status) {
    if (status === "critical") return `<span class="inv-badge inv-badge--crit">${tx("Kritis", "Critical")}</span>`;
    if (status === "low") return `<span class="inv-badge inv-badge--low">${tx("Menipis", "Low")}</span>`;
    return `<span class="inv-badge inv-badge--ok">${tx("Aman", "Healthy")}</span>`;
  }

  function buildSupplierWaText(supplier, rows) {
    const lines = rows.map(
      ({ item, qty }) => `- ${tx(item.nameId, item.nameEn)} (${item.sku}): ${qty} ${tx(item.unitId, item.unitEn)}`
    );
    if (isEn()) {
      return `Hi ${supplier}, we would like to place a restock order:\n${lines.join("\n")}\nPlease confirm delivery schedule and total invoice. Thank you.`;
    }
    return `Halo ${supplier}, kami ingin mengajukan order restock berikut:\n${lines.join("\n")}\nMohon konfirmasi jadwal kirim dan total tagihannya. Terima kasih.`;
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(onDone).catch(() => fallbackCopy(text, onDone));
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand("copy");
    } catch (_) {}
    document.body.removeChild(ta);
    if (onDone) onDone();
  }

  function mountInventoryDemo(container) {
    if (!container) return;
    let state = cloneState();
    let activeTransferItem = null; // { itemId, dest: "cabangA" }

    function showToast(idMsg, enMsg) {
      state.toastMsg = tx(idMsg, enMsg);
    }

    function draw() {
      const loc = state.locFilter;
      const computed = state.items.map((item) => ({ item, m: metricsFor(item, loc) }));

      // Summary numbers strictly derived from current location's SKU list
      const totalSku = computed.length;
      const belowMinCount = computed.filter((x) => x.m.stock < x.m.min).length;
      const critCount = computed.filter((x) => x.m.status === "critical").length;
      const lowCount = computed.filter((x) => x.m.status === "low").length;
      const okCount = computed.filter((x) => x.m.status === "ok").length;
      const stockValue = computed.reduce((s, x) => s + x.m.value, 0);
      const pendingTransfers = state.transfers.filter((t) => t.status === "pending");

      const q = state.search.trim().toLowerCase();
      const filtered = computed.filter(({ item, m }) => {
        if (state.statusFilter !== "all" && m.status !== state.statusFilter) return false;
        if (q) {
          const hay = `${item.nameId} ${item.nameEn} ${item.sku} ${item.supplier}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const selectedItem = state.items.find((x) => x.id === state.selectedId) || state.items[0];
      const selectedMetrics = metricsFor(selectedItem, loc);

      // 7-day outflow chart strictly derived from active location
      const dayLabels = isEn() ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"] : ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];
      const chartVals = dayLabels.map((_, idx) => {
        if (loc === "all") return state.chartOut.gudang[idx] + state.chartOut.cabangA[idx] + state.chartOut.cabangB[idx];
        return state.chartOut[loc][idx];
      });
      const chartMax = Math.max(...chartVals, 1);

      // Group supplier orders
      const ordersBySupplier = {};
      state.orders.forEach((o) => {
        const item = state.items.find((i) => i.id === o.itemId);
        if (!item) return;
        if (!ordersBySupplier[item.supplier]) ordersBySupplier[item.supplier] = [];
        ordersBySupplier[item.supplier].push({ item, qty: o.qty });
      });

      container.innerHTML = `
        <div class="inv-dash" role="region" aria-label="${tx("Simulasi Stok Toko & Gudang", "Store & Warehouse Stock Simulation")}">
          <div class="inv-topbar">
            <div class="inv-topbar__title">
              <span class="inv-sim-badge">${tx("Simulasi dengan data contoh", "Simulation with sample data")}</span>
              <span class="inv-rule-note">${tx(
                "Aturan status: Kritis <= 65% min · Menipis < min · Aman >= min",
                "Status rule: Critical <= 65% min · Low < min · Healthy >= min"
              )}</span>
            </div>
            <button type="button" class="inv-reset-btn" data-inv-reset>${tx("Reset data", "Reset data")}</button>
          </div>

          ${state.toastMsg ? `<div class="inv-toast" role="status">${esc(state.toastMsg)}</div>` : ""}

          <div class="inv-kpis">
            <div class="inv-kpi">
              <small>${tx("Total SKU", "Total SKUs")}</small>
              <b>${totalSku} SKU</b>
              <span>${locLabel(loc)}</span>
            </div>
            <div class="inv-kpi inv-kpi--warn">
              <small>${tx("Di Bawah Minimum", "Below Minimum")}</small>
              <b>${belowMinCount} SKU</b>
              <span>${critCount} ${tx("Kritis", "Critical")} · ${lowCount} ${tx("Menipis", "Low")}</span>
            </div>
            <div class="inv-kpi">
              <small>${tx("Nilai Stok", "Stock Value")}</small>
              <b>${rp(stockValue)}</b>
              <span>${tx("Estimasi modal barang", "Estimated inventory value")}</span>
            </div>
            <div class="inv-kpi">
              <small>${tx("Transfer Menunggu", "Pending Transfers")}</small>
              <b>${pendingTransfers.length} ${tx("transfer", "transfers")}</b>
              <span>${tx("Menunggu konfirmasi cabang", "Awaiting branch receipt")}</span>
            </div>
          </div>

          <div class="inv-filters">
            <div class="inv-filter-row" role="group" aria-label="${tx("Filter lokasi", "Location filter")}">
              <span class="inv-filter-lbl">${tx("Lokasi:", "Location:")}</span>
              ${LOCATIONS.map(
                (l) => `<button type="button" class="inv-pill" data-inv-loc="${l.key}" aria-pressed="${loc === l.key}">${tx(l.id, l.en)}</button>`
              ).join("")}
            </div>
            <div class="inv-filter-row" role="group" aria-label="${tx("Filter status", "Status filter")}">
              <span class="inv-filter-lbl">${tx("Status:", "Status:")}</span>
              <button type="button" class="inv-pill" data-inv-st="all" aria-pressed="${state.statusFilter === "all"}">${tx("Semua", "All")} (${totalSku})</button>
              <button type="button" class="inv-pill" data-inv-st="critical" aria-pressed="${state.statusFilter === "critical"}">${tx("Kritis", "Critical")} (${critCount})</button>
              <button type="button" class="inv-pill" data-inv-st="low" aria-pressed="${state.statusFilter === "low"}">${tx("Menipis", "Low")} (${lowCount})</button>
              <button type="button" class="inv-pill" data-inv-st="ok" aria-pressed="${state.statusFilter === "ok"}">${tx("Aman", "Healthy")} (${okCount})</button>
            </div>
            <div class="inv-search-wrap">
              <label class="visually-hidden" for="inv-q">${tx("Cari nama barang atau SKU", "Search item name or SKU")}</label>
              <input id="inv-q" type="search" class="inv-search" value="${esc(state.search)}" placeholder="${tx("Cari nama barang atau kode SKU…", "Search item name or SKU code…")}">
            </div>
          </div>

          <div class="inv-main-grid">
            <div class="inv-list-col">
              <div class="inv-card">
                <div class="inv-card__head">
                  <h3>${tx("Daftar Barang", "Inventory List")} (${filtered.length})</h3>
                  <small>${tx("Ketuk barang untuk lihat riwayat keluar masuk", "Tap any item for movement history")}</small>
                </div>

                ${
                  filtered.length === 0
                    ? `<p class="inv-empty">${tx("Tidak ada barang yang cocok dengan filter.", "No items match the current filters.")}</p>`
                    : `
                  <div class="inv-table-wrap">
                    <table class="inv-table">
                      <thead>
                        <tr>
                          <th>${tx("Barang & SKU", "Item & SKU")}</th>
                          <th>${tx("Stok", "Stock")}</th>
                          <th>${tx("Min.", "Min.")}</th>
                          <th>${tx("Pakai/hr", "Use/day")}</th>
                          <th>${tx("Habis", "Est. left")}</th>
                          <th>${tx("Status", "Status")}</th>
                          <th>${tx("Aksi Simulasi", "Simulate")}</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${filtered
                          .map(({ item, m }) => {
                            const isSel = item.id === state.selectedId;
                            const u = tx(item.unitId, item.unitEn);
                            return `
                              <tr class="inv-tr ${isSel ? "is-selected" : ""}" data-inv-select="${item.id}">
                                <td>
                                  <button type="button" class="inv-item-btn" data-inv-select="${item.id}">
                                    <b>${esc(tx(item.nameId, item.nameEn))}</b>
                                    <small>${item.sku} · ${esc(item.supplier)}</small>
                                  </button>
                                </td>
                                <td><b>${m.stock}</b> <small>${u}</small></td>
                                <td>${m.min} ${u}</td>
                                <td>${m.daily} ${u}</td>
                                <td>${m.estDays} ${tx("hr", "d")}</td>
                                <td>${statusBadge(m.status)}</td>
                                <td>
                                  <div class="inv-row-actions">
                                    <button type="button" class="inv-act" data-inv-trf-open="${item.id}" ${item.stocks.gudang < 1 ? "disabled" : ""}>${tx("Transfer ke cabang", "Transfer to branch")}</button>
                                    <button type="button" class="inv-act inv-act--primary" data-inv-order="${item.id}">+ ${tx("Daftar order", "Order list")}</button>
                                  </div>
                                </td>
                              </tr>
                            `;
                          })
                          .join("")}
                      </tbody>
                    </table>
                  </div>

                  <div class="inv-mobile-cards">
                    ${filtered
                      .map(({ item, m }) => {
                        const isSel = item.id === state.selectedId;
                        const u = tx(item.unitId, item.unitEn);
                        return `
                          <article class="inv-mcard ${isSel ? "is-selected" : ""}">
                            <button type="button" class="inv-mcard__top" data-inv-select="${item.id}">
                              <div>
                                <b>${esc(tx(item.nameId, item.nameEn))}</b>
                                <small>${item.sku} · ${esc(item.supplier)}</small>
                              </div>
                              ${statusBadge(m.status)}
                            </button>
                            <div class="inv-mcard__metrics">
                              <span><small>${tx("Stok", "Stock")}</small><b>${m.stock} ${u}</b></span>
                              <span><small>${tx("Min.", "Min.")}</small><b>${m.min} ${u}</b></span>
                              <span><small>${tx("Pakai/hr", "Use/day")}</small><b>${m.daily} ${u}</b></span>
                              <span><small>${tx("Perkiraan", "Est. left")}</small><b>${m.estDays} ${tx("hari", "days")}</b></span>
                            </div>
                            <div class="inv-mcard__actions">
                              <button type="button" class="inv-act" data-inv-trf-open="${item.id}" ${item.stocks.gudang < 1 ? "disabled" : ""}>${tx("Transfer ke cabang", "Transfer to branch")}</button>
                              <button type="button" class="inv-act inv-act--primary" data-inv-order="${item.id}">+ ${tx("Tambah ke daftar order", "Add to order list")}</button>
                            </div>
                          </article>
                        `;
                      })
                      .join("")}
                  </div>
                `
                }

                ${
                  activeTransferItem
                    ? (() => {
                        const trfItem = state.items.find((x) => x.id === activeTransferItem.itemId);
                        if (!trfItem) return "";
                        const maxQty = trfItem.stocks.gudang;
                        const suggest = Math.min(maxQty, Math.max(1, Math.ceil(trfItem.mins.cabangA * 0.5)));
                        return `
                          <div class="inv-trf-box" role="region" aria-label="${tx("Simulasi transfer stok", "Stock transfer simulation")}">
                            <div>
                              <b>${tx("Transfer dari Gudang:", "Transfer from Warehouse:")} ${esc(tx(trfItem.nameId, trfItem.nameEn))}</b>
                              <small>${tx("Tersedia di Gudang:", "Available in Warehouse:")} ${maxQty} ${tx(trfItem.unitId, trfItem.unitEn)}</small>
                            </div>
                            <div class="inv-trf-controls">
                              <select class="inv-select" id="inv-trf-dest" aria-label="${tx("Cabang tujuan", "Destination branch")}">
                                <option value="cabangA" ${activeTransferItem.dest === "cabangA" ? "selected" : ""}>${tx("Cabang A", "Branch A")}</option>
                                <option value="cabangB" ${activeTransferItem.dest === "cabangB" ? "selected" : ""}>${tx("Cabang B", "Branch B")}</option>
                              </select>
                              <input id="inv-trf-qty" class="inv-qty-in" type="number" min="1" max="${maxQty}" value="${suggest}" aria-label="${tx("Jumlah transfer", "Transfer quantity")}">
                              <button type="button" class="inv-act inv-act--primary" data-inv-trf-send>${tx("Kirim Transfer", "Send Transfer")}</button>
                              <button type="button" class="inv-act" data-inv-trf-cancel>${tx("Batal", "Cancel")}</button>
                            </div>
                          </div>
                        `;
                      })()
                    : ""
                }
              </div>
            </div>

            <div class="inv-side-col">
              <!-- Panel 1: Riwayat keluar masuk barang terpilih -->
              <div class="inv-card">
                <div class="inv-card__head">
                  <h3>${tx("Riwayat Keluar Masuk", "Movement History")}</h3>
                  ${statusBadge(selectedMetrics.status)}
                </div>
                <p class="inv-detail-name"><b>${esc(tx(selectedItem.nameId, selectedItem.nameEn))}</b> · ${selectedItem.sku}</p>
                <div class="inv-loc-split">
                  <span><small>${tx("Gudang", "Warehouse")}</small><b>${selectedItem.stocks.gudang} / ${selectedItem.mins.gudang}</b></span>
                  <span><small>${tx("Cabang A", "Branch A")}</small><b>${selectedItem.stocks.cabangA} / ${selectedItem.mins.cabangA}</b></span>
                  <span><small>${tx("Cabang B", "Branch B")}</small><b>${selectedItem.stocks.cabangB} / ${selectedItem.mins.cabangB}</b></span>
                </div>
                <ul class="inv-history">
                  ${selectedItem.history
                    .slice(0, 6)
                    .map(
                      (h) => `
                    <li class="inv-hist-row">
                      <span class="inv-hist-tag ${h.type === "in" ? "is-in" : h.type === "trf" ? "is-trf" : "is-out"}">${
                        h.type === "in" ? "+" : h.type === "trf" ? "⇄" : "-"
                      }${h.qty}</span>
                      <div>
                        <b>${esc(tx(h.noteId, h.noteEn))}</b>
                        <small>${tx(h.date, h.dateEn)} · ${locLabel(h.loc)}</small>
                      </div>
                    </li>
                  `
                    )
                    .join("")}
                </ul>
              </div>

              <!-- Panel 2: Grafik stok keluar 7 hari -->
              <div class="inv-card">
                <div class="inv-card__head">
                  <h3>${tx("Grafik Stok Keluar (7 Hari)", "7-Day Stock Outflow")}</h3>
                  <small>${locLabel(loc)} · ${tx("Satuan: unit", "Unit: pcs/unit")}</small>
                </div>
                <div class="inv-chart" role="img" aria-label="${tx("Grafik batang stok keluar 7 hari terakhir", "Bar chart of stock outflow over the last 7 days")}">
                  ${chartVals
                    .map((v, i) => {
                      const pct = Math.max(12, Math.round((v / chartMax) * 100));
                      return `
                        <div class="inv-bar-col">
                          <span class="inv-bar-val">${v}</span>
                          <div class="inv-bar-track"><div class="inv-bar-fill ${i === 6 ? "is-today" : ""}" style="height:${pct}%"></div></div>
                          <span class="inv-bar-day">${dayLabels[i]}</span>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              </div>

              <!-- Panel 3: Transfer menunggu konfirmasi -->
              ${
                pendingTransfers.length
                  ? `
                <div class="inv-card">
                  <div class="inv-card__head">
                    <h3>${tx("Transfer Menunggu", "Pending Transfers")} (${pendingTransfers.length})</h3>
                  </div>
                  <div class="inv-trf-list">
                    ${pendingTransfers
                      .map((trf) => {
                        const it = state.items.find((x) => x.id === trf.itemId);
                        if (!it) return "";
                        return `
                          <div class="inv-trf-row">
                            <div>
                              <b>${esc(tx(it.nameId, it.nameEn))} (${trf.qty} ${tx(it.unitId, it.unitEn)})</b>
                              <small>${trf.id} · ${locLabel(trf.from)} → ${locLabel(trf.to)}</small>
                            </div>
                            <button type="button" class="inv-act inv-act--ok" data-inv-trf-recv="${trf.id}">${tx("Terima di Cabang", "Confirm Receipt")}</button>
                          </div>
                        `;
                      })
                      .join("")}
                  </div>
                </div>
              `
                  : ""
              }

              <!-- Panel 4: Daftar order per supplier + salin WA -->
              <div class="inv-card">
                <div class="inv-card__head">
                  <h3>${tx("Daftar Order per Supplier", "Order List by Supplier")}</h3>
                  <small>${state.orders.length} SKU</small>
                </div>
                ${
                  Object.keys(ordersBySupplier).length === 0
                    ? `<p class="inv-empty">${tx("Belum ada barang di daftar order. Klik '+ Daftar order' pada tabel.", "Order list is empty. Tap '+ Order list' on any item.")}</p>`
                    : Object.entries(ordersBySupplier)
                        .map(([sup, rows]) => {
                          const waMsg = buildSupplierWaText(sup, rows);
                          const isCopied = state.copiedSupplier === sup;
                          return `
                            <div class="inv-sup-box">
                              <div class="inv-sup-head">
                                <b>${esc(sup)}</b>
                                <button type="button" class="inv-act inv-act--primary" data-inv-copy="${esc(sup)}">
                                  ${isCopied ? tx("Tersalin!", "Copied!") : tx("Salin pesan WhatsApp", "Copy WhatsApp message")}
                                </button>
                              </div>
                              <ul class="inv-sup-items">
                                ${rows
                                  .map(
                                    ({ item, qty }) => `
                                  <li>
                                    <span>${esc(tx(item.nameId, item.nameEn))} <small>(${qty} ${tx(item.unitId, item.unitEn)})</small></span>
                                    <div class="inv-qty-btns">
                                      <button type="button" data-inv-ord-adj="${item.id}:-5">-</button>
                                      <button type="button" data-inv-ord-adj="${item.id}:5">+</button>
                                      <button type="button" data-inv-ord-del="${item.id}" aria-label="${tx("Hapus dari order", "Remove from order")}">×</button>
                                    </div>
                                  </li>
                                `
                                  )
                                  .join("")}
                              </ul>
                              <pre class="inv-wa-preview">${esc(waMsg)}</pre>
                            </div>
                          `;
                        })
                        .join("")
                }
              </div>
            </div>
          </div>
        </div>
      `;

      // Bind handlers
      container.querySelector("[data-inv-reset]")?.addEventListener("click", () => {
        state = cloneState();
        activeTransferItem = null;
        showToast("Data simulasi dikembalikan ke kondisi awal.", "Sample data reset to initial state.");
        draw();
      });

      container.querySelectorAll("[data-inv-loc]").forEach((b) =>
        b.addEventListener("click", () => {
          state.locFilter = b.getAttribute("data-inv-loc");
          state.toastMsg = "";
          draw();
        })
      );

      container.querySelectorAll("[data-inv-st]").forEach((b) =>
        b.addEventListener("click", () => {
          state.statusFilter = b.getAttribute("data-inv-st");
          state.toastMsg = "";
          draw();
        })
      );

      const searchEl = container.querySelector("#inv-q");
      if (searchEl) {
        searchEl.addEventListener("input", (e) => {
          state.search = e.target.value;
          const pos = e.target.selectionStart;
          draw();
          const nextSearch = container.querySelector("#inv-q");
          if (nextSearch) {
            nextSearch.focus();
            if (typeof pos === "number") nextSearch.setSelectionRange(pos, pos);
          }
        });
      }

      container.querySelectorAll("[data-inv-select]").forEach((b) =>
        b.addEventListener("click", (e) => {
          if (e.target.closest(".inv-act")) return;
          state.selectedId = b.getAttribute("data-inv-select");
          state.toastMsg = "";
          draw();
        })
      );

      container.querySelectorAll("[data-inv-trf-open]").forEach((b) =>
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const itemId = b.getAttribute("data-inv-trf-open");
          activeTransferItem = { itemId, dest: state.locFilter === "cabangB" ? "cabangB" : "cabangA" };
          state.selectedId = itemId;
          state.toastMsg = "";
          draw();
        })
      );

      container.querySelector("[data-inv-trf-cancel]")?.addEventListener("click", () => {
        activeTransferItem = null;
        draw();
      });

      container.querySelector("[data-inv-trf-send]")?.addEventListener("click", () => {
        if (!activeTransferItem) return;
        const item = state.items.find((x) => x.id === activeTransferItem.itemId);
        const dest = container.querySelector("#inv-trf-dest")?.value || "cabangA";
        const qtyRaw = Number(container.querySelector("#inv-trf-qty")?.value || 0);
        if (!item || qtyRaw <= 0) return;
        const qty = Math.min(item.stocks.gudang, Math.max(1, Math.round(qtyRaw)));
        item.stocks.gudang -= qty;
        state.chartOut.gudang[6] += qty;
        const trfId = `TRF-${303 + state.transfers.length}`;
        state.transfers.unshift({
          id: trfId,
          itemId: item.id,
          from: "gudang",
          to: dest,
          qty,
          status: "pending",
          noteId: `Dikirim ke ${locLabel(dest)}`,
          noteEn: `Dispatched to ${locLabel(dest)}`
        });
        item.history.unshift({
          date: "Hari ini",
          dateEn: "Today",
          loc: "gudang",
          type: "trf",
          qty,
          noteId: `Transfer keluar ke ${dest === "cabangA" ? "Cabang A" : "Cabang B"} (${trfId})`,
          noteEn: `Transfer out to ${dest === "cabangA" ? "Branch A" : "Branch B"} (${trfId})`
        });
        activeTransferItem = null;
        showToast(
          `Transfer ${qty} ${item.unitId} ${item.nameId} masuk antrean menunggu.`,
          `Queued transfer of ${qty} ${item.unitEn} ${item.nameEn}.`
        );
        draw();
      });

      container.querySelectorAll("[data-inv-trf-recv]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-inv-trf-recv");
          const trf = state.transfers.find((t) => t.id === id && t.status === "pending");
          if (!trf) return;
          const item = state.items.find((x) => x.id === trf.itemId);
          if (!item) return;
          trf.status = "done";
          item.stocks[trf.to] += trf.qty;
          item.history.unshift({
            date: "Hari ini",
            dateEn: "Today",
            loc: trf.to,
            type: "in",
            qty: trf.qty,
            noteId: `Transfer diterima dari Gudang (${trf.id})`,
            noteEn: `Transfer received from Warehouse (${trf.id})`
          });
          showToast(
            `${trf.qty} ${item.unitId} diterima di ${locLabel(trf.to)}.`,
            `Received ${trf.qty} ${item.unitEn} at ${locLabel(trf.to)}.`
          );
          draw();
        })
      );

      container.querySelectorAll("[data-inv-order]").forEach((b) =>
        b.addEventListener("click", (e) => {
          e.stopPropagation();
          const itemId = b.getAttribute("data-inv-order");
          const item = state.items.find((x) => x.id === itemId);
          if (!item) return;
          const m = metricsFor(item, loc);
          const step = Math.max(5, Math.ceil((m.min - m.stock > 0 ? m.min - m.stock : m.min) / 5) * 5);
          const existing = state.orders.find((o) => o.itemId === itemId);
          if (existing) existing.qty += step;
          else state.orders.push({ itemId, qty: step });
          state.copiedSupplier = "";
          showToast(
            `${item.nameId} ditambahkan ke daftar order ${item.supplier}.`,
            `Added ${item.nameEn} to ${item.supplier} order list.`
          );
          draw();
        })
      );

      container.querySelectorAll("[data-inv-ord-adj]").forEach((b) =>
        b.addEventListener("click", () => {
          const [id, deltaStr] = b.getAttribute("data-inv-ord-adj").split(":");
          const ord = state.orders.find((o) => o.itemId === id);
          if (!ord) return;
          ord.qty = Math.max(1, ord.qty + Number(deltaStr));
          state.copiedSupplier = "";
          draw();
        })
      );

      container.querySelectorAll("[data-inv-ord-del]").forEach((b) =>
        b.addEventListener("click", () => {
          const id = b.getAttribute("data-inv-ord-del");
          state.orders = state.orders.filter((o) => o.itemId !== id);
          state.copiedSupplier = "";
          draw();
        })
      );

      container.querySelectorAll("[data-inv-copy]").forEach((b) =>
        b.addEventListener("click", () => {
          const sup = b.getAttribute("data-inv-copy");
          const rows = ordersBySupplier[sup] || [];
          const msg = buildSupplierWaText(sup, rows);
          copyText(msg, () => {
            state.copiedSupplier = sup;
            showToast(`Pesan order ${sup} siap ditempel ke WhatsApp.`, `WhatsApp order for ${sup} copied to clipboard.`);
            draw();
          });
        })
      );
    }

    container._redrawInvDemo = draw;
    draw();
  }

  document.addEventListener("portfolio:langchange", () => {
    document.querySelectorAll("[data-inv-demo]").forEach((el) => {
      if (typeof el._redrawInvDemo === "function") el._redrawInvDemo();
    });
  });

  App.mountInventoryDemo = mountInventoryDemo;
})();
