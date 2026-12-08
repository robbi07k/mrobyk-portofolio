(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { DEMOS, OWNER, waUrl, i18n } = App;

  const isEn = () => i18n.getLang() === "en";
  const tx = (id, en) => (isEn() ? en : id);
  const rp = (n) => (isEn() ? "IDR " : "Rp ") + Math.round(Number(n) || 0).toLocaleString(isEn() ? "en-US" : "id-ID");

  const root = document.getElementById("demo-root");
  const switcher = document.getElementById("demo-switcher");
  const titleEl = document.getElementById("demo-title");
  const subEl = document.getElementById("demo-subtitle");
  const badgeEl = document.getElementById("demo-group-badge");
  const waTop = document.getElementById("demo-wa-top");
  const waBottom = document.getElementById("demo-wa-bottom");

  function getSlug() {
    const params = new URLSearchParams(location.search);
    const raw = params.get("app") || "kasir";
    return DEMOS[raw] ? raw : "kasir";
  }

  function populateSwitcher(current) {
    switcher.innerHTML = Object.keys(DEMOS)
      .map((key) => {
        const item = i18n.getDemo(key);
        return `<option value="${key}" ${key === current ? "selected" : ""}>${item.title}</option>`;
      })
      .join("");
  }

  /* ==================== 1. POS KASIR ==================== */
  function mountKasir(el) {
    const products = [
      { id: 1, nameId: "Kopi Susu Gula Aren", nameEn: "Palm Sugar Latte", price: 24000, stock: 28 },
      { id: 2, nameId: "Matcha Latte", nameEn: "Matcha Latte", price: 26000, stock: 19 },
      { id: 3, nameId: "Croissant Butter", nameEn: "Butter Croissant", price: 28000, stock: 12 },
      { id: 4, nameId: "Roti Bakar Cokelat", nameEn: "Chocolate Toast", price: 20000, stock: 15 },
      { id: 5, nameId: "Air Mineral 600ml", nameEn: "Mineral Water 600ml", price: 6000, stock: 45 }
    ];
    let cart = { 1: 2, 3: 1 };
    let omzet = 1480000;
    let trxCount = 24;
    let cashPaid = 100000;
    let log = [
      { num: 24, amt: 52000, tagId: "QRIS", tagEn: "QRIS" },
      { num: 23, amt: 76000, tagId: "Tunai", tagEn: "Cash" }
    ];

    function draw() {
      const cartRows = Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
          const p = products.find((x) => x.id === Number(id));
          return { ...p, qty, sub: p.price * qty };
        });
      const total = cartRows.reduce((s, r) => s + r.sub, 0);
      const change = Math.max(0, cashPaid - total);

      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Omzet Hari Ini", "Today's Revenue")}</small><b>${rp(omzet)}</b></div>
          <div class="demo-kpi"><small>${tx("Nota Tersimpan", "Saved Receipts")}</small><b>${trxCount} ${tx("nota", "receipts")}</b></div>
          <div class="demo-kpi"><small>${tx("Total Keranjang", "Cart Total")}</small><b>${rp(total)}</b></div>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx("Pilih Menu / Barang", "Select Items")}</h2>
            <div class="demo-row-list">
              ${products
                .map(
                  (p) => `
                <div class="demo-row">
                  <div class="demo-row__info">
                    <b>${tx(p.nameId, p.nameEn)}</b>
                    <small>${rp(p.price)} · ${tx("Sisa stok:", "In stock:")} ${p.stock}</small>
                  </div>
                  <button type="button" class="demo-btn demo-btn--sm demo-btn--primary" data-add="${p.id}" ${p.stock <= (cart[p.id] || 0) ? "disabled" : ""}>${tx("+ Tambah", "+ Add")}</button>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Keranjang & Pembayaran", "Cart & Payment")}</h2>
            ${
              cartRows.length
                ? `<div class="demo-row-list">${cartRows
                    .map(
                      (r) => `
                  <div class="demo-row">
                    <div class="demo-row__info"><b>${tx(r.nameId, r.nameEn)}</b><small>${r.qty} × ${rp(r.price)} = ${rp(r.sub)}</small></div>
                    <div style="display:flex;gap:6px">
                      <button type="button" class="demo-btn demo-btn--sm" data-dec="${r.id}" aria-label="${tx("Kurangi", "Decrease")}">-</button>
                      <button type="button" class="demo-btn demo-btn--sm" data-inc="${r.id}" aria-label="${tx("Tambah", "Increase")}">+</button>
                    </div>
                  </div>`
                    )
                    .join("")}</div>`
                : `<p style="color:var(--mute);font-size:14px">${tx("Keranjang kosong. Pilih menu di sebelah kiri.", "Cart is empty. Pick an item on the left.")}</p>`
            }
            <div class="demo-form" style="margin-top:14px">
              <div class="demo-field">
                <label for="kasir-bayar">${tx("Uang Diterima", "Amount Received")}</label>
                <input id="kasir-bayar" class="demo-input" type="number" min="0" step="1000" value="${cashPaid}">
              </div>
              <div class="demo-row">
                <span>${tx("Kembalian", "Change")}</span>
                <b>${rp(change)}</b>
              </div>
              <button type="button" class="demo-btn demo-btn--primary" id="kasir-save" ${total === 0 ? "disabled" : ""}>${tx("Simpan Nota & Potong Stok", "Save Receipt & Deduct Stock")}</button>
            </div>
            <div style="margin-top:14px">
              <small style="font-weight:700;color:var(--mute)">${tx("Riwayat Nota Terakhir", "Recent Receipts")}</small>
              <ul style="margin:6px 0 0;padding-left:18px;font-size:13px;color:var(--mute)">
                ${log.slice(0, 4).map((l) => `<li>${tx("Nota", "Receipt")} #${l.num} · ${rp(l.amt)} (${tx(l.tagId, l.tagEn)})</li>`).join("")}
              </ul>
            </div>
          </div>
        </div>
      `;

      el.querySelectorAll("[data-add], [data-inc]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = Number(b.getAttribute("data-add") || b.getAttribute("data-inc"));
          const p = products.find((x) => x.id === id);
          if ((cart[id] || 0) < p.stock) {
            cart[id] = (cart[id] || 0) + 1;
            draw();
          }
        });
      });

      el.querySelectorAll("[data-dec]").forEach((b) => {
        b.addEventListener("click", () => {
          const id = Number(b.getAttribute("data-dec"));
          cart[id] = Math.max(0, (cart[id] || 0) - 1);
          draw();
        });
      });

      el.querySelector("#kasir-bayar")?.addEventListener("input", (e) => {
        cashPaid = Number(e.target.value || 0);
        const rows = Object.entries(cart).filter(([, q]) => q > 0);
        const t = rows.reduce((s, [id, q]) => s + products.find((x) => x.id === Number(id)).price * q, 0);
        el.querySelector("#kasir-bayar").closest(".demo-form").querySelector(".demo-row b").textContent = rp(Math.max(0, cashPaid - t));
      });

      el.querySelector("#kasir-save")?.addEventListener("click", () => {
        if (!total) return;
        cartRows.forEach((r) => {
          const p = products.find((x) => x.id === r.id);
          p.stock = Math.max(0, p.stock - r.qty);
        });
        omzet += total;
        trxCount += 1;
        log.unshift({ num: trxCount, amt: total, tagId: "Baru", tagEn: "New" });
        cart = {};
        draw();
      });
    }
    draw();
  }

  /* ==================== 2. PAYROLL KALKULATOR ==================== */
  function mountPayroll(el) {
    let base = 4800000;
    let allowance = 600000;
    let overtimeHours = 8;
    let ptkp = "TK0";

    function draw() {
      const overtimePay = overtimeHours * 35000;
      const gross = base + allowance + overtimePay;
      const bpjsKes = Math.round(Math.min(gross, 12000000) * 0.01);
      const bpjsJht = Math.round(base * 0.02);
      const terRate = ptkp === "TK0" ? (gross > 5400000 ? 0.015 : 0) : gross > 6200000 ? 0.012 : 0;
      const pph21 = Math.round(gross * terRate);
      const net = gross - bpjsKes - bpjsJht - pph21;

      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Pendapatan Bruto", "Gross Income")}</small><b>${rp(gross)}</b></div>
          <div class="demo-kpi"><small>${tx("Total Potongan", "Total Deductions")}</small><b>${rp(bpjsKes + bpjsJht + pph21)}</b></div>
          <div class="demo-kpi"><small>${tx("Gaji Bersih (THP)", "Take-Home Pay")}</small><b>${rp(net)}</b></div>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx("Parameter Karyawan", "Employee Inputs")}</h2>
            <div class="demo-form">
              <div class="demo-field"><label for="py-base">${tx("Gaji Pokok", "Base Salary")}</label><input id="py-base" class="demo-input" type="number" step="100000" value="${base}"></div>
              <div class="demo-field"><label for="py-allow">${tx("Tunjangan Tetap", "Fixed Allowance")}</label><input id="py-allow" class="demo-input" type="number" step="50000" value="${allowance}"></div>
              <div class="demo-field"><label for="py-ot">${tx("Jam Lembur (Rp 35.000/jam)", "Overtime Hours (IDR 35k/hr)")}</label><input id="py-ot" class="demo-input" type="number" min="0" value="${overtimeHours}"></div>
              <div class="demo-field">
                <label for="py-ptkp">${tx("Status PTKP", "Tax Status (PTKP)")}</label>
                <select id="py-ptkp" class="demo-select">
                  <option value="TK0" ${ptkp === "TK0" ? "selected" : ""}>${tx("TK/0 (Lajang)", "TK/0 (Single)")}</option>
                  <option value="K1" ${ptkp === "K1" ? "selected" : ""}>${tx("K/1 (Menikah 1 tanggungan)", "K/1 (Married, 1 dependent)")}</option>
                </select>
              </div>
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Pratinjau Slip Gaji", "Payslip Preview")}</h2>
            <div class="demo-row-list">
              <div class="demo-row"><span>${tx("Gaji Pokok + Tunjangan", "Base + Allowance")}</span><b>${rp(base + allowance)}</b></div>
              <div class="demo-row"><span>${tx("Lembur", "Overtime")} (${overtimeHours} ${tx("jam", "hrs")})</span><b>${rp(overtimePay)}</b></div>
              <div class="demo-row"><span>${tx("Potongan BPJS Kes (1%)", "Health Insurance (1%)")}</span><b>-${rp(bpjsKes)}</b></div>
              <div class="demo-row"><span>${tx("Potongan JHT (2%)", "Pension Fund (2%)")}</span><b>-${rp(bpjsJht)}</b></div>
              <div class="demo-row"><span>${tx("Estimasi PPh 21", "Estimated Income Tax")}</span><b>-${rp(pph21)}</b></div>
              <div class="demo-row" style="background:var(--accent-soft-solid)"><strong>Take-Home Pay</strong><strong>${rp(net)}</strong></div>
            </div>
          </div>
        </div>
      `;

      el.querySelector("#py-base").addEventListener("change", (e) => { base = Math.max(0, Number(e.target.value)); draw(); });
      el.querySelector("#py-allow").addEventListener("change", (e) => { allowance = Math.max(0, Number(e.target.value)); draw(); });
      el.querySelector("#py-ot").addEventListener("change", (e) => { overtimeHours = Math.max(0, Number(e.target.value)); draw(); });
      el.querySelector("#py-ptkp").addEventListener("change", (e) => { ptkp = e.target.value; draw(); });
    }
    draw();
  }

  /* ==================== 3. HPP & MARGIN ==================== */
  function mountHpp(el) {
    let bahan = 9500;
    let kemasan = 1800;
    let jual = 24000;
    let feeMp = 16;

    function draw() {
      const hpp = bahan + kemasan;
      const profitDirect = jual - hpp;
      const marginDirect = jual ? Math.round((profitDirect / jual) * 100) : 0;
      const mpPotongan = Math.round((jual * feeMp) / 100);
      const profitMp = jual - hpp - mpPotongan;
      const marginMp = jual ? Math.round((profitMp / jual) * 100) : 0;

      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Total HPP / Porsi", "COGS / Unit")}</small><b>${rp(hpp)}</b></div>
          <div class="demo-kpi"><small>${tx("Untung Jual Langsung", "Direct Sale Profit")}</small><b>${rp(profitDirect)} (${marginDirect}%)</b></div>
          <div class="demo-kpi"><small>${tx("Untung Marketplace", "Marketplace Profit")}</small><b>${rp(profitMp)} (${marginMp}%)</b></div>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx("Ubah Harga Bahan & Kanal", "Adjust Costs & Channels")}</h2>
            <div class="demo-form">
              <div class="demo-field"><label for="hpp-bahan">${tx("Biaya Bahan Baku", "Raw Material Cost")}</label><input id="hpp-bahan" class="demo-input" type="number" step="500" value="${bahan}"></div>
              <div class="demo-field"><label for="hpp-pack">${tx("Kemasan & Cup", "Packaging & Cups")}</label><input id="hpp-pack" class="demo-input" type="number" step="100" value="${kemasan}"></div>
              <div class="demo-field"><label for="hpp-jual">${tx("Harga Jual", "Selling Price")}</label><input id="hpp-jual" class="demo-input" type="number" step="1000" value="${jual}"></div>
              <div class="demo-field"><label for="hpp-fee">${tx("Biaya Admin Marketplace (%)", "Marketplace Fee (%)")}</label><input id="hpp-fee" class="demo-input" type="number" min="0" max="40" value="${feeMp}"></div>
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Perbandingan Margin", "Margin Comparison")}</h2>
            <div class="demo-bars">
              <div class="demo-bar-item">
                <div class="demo-bar-item__head"><span>${tx("Jual Langsung", "Direct Sale")}</span><span>${marginDirect}% (${rp(profitDirect)})</span></div>
                <div class="demo-bar-track"><div class="demo-bar-fill" style="width:${Math.max(0, Math.min(100, marginDirect))}%"></div></div>
              </div>
              <div class="demo-bar-item">
                <div class="demo-bar-item__head"><span>Marketplace (-${feeMp}%)</span><span>${marginMp}% (${rp(profitMp)})</span></div>
                <div class="demo-bar-track"><div class="demo-bar-fill" style="width:${Math.max(0, Math.min(100, marginMp))}%;background:${marginMp < 20 ? "#dc2626" : "var(--accent)"}"></div></div>
              </div>
            </div>
            <p style="margin-top:14px;font-size:13.5px;color:var(--mute)">
              ${
                marginMp < 20
                  ? tx("Peringatan: margin marketplace di bawah 20%. Pertimbangkan naikkan harga khusus kanal online atau paket bundling.", "Warning: marketplace margin is below 20%. Consider adjusting online pricing or creating bundles.")
                  : tx("Margin masih sehat di kedua kanal penjualan.", "Margins look healthy across both sales channels.")
              }
            </p>
          </div>
        </div>
      `;

      el.querySelector("#hpp-bahan").addEventListener("change", (e) => { bahan = Number(e.target.value); draw(); });
      el.querySelector("#hpp-pack").addEventListener("change", (e) => { kemasan = Number(e.target.value); draw(); });
      el.querySelector("#hpp-jual").addEventListener("change", (e) => { jual = Number(e.target.value); draw(); });
      el.querySelector("#hpp-fee").addEventListener("change", (e) => { feeMp = Number(e.target.value); draw(); });
    }
    draw();
  }

  /* ==================== 4. STOK OPNAME, TUTUP TOKO & INVENTORY ==================== */
  function mountStokOpname(el) {
    const items = [
      { nameId: "Beras Premium 5kg", nameEn: "Premium Rice 5kg", sys: 40, actual: 38 },
      { nameId: "Minyak Goreng 2L", nameEn: "Cooking Oil 2L", sys: 65, actual: 65 },
      { nameId: "Gula Pasir 1kg", nameEn: "Granulated Sugar 1kg", sys: 50, actual: 49 },
      { nameId: "Kopi Arabika 500g", nameEn: "Arabica Coffee 500g", sys: 22, actual: 22 }
    ];
    let savedDiff = null;

    function draw() {
      const diffCount = items.filter((i) => i.actual !== i.sys).length;
      const savedNote = savedDiff === null
        ? ""
        : tx(`Tersimpan (${savedDiff} item selisih dicatat untuk evaluasi).`, `Saved (${savedDiff} variances logged for review).`);

      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Total SKU Dicek", "SKUs Checked")}</small><b>${items.length} SKU</b></div>
          <div class="demo-kpi"><small>${tx("Item Selisih", "Variances")}</small><b>${diffCount} SKU</b></div>
          <div class="demo-kpi"><small>${tx("Status Audit", "Audit Status")}</small><b>${diffCount === 0 ? tx("Cocok 100%", "100% Matched") : tx("Perlu Cek", "Review Needed")}</b></div>
        </div>
        <div class="demo-card">
          <h2>${tx("Input Hitung Fisik Gudang", "Warehouse Physical Count")}</h2>
          <div class="demo-row-list">
            ${items
              .map((item, idx) => {
                const diff = item.actual - item.sys;
                const cls = diff === 0 ? "demo-badge--ok" : "demo-badge--bad";
                const label = diff === 0 ? tx("Sesuai", "Matched") : `${tx("Selisih", "Diff")} ${diff > 0 ? "+" + diff : diff}`;
                const itemName = tx(item.nameId, item.nameEn);
                return `
                  <div class="demo-row">
                    <div class="demo-row__info"><b>${itemName}</b><small>${tx("Catatan sistem:", "System count:")} ${item.sys}</small></div>
                    <div style="display:flex;align-items:center;gap:10px">
                      <input class="demo-num" type="number" min="0" value="${item.actual}" data-idx="${idx}" aria-label="${tx("Stok fisik", "Physical count")} ${itemName}">
                      <span class="demo-badge ${cls}">${label}</span>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
          <div style="margin-top:14px;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
            <button type="button" class="demo-btn demo-btn--primary" id="opname-submit">${tx("Simpan Berita Acara Opname", "Save Audit Log")}</button>
            <span style="font-size:13.5px;color:var(--green);font-weight:600">${savedNote}</span>
          </div>
        </div>
      `;

      el.querySelectorAll("[data-idx]").forEach((inp) => {
        inp.addEventListener("change", () => {
          items[Number(inp.dataset.idx)].actual = Math.max(0, Number(inp.value));
          savedDiff = null;
          draw();
        });
      });

      el.querySelector("#opname-submit").addEventListener("click", () => {
        savedDiff = diffCount;
        draw();
      });
    }
    draw();
  }

  function mountTutupToko(el) {
    const checks = [
      { id: "Hitung uang laci tunai", en: "Count cash drawer", done: true },
      { id: "Cocokkan mutasi QRIS & transfer", en: "Reconcile QRIS & bank transfers", done: true },
      { id: "Cek stok bahan kritis besok", en: "Check low-stock items for tomorrow", done: false },
      { id: "Matikan AC, kompor & kunci gudang", en: "Turn off AC/stoves & lock warehouse", done: true }
    ];
    let sysCash = 2450000;
    let actualCash = 2450000;
    let isSent = false;

    function draw() {
      const doneCount = checks.filter((c) => c.done).length;
      const variance = actualCash - sysCash;
      const sentNote = isSent
        ? tx(`Laporan malam terkirim (${doneCount}/${checks.length} checklist, selisih ${rp(variance)}).`, `Nightly report sent (${doneCount}/${checks.length} checklist, variance ${rp(variance)}).`)
        : "";
      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Checklist Selesai", "Checklist Done")}</small><b>${doneCount} / ${checks.length}</b></div>
          <div class="demo-kpi"><small>${tx("Kas Menurut Sistem", "System Cash")}</small><b>${rp(sysCash)}</b></div>
          <div class="demo-kpi"><small>${tx("Selisih Kas", "Cash Variance")}</small><b>${rp(variance)}</b></div>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx("Checklist Malam", "Closing Checklist")}</h2>
            <div class="demo-row-list">
              ${checks
                .map(
                  (c, i) => `
                <label class="demo-row" style="cursor:pointer">
                  <span>${tx(c.id, c.en)}</span>
                  <input type="checkbox" data-chk="${i}" ${c.done ? "checked" : ""} style="width:22px;height:22px">
                </label>`
                )
                .join("")}
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Setoran Kas Aktual", "Actual Cash Count")}</h2>
            <div class="demo-form">
              <div class="demo-field"><label for="tt-cash">${tx("Total Uang Fisik di Laci", "Physical Cash in Drawer")}</label><input id="tt-cash" class="demo-input" type="number" step="5000" value="${actualCash}"></div>
              <div class="demo-row"><span>${tx("Status Selisih", "Variance Status")}</span><span class="demo-badge ${variance === 0 ? "demo-badge--ok" : "demo-badge--warn"}">${variance === 0 ? tx("Cocok", "Matched") : rp(variance)}</span></div>
              <button type="button" class="demo-btn demo-btn--primary" id="tt-send">${tx("Kirim Laporan Tutup Toko", "Submit Closing Report")}</button>
              <small style="color:var(--green);font-weight:600">${sentNote}</small>
            </div>
          </div>
        </div>
      `;
      el.querySelectorAll("[data-chk]").forEach((cb) => {
        cb.addEventListener("change", () => {
          checks[Number(cb.dataset.chk)].done = cb.checked;
          isSent = false;
          draw();
        });
      });
      el.querySelector("#tt-cash").addEventListener("change", (e) => {
        actualCash = Number(e.target.value);
        isSent = false;
        draw();
      });
      el.querySelector("#tt-send").addEventListener("click", () => {
        isSent = true;
        draw();
      });
    }
    draw();
  }

  function mountInventory(el) {
    const skus = [
      { nameId: "Cup 16oz + Tutup", nameEn: "16oz Cups + Lids", stock: 110, min: 150, unitId: "pcs", unitEn: "pcs" },
      { nameId: "Susu UHT Full Cream", nameEn: "UHT Full Cream Milk", stock: 42, min: 24, unitId: "liter", unitEn: "L" },
      { nameId: "Sirup Vanilla 750ml", nameEn: "Vanilla Syrup 750ml", stock: 4, min: 8, unitId: "botol", unitEn: "btl" },
      { nameId: "Biji Kopi House Blend", nameEn: "House Blend Coffee Beans", stock: 16, min: 10, unitId: "kg", unitEn: "kg" }
    ];
    let filter = "all";

    function draw() {
      const lowCount = skus.filter((s) => s.stock < s.min).length;
      const shown = skus.filter((s) => (filter === "low" ? s.stock < s.min : filter === "ok" ? s.stock >= s.min : true));
      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Total Barang", "Total SKUs")}</small><b>${skus.length} SKU</b></div>
          <div class="demo-kpi"><small>${tx("Perlu Pesan Ulang", "Reorder Alerts")}</small><b>${lowCount} SKU</b></div>
        </div>
        <div class="demo-card">
          <div class="demo-pills">
            <button type="button" class="demo-pill" data-f="all" aria-pressed="${filter === "all"}">${tx("Semua", "All")}</button>
            <button type="button" class="demo-pill" data-f="low" aria-pressed="${filter === "low"}">${tx("Perlu Order", "Low Stock")} (${lowCount})</button>
            <button type="button" class="demo-pill" data-f="ok" aria-pressed="${filter === "ok"}">${tx("Aman", "Healthy")}</button>
          </div>
          <div class="demo-row-list">
            ${shown
              .map((s) => {
                const i = skus.indexOf(s);
                const low = s.stock < s.min;
                const unit = tx(s.unitId, s.unitEn);
                return `
                  <div class="demo-row">
                    <div class="demo-row__info"><b>${tx(s.nameId, s.nameEn)}</b><small>${tx("Min. stok:", "Min. stock:")} ${s.min} ${unit}</small></div>
                    <div style="display:flex;align-items:center;gap:8px">
                      <span class="demo-badge ${low ? "demo-badge--bad" : "demo-badge--ok"}">${s.stock} ${unit}</span>
                      <button type="button" class="demo-btn demo-btn--sm" data-adj="${i}:-5">-5</button>
                      <button type="button" class="demo-btn demo-btn--sm demo-btn--primary" data-adj="${i}:10">+10</button>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>
      `;
      el.querySelectorAll("[data-f]").forEach((b) => b.addEventListener("click", () => { filter = b.dataset.f; draw(); }));
      el.querySelectorAll("[data-adj]").forEach((b) => {
        b.addEventListener("click", () => {
          const [idx, delta] = b.dataset.adj.split(":").map(Number);
          skus[idx].stock = Math.max(0, skus[idx].stock + delta);
          draw();
        });
      });
    }
    draw();
  }

  /* ==================== 5. BOARD / LIST WORKFLOW ENGINE ==================== */
  function mountWorkflowBoard(el, config) {
    const items = config.items.map((x) => ({ ...x }));
    let activeIdx = -1; // -1 means "All"

    function draw() {
      const stages = config.stages.map((s) => tx(s[0], s[1]));
      const shown = activeIdx === -1 ? items : items.filter((i) => i.stageIdx === activeIdx);
      const allLabel = tx("Semua", "All");

      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx(config.kpiLabel[0], config.kpiLabel[1])}</small><b>${items.length} ${tx("item", "items")}</b></div>
          ${stages
            .map((st, sIdx) => `<div class="demo-kpi"><small>${st}</small><b>${items.filter((i) => i.stageIdx === sIdx).length}</b></div>`)
            .join("")}
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx(config.listTitle[0], config.listTitle[1])}</h2>
            <div class="demo-pills">
              <button type="button" class="demo-pill" data-st="-1" aria-pressed="${activeIdx === -1}">${allLabel}</button>
              ${stages
                .map((st, sIdx) => `<button type="button" class="demo-pill" data-st="${sIdx}" aria-pressed="${activeIdx === sIdx}">${st}</button>`)
                .join("")}
            </div>
            <div class="demo-row-list">
              ${shown
                .map((item) => {
                  const idx = items.indexOf(item);
                  const sIdx = item.stageIdx;
                  const badgeCls = sIdx === stages.length - 1 ? "demo-badge--ok" : sIdx === 0 ? "demo-badge--warn" : "demo-badge--info";
                  return `
                    <div class="demo-row">
                      <div class="demo-row__info"><b>${tx(item.title[0], item.title[1])}</b><small>${tx(item.meta[0], item.meta[1])}</small></div>
                      <div style="display:flex;align-items:center;gap:8px">
                        <span class="demo-badge ${badgeCls}">${stages[sIdx]}</span>
                        <button type="button" class="demo-btn demo-btn--sm" data-next="${idx}">${tx("Ubah Tahap", "Next Stage")}</button>
                      </div>
                    </div>`;
                })
                .join("")}
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Tambah", "Add")} ${tx(config.addLabel[0], config.addLabel[1])}</h2>
            <form class="demo-form" id="wf-form">
              <div class="demo-field"><label for="wf-title">${tx(config.field1[0], config.field1[1])}</label><input id="wf-title" class="demo-input" required placeholder="${tx(config.ph1[0], config.ph1[1])}"></div>
              <div class="demo-field"><label for="wf-meta">${tx(config.field2[0], config.field2[1])}</label><input id="wf-meta" class="demo-input" required placeholder="${tx(config.ph2[0], config.ph2[1])}"></div>
              <button type="submit" class="demo-btn demo-btn--primary">${tx("+ Simpan ke Daftar", "+ Add to List")}</button>
            </form>
          </div>
        </div>
      `;

      el.querySelectorAll("[data-st]").forEach((b) => b.addEventListener("click", () => { activeIdx = Number(b.dataset.st); draw(); }));
      el.querySelectorAll("[data-next]").forEach((b) => {
        b.addEventListener("click", () => {
          const idx = Number(b.dataset.next);
          items[idx].stageIdx = (items[idx].stageIdx + 1) % config.stages.length;
          draw();
        });
      });
      el.querySelector("#wf-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const t = el.querySelector("#wf-title").value.trim();
        const m = el.querySelector("#wf-meta").value.trim();
        if (!t || !m) return;
        items.unshift({ title: [t, t], meta: [m, m], stageIdx: 0 });
        draw();
      });
    }
    draw();
  }

  /* ==================== 6. BUDGET & COMMISSION ==================== */
  function mountBudget(el) {
    const entries = [
      { labelId: "Penjualan Mingguan", labelEn: "Weekly Sales", type: "in", amount: 18500000, catId: "Pemasukan", catEn: "Income" },
      { labelId: "Belanja Bahan Baku", labelEn: "Raw Materials", type: "out", amount: 6400000, catId: "Bahan", catEn: "Supplies" },
      { labelId: "Iklan & Promosi", labelEn: "Ads & Promos", type: "out", amount: 2200000, catId: "Marketing", catEn: "Marketing" },
      { labelId: "Operasional Listrik/Sewa", labelEn: "Utilities & Rent", type: "out", amount: 3100000, catId: "Operasional", catEn: "Operations" }
    ];
    function draw() {
      const masuk = entries.filter((t) => t.type === "in").reduce((s, t) => s + t.amount, 0);
      const keluar = entries.filter((t) => t.type === "out").reduce((s, t) => s + t.amount, 0);
      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Total Pemasukan", "Total Inflow")}</small><b>${rp(masuk)}</b></div>
          <div class="demo-kpi"><small>${tx("Total Pengeluaran", "Total Outflow")}</small><b>${rp(keluar)}</b></div>
          <div class="demo-kpi"><small>${tx("Saldo Kas", "Cash Balance")}</small><b>${rp(masuk - keluar)}</b></div>
        </div>
        <div class="demo-grid-2">
          <div class="demo-card">
            <h2>${tx("Mutasi Kas & Anggaran", "Cash & Budget Log")}</h2>
            <div class="demo-row-list">
              ${entries
                .map(
                  (t) => `
                <div class="demo-row">
                  <div class="demo-row__info"><b>${tx(t.labelId, t.labelEn)}</b><small>${tx(t.catId, t.catEn)}</small></div>
                  <span class="demo-badge ${t.type === "in" ? "demo-badge--ok" : "demo-badge--warn"}">${t.type === "in" ? "+" : "-"}${rp(t.amount)}</span>
                </div>`
                )
                .join("")}
            </div>
          </div>
          <div class="demo-card">
            <h2>${tx("Catat Transaksi Baru", "Add New Entry")}</h2>
            <form class="demo-form" id="bg-form">
              <div class="demo-field"><label for="bg-label">${tx("Keterangan", "Description")}</label><input id="bg-label" class="demo-input" required placeholder="${tx("Mis. Pembayaran Supplier B", "e.g. Supplier B Payment")}"></div>
              <div class="demo-field"><label for="bg-type">${tx("Jenis", "Type")}</label><select id="bg-type" class="demo-select"><option value="out">${tx("Pengeluaran", "Expense")}</option><option value="in">${tx("Pemasukan", "Income")}</option></select></div>
              <div class="demo-field"><label for="bg-amt">${tx("Nominal", "Amount")}</label><input id="bg-amt" class="demo-input" type="number" min="1000" step="10000" required value="500000"></div>
              <button type="submit" class="demo-btn demo-btn--primary">${tx("+ Tambah Catatan", "+ Add Entry")}</button>
            </form>
          </div>
        </div>
      `;
      el.querySelector("#bg-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const label = el.querySelector("#bg-label").value.trim();
        entries.unshift({
          labelId: label,
          labelEn: label,
          type: el.querySelector("#bg-type").value,
          amount: Number(el.querySelector("#bg-amt").value),
          catId: "Input Manual",
          catEn: "Manual Entry"
        });
        draw();
      });
    }
    draw();
  }

  function mountCommission(el) {
    const reps = [
      { name: "Raka Pratama", target: 100000000, omzet: 118000000 },
      { name: "Sinta Dewi", target: 80000000, omzet: 84000000 },
      { name: "Bima Saputra", target: 80000000, omzet: 67000000 }
    ];
    function calcRate(pct) {
      if (pct >= 110) return 0.035;
      if (pct >= 100) return 0.025;
      return 0.015;
    }
    function draw() {
      const totalKomisi = reps.reduce((s, r) => s + r.omzet * calcRate((r.omzet / r.target) * 100), 0);
      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Total Omzet Tim", "Team Revenue")}</small><b>${rp(reps.reduce((s, r) => s + r.omzet, 0))}</b></div>
          <div class="demo-kpi"><small>${tx("Total Estimasi Komisi", "Estimated Commission")}</small><b>${rp(totalKomisi)}</b></div>
        </div>
        <div class="demo-card">
          <h2>${tx("Ubah Omzet Lunas Tim Sales", "Adjust Settled Sales Revenue")}</h2>
          <div class="demo-row-list">
            ${reps
              .map((r, i) => {
                const pct = Math.round((r.omzet / r.target) * 100);
                const rate = calcRate(pct);
                const kom = Math.round(r.omzet * rate);
                return `
                  <div class="demo-row">
                    <div class="demo-row__info"><b>${r.name}</b><small>${tx("Target", "Target")} ${rp(r.target)} · ${tx("Capaian", "Attainment")} ${pct}% · Tier ${(rate * 100).toFixed(1)}%</small></div>
                    <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap">
                      <input class="demo-input" style="width:160px" type="number" step="5000000" value="${r.omzet}" data-rep="${i}" aria-label="${tx("Omzet", "Revenue")} ${r.name}">
                      <span class="demo-badge ${pct >= 100 ? "demo-badge--ok" : "demo-badge--warn"}">${tx("Komisi", "Payout")} ${rp(kom)}</span>
                    </div>
                  </div>`;
              })
              .join("")}
          </div>
        </div>
      `;
      el.querySelectorAll("[data-rep]").forEach((inp) => {
        inp.addEventListener("change", () => {
          reps[Number(inp.dataset.rep)].omzet = Math.max(0, Number(inp.value));
          draw();
        });
      });
    }
    draw();
  }

  /* ==================== 7. ANALYTICS DASHBOARD ENGINE ==================== */
  function mountAnalytics(el, cfg) {
    let period = "30d";
    function draw() {
      const factor = period === "7d" ? 0.25 : period === "90d" ? 2.8 : 1;
      const rows = cfg.rows.map((r) => ({ ...r, val: Math.round(r.val * factor) }));
      const maxVal = Math.max(...rows.map((r) => r.val), 1);

      el.innerHTML = `
        <div class="demo-kpis">
          ${cfg.kpis(factor)
            .map((k) => `<div class="demo-kpi"><small>${tx(k.label[0], k.label[1])}</small><b>${k.value}</b></div>`)
            .join("")}
        </div>
        <div class="demo-card">
          <div class="demo-pills">
            <button type="button" class="demo-pill" data-p="7d" aria-pressed="${period === "7d"}">${tx("7 Hari", "7 Days")}</button>
            <button type="button" class="demo-pill" data-p="30d" aria-pressed="${period === "30d"}">${tx("30 Hari", "30 Days")}</button>
            <button type="button" class="demo-pill" data-p="90d" aria-pressed="${period === "90d"}">${tx("90 Hari", "90 Days")}</button>
          </div>
          <h2>${tx(cfg.chartTitle[0], cfg.chartTitle[1])}</h2>
          <div class="demo-bars">
            ${rows
              .map(
                (r) => `
              <div class="demo-bar-item">
                <div class="demo-bar-item__head"><span>${tx(r.label[0], r.label[1])}</span><span>${cfg.format(r.val)}</span></div>
                <div class="demo-bar-track"><div class="demo-bar-fill" style="width:${Math.round((r.val / maxVal) * 100)}%"></div></div>
              </div>`
              )
              .join("")}
          </div>
        </div>
      `;
      el.querySelectorAll("[data-p]").forEach((b) => b.addEventListener("click", () => { period = b.dataset.p; draw(); }));
    }
    draw();
  }

  /* ==================== 8. DATA CLEANER 100K ENGINE ==================== */
  function mountDataCleaner(el) {
    const messy = [
      { name: "  budi santoso ", phone: "0812-345-6789", date: "08/12/26", stId: "Duplikat", stEn: "Duplicate" },
      { name: "BUDI SANTOSO", phone: "+628123456789", date: "2026-12-08", stId: "Duplikat", stEn: "Duplicate" },
      { name: "siti rahma", phone: "0857 1122 3344", date: "07-12-2026", stId: "Format campur", stEn: "Mixed format" },
      { name: "Andi   Wijaya ", phone: "62819998877", date: "2026/12/06", stId: "Spasi ganda", stEn: "Extra spaces" }
    ];
    const clean = [
      { name: "Budi Santoso", phone: "628123456789", date: "2026-12-08", stId: "Bersih (Digabung)", stEn: "Clean (Merged)" },
      { name: "Siti Rahma", phone: "6285711223344", date: "2026-12-07", stId: "Bersih", stEn: "Clean" },
      { name: "Andi Wijaya", phone: "62819998877", date: "2026-12-06", stId: "Bersih", stEn: "Clean" }
    ];
    let isClean = false;

    function draw() {
      const rows = isClean ? clean : messy;
      el.innerHTML = `
        <div class="demo-kpis">
          <div class="demo-kpi"><small>${tx("Status Master Tabel", "Master Table Status")}</small><b>${isClean ? tx("Siap Laporan", "Report Ready") : tx("Data Mentah", "Raw Export")}</b></div>
          <div class="demo-kpi"><small>${tx("Baris Aktif", "Active Rows")}</small><b>${rows.length} ${tx("baris", "rows")}</b></div>
          <div class="demo-kpi"><small>${tx("Duplikat Ditemukan", "Duplicates Found")}</small><b>${isClean ? tx("0 (Sudah digabung)", "0 (Merged)") : tx("1 pasang", "1 pair")}</b></div>
        </div>
        <div class="demo-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px">
            <h2 style="margin:0">${isClean ? tx("Hasil Tabel Bersih Terstandar", "Standardized Clean Output") : tx("Contoh Data Mentah Berantakan", "Sample Messy Raw Rows")}</h2>
            <button type="button" class="demo-btn demo-btn--primary" id="dc-toggle">${isClean ? tx("Kembalikan ke Data Mentah", "Reset to Raw Data") : tx("Jalankan Pembersihan Otomatis", "Run Auto-Cleanup")}</button>
          </div>
          <div class="demo-table-wrap">
            <table class="demo-table">
              <thead><tr><th>${tx("Nama", "Name")}</th><th>${tx("Nomor WA", "WhatsApp")}</th><th>${tx("Tanggal", "Date")}</th><th>Status</th></tr></thead>
              <tbody>
                ${rows
                  .map(
                    (r) => `
                  <tr>
                    <td>${r.name}</td>
                    <td>${r.phone}</td>
                    <td>${r.date}</td>
                    <td><span class="demo-badge ${isClean ? "demo-badge--ok" : "demo-badge--warn"}">${tx(r.stId, r.stEn)}</span></td>
                  </tr>`
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        </div>
      `;
      el.querySelector("#dc-toggle").addEventListener("click", () => { isClean = !isClean; draw(); });
    }
    draw();
  }

  /* ==================== 9. AI ASSISTANT ==================== */
  function mountAi(el) {
    const historyLog = [];
    const kb = [
      {
        qId: "Kopi susu 20 cup besok pagi bisa?",
        qEn: "Can we order 20 iced lattes for tomorrow morning?",
        checkId: "Cek stok: Susu UHT 42L, Cup 16oz 110 pcs (Cukup)",
        checkEn: "Stock check: UHT Milk 42L, 16oz Cups 110 pcs (Available)",
        aId: "Bisa Kak! Stok bahan & cup cukup untuk 20 cup. Mau saya catatkan jadwal pengambilannya jam berapa?",
        aEn: "Yes, we can! Ingredients and cups are available for 20 cups. What pickup time should I reserve?"
      },
      {
        qId: "Status pesanan nota #402?",
        qEn: "What is the status of ticket #402?",
        checkId: "Cek status order: Nota #402 = Sedang diproses (Estimasi 16:00)",
        checkEn: "Order check: Ticket #402 = In Progress (Est. 16:00)",
        aId: "Pesanan nota #402 saat ini masih dalam proses dan dijadwalkan siap hari ini pukul 16:00.",
        aEn: "Ticket #402 is currently in progress and scheduled to be ready today at 4:00 PM."
      },
      {
        qId: "Kamar kos ada yang kosong?",
        qEn: "Are there any vacant rooms available?",
        checkId: "Cek okupansi: Kamar B02 kosong, siap huni (Rp 1,6 jt/bln)",
        checkEn: "Occupancy check: Room B02 vacant, ready (IDR 1.6M/mo)",
        aId: "Saat ini tersedia 1 kamar kosong (Kamar B02). Apakah ingin dijadwalkan survei?",
        aEn: "We currently have 1 vacant room (Room B02). Would you like to schedule a viewing?"
      }
    ];

    function ask(text) {
      historyLog.push({ role: "user", text });
      const low = text.toLowerCase();
      const hit =
        kb.find((k) => k.qId.toLowerCase() === low || k.qEn.toLowerCase() === low) ||
        kb.find((k) => {
          if (low.includes("kopi") || low.includes("latte") || low.includes("stok") || low.includes("cup")) return k === kb[0];
          if (low.includes("402") || low.includes("nota") || low.includes("ticket") || low.includes("order")) return k === kb[1];
          if (low.includes("kos") || low.includes("kamar") || low.includes("room") || low.includes("vacant")) return k === kb[2];
          return false;
        });
      if (hit) {
        historyLog.push({ role: "bot", hit });
      } else {
        historyLog.push({ role: "bot", fallback: true });
      }
      draw();
    }

    function draw() {
      const intro = {
        note: tx("Siap membaca data contoh", "Ready to query sample business data"),
        text: tx(
          "Halo! Ketuk salah satu pertanyaan di bawah atau ketik pertanyaan untuk melihat bagaimana AI mengecek data usaha sebelum menjawab.",
          "Hi! Tap one of the prompts below or type a question to see how the AI verifies live business data before replying."
        )
      };

      el.innerHTML = `
        <div class="demo-card">
          <h2>${tx("Simulasi AI Berbasis Data Usaha", "Data-Grounded AI Simulation")}</h2>
          <div class="demo-pills">
            ${kb.map((k, i) => `<button type="button" class="demo-pill" data-ask="${i}">${tx(k.qId, k.qEn)}</button>`).join("")}
          </div>
          <div class="demo-chat">
            <div class="demo-msg demo-msg--bot"><small>${intro.note}</small>${intro.text}</div>
            ${historyLog
              .map((m) => {
                if (m.role === "user") return `<div class="demo-msg demo-msg--user">${m.text}</div>`;
                if (m.hit) return `<div class="demo-msg demo-msg--bot"><small>${tx(m.hit.checkId, m.hit.checkEn)}</small>${tx(m.hit.aId, m.hit.aEn)}</div>`;
                return `<div class="demo-msg demo-msg--bot"><small>${tx("Aturan anti-ngarang aktif", "Anti-hallucination guard active")}</small>${tx("Data spesifik tersebut belum ada di tabel contoh. Pertanyaan ini saya teruskan ke admin Mas Roby agar tidak salah jawab.", "That specific detail isn't in the sample sheet. I'm routing this question to Mas Roby's team so you get an accurate answer.")}</div>`;
              })
              .join("")}
          </div>
          <form class="demo-form" id="ai-form" style="margin-top:12px;grid-template-columns:1fr auto;align-items:center">
            <input id="ai-input" class="demo-input" placeholder="${tx("Tulis pertanyaan pelanggan…", "Type a customer question…")}" required>
            <button type="submit" class="demo-btn demo-btn--primary">${tx("Kirim", "Send")}</button>
          </form>
        </div>
      `;
      el.querySelectorAll("[data-ask]").forEach((b) =>
        b.addEventListener("click", () => {
          const item = kb[Number(b.dataset.ask)];
          ask(tx(item.qId, item.qEn));
        })
      );
      el.querySelector("#ai-form").addEventListener("submit", (e) => {
        e.preventDefault();
        const val = el.querySelector("#ai-input").value.trim();
        if (val) ask(val);
      });
    }
    draw();
  }

  /* ==================== DISPATCHER FOR ALL 30 DEMOS ==================== */
  function renderApp(slug) {
    const params = new URLSearchParams(location.search);
    document.body.classList.toggle("demo-page--preview", params.get("preview") === "1");
    document.body.setAttribute("data-demo-theme", slug);
    const meta = i18n.getDemo(slug) || i18n.getDemo("kasir");
    document.title = `${meta.title} · ${tx("Simulasi", "Simulation")} | ${OWNER.name}`;
    titleEl.textContent = meta.title;
    subEl.textContent = meta.subtitle;
    badgeEl.textContent = meta.group;

    const waText =
      slug === "ai-agent"
        ? i18n.t("wa.aiAgent")
        : slug === "website-usaha"
          ? i18n.t("wa.website")
          : isEn()
            ? `Hi ${OWNER.shortName}, I just tried the "${meta.title}" interactive demo in your portfolio and want to discuss it for my business.`
            : `Halo ${OWNER.shortName}, saya baru mencoba simulasi demo "${meta.title}" di portofolio Anda. Saya ingin berkonsultasi untuk usaha saya.`;
    const waHref = waUrl(waText);
    waTop.href = waHref;
    waBottom.href = waHref;

    root.innerHTML = "";
    root.removeAttribute("data-inv-demo");
    root.removeAttribute("data-ai-panel");
    root.removeAttribute("data-fin-demo");
    root.removeAttribute("data-web-demo");
    const isWide = slug === "inventory" || slug === "ai-agent" || slug === "laporan-keuangan" || slug === "website-usaha";
    const demoWrap = root.closest(".demo-wrap");
    if (demoWrap) demoWrap.classList.toggle("demo-wrap--wide", isWide);
    if (demoWrap) demoWrap.parentElement?.querySelector(".demo-bar__inner")?.style.setProperty("max-width", isWide ? "1200px" : "");

    if (slug === "ai-agent") {
      root.dataset.simId = "page";
      root.setAttribute("data-ai-panel", "page");
      if (typeof App.mountAiAgentPanel === "function") return App.mountAiAgentPanel(root);
      if (typeof App.mountAiAgentSim === "function") return App.mountAiAgentSim(root);
      return mountAi(root);
    }
    if (slug === "inventory") {
      root.setAttribute("data-inv-demo", "page");
      if (typeof App.mountInventoryDemo === "function") return App.mountInventoryDemo(root);
      return mountInventory(root);
    }
    if (slug === "laporan-keuangan") {
      root.setAttribute("data-fin-demo", "page");
      if (typeof App.mountFinanceDemo === "function") return App.mountFinanceDemo(root);
    }
    if (slug === "website-usaha") {
      root.setAttribute("data-web-demo", "page");
      if (typeof App.mountWebsiteDemo === "function") return App.mountWebsiteDemo(root);
    }
    if (slug === "kasir") return mountKasir(root);
    if (slug === "payroll") return mountPayroll(root);
    if (slug === "hpp") return mountHpp(root);
    if (slug === "stok-opname") return mountStokOpname(root);
    if (slug === "tutup-toko") return mountTutupToko(root);
    if (slug === "budget") return mountBudget(root);
    if (slug === "commission") return mountCommission(root);
    if (slug === "app-clean") return mountDataCleaner(root);
    if (slug === "ai") return mountAi(root);

    const WORKFLOWS = {
      "status-order": {
        kpiLabel: ["Total Nota", "Total Tickets"], listTitle: ["Daftar Nota Pelanggan", "Customer Tickets"], addLabel: ["Nota", "Ticket"],
        field1: ["Nama / Nomor Nota", "Customer / Ticket #"], ph1: ["Nota #404 - Ibu Rina", "Ticket #404 - Rina"],
        field2: ["Estimasi Selesai", "Due Time"], ph2: ["Besok 14:00", "Tomorrow 2:00 PM"],
        stages: [["Antre", "Queue"], ["Proses", "In Progress"], ["Siap Diambil", "Ready"], ["Selesai", "Done"]],
        items: [
          { title: ["Nota #401 - Pak Hendra", "Ticket #401 - Hendra"], meta: ["Cuci Kilat · Staf: Rina", "Express Wash · Staff: Rina"], stageIdx: 2 },
          { title: ["Nota #402 - Kak Nia", "Ticket #402 - Nia"], meta: ["Bedcover 2 pcs · Staf: Dedi", "2 Duvets · Staff: Dedi"], stageIdx: 1 },
          { title: ["Nota #403 - Ibu Sari", "Ticket #403 - Sari"], meta: ["Setrika 5 kg · Tenggat hari ini", "5kg Ironing · Due today"], stageIdx: 0 }
        ]
      },
      jastip: {
        kpiLabel: ["Total Pesanan Jastip", "Shopper Orders"], listTitle: ["Rekap Order Pelanggan", "Customer Order Tracker"], addLabel: ["Order Jastip", "Order"],
        field1: ["Pelanggan & Barang", "Customer & Item"], ph1: ["Kak Mira - Tas Canvas (Toko A)", "Mira - Canvas Tote (Store A)"],
        field2: ["Tagihan / Status DP", "Balance / Deposit"], ph2: ["Rp 320.000 · DP 50%", "IDR 320k · 50% DP"],
        stages: [["Dipesan", "Ordered"], ["Sudah Dibeli", "Purchased"], ["Dikirim", "Shipped"], ["Lunas", "Settled"]],
        items: [
          { title: ["Ibu Sari - 3 item Toko A", "Sari - 3 items Store A"], meta: ["Total Rp 640.000 · Lunas", "Total IDR 640k · Paid"], stageIdx: 1 },
          { title: ["Kak Dina - 2 item Toko B", "Dina - 2 items Store B"], meta: ["Total Rp 450.000 · Sisa Rp 225.000", "Total IDR 450k · Balance 225k"], stageIdx: 0 },
          { title: ["Mas Andi - 1 item Toko C", "Andi - 1 item Store C"], meta: ["Total Rp 290.000 · Resi terinput", "Total IDR 290k · Tracking added"], stageIdx: 2 }
        ]
      },
      booking: {
        kpiLabel: ["Total Jadwal", "Total Bookings"], listTitle: ["Jadwal Booking & Status DP", "Booking & Deposit Schedule"], addLabel: ["Booking", "Booking"],
        field1: ["Nama Pelanggan & Layanan", "Client & Service"], ph1: ["Rina - Foto Keluarga Studio A", "Rina - Family Shoot Studio A"],
        field2: ["Tanggal & Jam", "Date & Deposit"], ph2: ["Minggu 10:00 · DP Rp 200.000", "Sun 10:00 · IDR 200k Deposit"],
        stages: [["Menunggu DP", "Pending DP"], ["DP Lunas", "Confirmed"], ["Selesai", "Completed"]],
        items: [
          { title: ["Keluarga Pak Budi - Studio A", "Budi Family - Studio A"], meta: ["Sabtu 10:00 · DP Rp 300.000", "Sat 10:00 · IDR 300k Deposit"], stageIdx: 1 },
          { title: ["Kak Lala - Makeup Wisuda", "Lala - Graduation Makeup"], meta: ["Minggu 06:00 · Menunggu transfer", "Sun 06:00 · Awaiting transfer"], stageIdx: 0 },
          { title: ["Sesi Produk UMKM", "SMB Product Shoot"], meta: ["Kamis 14:00 · Lunas", "Thu 14:00 · Paid in full"], stageIdx: 2 }
        ]
      },
      "property-kpi": {
        kpiLabel: ["Unit Kamar Kos", "Total Rooms"], listTitle: ["Status Kamar & Tagihan Sewa", "Room & Rent Status"], addLabel: ["Penghuni / Kamar", "Tenant / Room"],
        field1: ["Nomor Kamar & Penghuni", "Room # & Tenant"], ph1: ["Kamar B03 - Mas Arif", "Room B03 - Arif"],
        field2: ["Tagihan Bulanan", "Monthly Rent"], ph2: ["Rp 1.400.000 / bln", "IDR 1.4M / mo"],
        stages: [["Kosong", "Vacant"], ["Telat Bayar", "Overdue"], ["Terisi Lunas", "Paid"]],
        items: [
          { title: ["Kamar A01 - Mas Dimas", "Room A01 - Dimas"], meta: ["Rp 1.500.000 · Lunas tgl 5", "IDR 1.5M · Paid on 5th"], stageIdx: 2 },
          { title: ["Kamar A02 - Mas Budi", "Room A02 - Budi"], meta: ["Rp 1.500.000 · Lunas tgl 3", "IDR 1.5M · Paid on 3rd"], stageIdx: 2 },
          { title: ["Kamar A04 - Mbak Putri", "Room A04 - Putri"], meta: ["Rp 1.500.000 · Lewat 3 hari", "IDR 1.5M · 3 days overdue"], stageIdx: 1 },
          { title: ["Kamar B01 - Mbak Sari", "Room B01 - Sari"], meta: ["Rp 1.600.000 · Lunas tgl 1", "IDR 1.6M · Paid on 1st"], stageIdx: 2 },
          { title: ["Kamar B02 - Siap Huni", "Room B02 - Ready"], meta: ["AC + Kamar mandi dalam · Rp 1.600.000", "AC + Ensuite · IDR 1.6M"], stageIdx: 0 },
          { title: ["Kamar B04 - Mas Yoga", "Room B04 - Yoga"], meta: ["Rp 1.600.000 · Lunas tgl 2", "IDR 1.6M · Paid on 2nd"], stageIdx: 2 }
        ]
      },
      rental: {
        kpiLabel: ["Unit Disewakan", "Leased Units"], listTitle: ["Kontrak & Pembayaran Sewa", "Leases & Payments"], addLabel: ["Unit Sewa", "Unit"],
        field1: ["Nama Unit & Penyewa", "Unit & Tenant"], ph1: ["Ruko Blok C - Kopi Kita", "Shop Unit C - Kopi Kita"],
        field2: ["Masa Kontrak", "Lease Term"], ph2: ["Berakhir Des 2026", "Expires Dec 2026"],
        stages: [["Tunggak", "Overdue"], ["Perlu Perpanjang", "Renew Soon"], ["Aktif", "Active"]],
        items: [
          { title: ["Ruko Blok A2 - Apotek Sehat", "Shop A2 - Apotek Sehat"], meta: ["Kontrak s.d. Nov 2027", "Lease through Nov 2027"], stageIdx: 2 },
          { title: ["Ruko Blok B5 - Studio Foto", "Shop B5 - Photo Studio"], meta: ["Kontrak habis 25 hari lagi", "Expires in 25 days"], stageIdx: 1 },
          { title: ["Gudang Mini 03 - CV Maju", "Mini Warehouse 03 - CV Maju"], meta: ["Cicilan termin 2 menunggu", "2nd installment pending"], stageIdx: 0 }
        ]
      },
      kanban: {
        kpiLabel: ["Tugas Proyek", "Project Tasks"], listTitle: ["Papan Progres Tim", "Team Progress Board"], addLabel: ["Tugas", "Task"],
        field1: ["Nama Tugas", "Task Title"], ph1: ["Integrasi laporan mingguan", "Weekly report integration"],
        field2: ["PIC & Tenggat", "Owner & Due Date"], ph2: ["PIC: Andi · Jumat", "Owner: Andi · Friday"],
        stages: [["Antre", "Queue"], ["Dikerjakan", "In Progress"], ["Review", "Review"], ["Selesai", "Done"]],
        items: [
          { title: ["Desain Layout Dashboard", "Dashboard Layout Design"], meta: ["PIC: Sinta · Tenggat Besok", "Owner: Sinta · Due Tomorrow"], stageIdx: 2 },
          { title: ["Setup Rumus Rekap Stok", "Stock Summary Formulas"], meta: ["PIC: Roby · Tenggat Kamis", "Owner: Roby · Due Thursday"], stageIdx: 1 },
          { title: ["Uji Coba Tim Gudang", "Warehouse Team UAT"], meta: ["PIC: Dedi · Minggu depan", "Owner: Dedi · Next week"], stageIdx: 0 }
        ]
      },
      coaching: {
        kpiLabel: ["Klien Aktif", "Active Clients"], listTitle: ["Pantauan Progres Klien", "Client Progress Log"], addLabel: ["Klien", "Client"],
        field1: ["Nama Klien / Batch", "Client / Batch"], ph1: ["Batch 4 - Ibu Maya", "Batch 4 - Maya"],
        field2: ["Catatan Terakhir", "Latest Note"], ph2: ["Sesi 3 selesai, tugas terkumpul", "Session 3 done, task submitted"],
        stages: [["Perlu Follow-up", "Follow-up Needed"], ["Berjalan", "On Track"], ["Lulus", "Completed"]],
        items: [
          { title: ["Klien A - Program 8 Minggu", "Client A - 8-Week Program"], meta: ["Pertemuan 6/8 · Aktif", "Session 6/8 · Active"], stageIdx: 1 },
          { title: ["Klien B - Pendampingan Bisnis", "Client B - Business Coaching"], meta: ["Belum kirim laporan 10 hari", "No check-in for 10 days"], stageIdx: 0 },
          { title: ["Klien C - Batch Sebelumnya", "Client C - Previous Batch"], meta: ["Target tercapai", "Goal achieved"], stageIdx: 2 }
        ]
      },
      "laporan-tim": {
        kpiLabel: ["Laporan Staf", "Staff Reports"], listTitle: ["Rekap Laporan Harian Tim", "Daily Team Check-ins"], addLabel: ["Laporan", "Report"],
        field1: ["Nama Staf & Divisi", "Staff & Role"], ph1: ["Bagas - Operasional", "Bagas - Operations"],
        field2: ["Ringkasan Capaian", "Daily Summary"], ph2: ["14 paket terkirim, tanpa kendala", "14 orders shipped, no issues"],
        stages: [["Belum Lapor", "Missing"], ["Perlu Cek", "Review"], ["Sudah Lapor", "Submitted"]],
        items: [
          { title: ["Rina - Kasir Pagi", "Rina - Morning Cashier"], meta: ["Omzet Rp 2,1 jt · Kas cocok", "Sales IDR 2.1M · Cash matched"], stageIdx: 2 },
          { title: ["Doni - Sales Lapangan", "Doni - Field Sales"], meta: ["4 kunjungan · 1 penawaran", "4 visits · 1 proposal sent"], stageIdx: 2 },
          { title: ["Tono - Gudang Sore", "Tono - Evening Warehouse"], meta: ["Menunggu input sebelum 18:00", "Awaiting log before 6:00 PM"], stageIdx: 0 }
        ]
      },
      "hr-attrition": {
        kpiLabel: ["Divisi Dipantau", "Divisions Tracked"], listTitle: ["Status Retensi & Turnover Tim", "Team Retention & Turnover"], addLabel: ["Catatan Divisi", "Division"],
        field1: ["Nama Divisi", "Division Name"], ph1: ["Divisi Pengiriman", "Delivery Division"],
        field2: ["Rasio & Catatan", "Rate & Notes"], ph2: ["Turnover 2,1% · Aman", "2.1% Turnover · Healthy"],
        stages: [["Waspada", "Watch"], ["Pantau", "Monitor"], ["Stabil", "Stable"]],
        items: [
          { title: ["Divisi Admin & Keuangan", "Admin & Finance"], meta: ["Turnover 1,5% · Masa kerja rata-rata 3 thn", "1.5% turnover · Avg tenure 3 yrs"], stageIdx: 2 },
          { title: ["Tim Sales Lapangan", "Field Sales Team"], meta: ["Turnover 6,2% · Evaluasi beban target", "6.2% turnover · Review quota load"], stageIdx: 0 },
          { title: ["Tim Gudang & Packing", "Warehouse & Packing"], meta: ["Turnover 3,8% · Terkendali", "3.8% turnover · Under control"], stageIdx: 1 }
        ]
      },
      happyhere: {
        kpiLabel: ["Agenda Tim", "Team Events"], listTitle: ["Portal Kegiatan & Anggaran", "Events & Budget Portal"], addLabel: ["Agenda", "Event"],
        field1: ["Nama Kegiatan", "Event Name"], ph1: ["Pelatihan Excel & Otomasi", "Excel & Automation Workshop"],
        field2: ["Panitia & Anggaran", "Lead & Budget"], ph2: ["PIC: HR · Rp 2.500.000", "Lead: HR · IDR 2.5M"],
        stages: [["Usulan", "Proposed"], ["Disetujui", "Approved"], ["Terlaksana", "Completed"]],
        items: [
          { title: ["Gathering Tim Tahunan", "Annual Team Gathering"], meta: ["Panitia 4 orang · Anggaran Rp 8 jt", "4 organizers · Budget IDR 8M"], stageIdx: 1 },
          { title: ["Sesi Berbagi Bulanan", "Monthly Sharing Session"], meta: ["Jumat minggu ke-3 · Rp 500 rb", "3rd Friday · IDR 500k"], stageIdx: 0 },
          { title: ["Acara Kebersamaan Kuartal", "Quarterly Team Lunch"], meta: ["Dokumentasi & SPJ lengkap", "Photos & receipts archived"], stageIdx: 2 }
        ]
      },
      "sales-crm": {
        kpiLabel: ["Prospek Aktif", "Active Deals"], listTitle: ["Pipeline Penjualan B2B", "B2B Sales Pipeline"], addLabel: ["Prospek", "Deal"],
        field1: ["Nama Calon Klien", "Company / Prospect"], ph1: ["CV Karya Mandiri", "CV Karya Mandiri"],
        field2: ["Estimasi Nilai", "Deal Value & Note"], ph2: ["Rp 18.000.000 · Follow-up", "IDR 18M · Follow-up"],
        stages: [["Kontak Awal", "Lead"], ["Proposal", "Proposal"], ["Negosiasi", "Negotiation"], ["Closing", "Won"]],
        items: [
          { title: ["PT Sinar Maju", "PT Sinar Maju"], meta: ["Nilai Rp 45.000.000 · Jadwal meeting", "Value IDR 45M · Meeting booked"], stageIdx: 2 },
          { title: ["CV Karya Jaya", "CV Karya Jaya"], meta: ["Nilai Rp 28.000.000 · PO diterima", "Value IDR 28M · PO received"], stageIdx: 3 },
          { title: ["Toko Berkah Abadi", "Toko Berkah Abadi"], meta: ["Nilai Rp 15.000.000 · Kirim penawaran", "Value IDR 15M · Quote sent"], stageIdx: 1 }
        ]
      },
      leads: {
        kpiLabel: ["Calon Pelanggan", "Total Leads"], listTitle: ["Leads Masuk Semua Kanal", "Unified Lead Inbox"], addLabel: ["Calon Pelanggan", "Lead"],
        field1: ["Nama & Kebutuhan", "Name & Inquiry"], ph1: ["Ibu Lina - Paket Katering 50 pax", "Lina - 50-pax Catering Quote"],
        field2: ["Sumber Kanal", "Source Channel"], ph2: ["WhatsApp · Baru masuk", "WhatsApp · New"],
        stages: [["Baru Masuk", "New"], ["Dihubungi", "Contacted"], ["Jadi Order", "Converted"]],
        items: [
          { title: ["Kak Nadia - Tanya Harga Grosir", "Nadia - Wholesale Pricing"], meta: ["Sumber: WhatsApp · 10 mnt lalu", "Source: WhatsApp · 10m ago"], stageIdx: 0 },
          { title: ["Pak Agus - Minta Katalog", "Agus - Catalog Request"], meta: ["Sumber: Instagram DM", "Source: Instagram DM"], stageIdx: 1 },
          { title: ["Kantor Maju - Pesan Rutin", "Maju Office - Repeat Order"], meta: ["Sumber: Form Website", "Source: Web Form"], stageIdx: 2 }
        ]
      }
    };

    if (WORKFLOWS[slug]) return mountWorkflowBoard(root, WORKFLOWS[slug]);

    const ANALYTICS = {
      "root-cause": {
        chartTitle: ["Kontribusi Perubahan Omzet per Cabang", "Revenue Contribution by Branch"],
        format: (v) => rp(v),
        kpis: (f) => [
          { label: ["Omzet Periode", "Period Revenue"], value: rp(86000000 * f) },
          { label: ["Cabang Terkuat", "Top Branch"], value: tx("Cabang Utama", "Main Branch") },
          { label: ["Fokus Perbaikan", "Needs Attention"], value: tx("Cabang Selatan (-8%)", "South Branch (-8%)") }
        ],
        rows: [
          { label: ["Cabang Utama", "Main Branch"], val: 42000000 },
          { label: ["Cabang Timur", "East Branch"], val: 28000000 },
          { label: ["Cabang Selatan", "South Branch"], val: 16000000 }
        ]
      },
      trend: {
        chartTitle: ["Proyeksi Omzet Mingguan", "Weekly Revenue Forecast"],
        format: (v) => rp(v),
        kpis: (f) => [
          { label: ["Estimasi Bulan Ini", "Monthly Estimate"], value: rp(112000000 * f) },
          { label: ["Pertumbuhan Tren", "Trend Growth"], value: "+16.4%" },
          { label: ["Puncak Ramai", "Peak Window"], value: tx("Akhir Bulan", "Month End") }
        ],
        rows: [
          { label: ["Minggu 1", "Week 1"], val: 22000000 },
          { label: ["Minggu 2", "Week 2"], val: 25500000 },
          { label: ["Minggu 3", "Week 3"], val: 29000000 },
          { label: ["Minggu 4 (Proyeksi)", "Week 4 (Forecast)"], val: 35500000 }
        ]
      },
      "dash-ads": {
        chartTitle: ["Perbandingan Hasil per Kanal Iklan", "Attributed Revenue by Ad Channel"],
        format: (v) => rp(v),
        kpis: (f) => [
          { label: ["Biaya Iklan", "Ad Spend"], value: rp(8500000 * f) },
          { label: ["Omzet Terukur", "Attributed Sales"], value: rp(38400000 * f) },
          { label: ["Rata-rata ROAS", "Average ROAS"], value: "4.5x" }
        ],
        rows: [
          { label: ["Meta Ads (IG/FB)", "Meta Ads (IG/FB)"], val: 19200000 },
          { label: ["TikTok Ads", "TikTok Ads"], val: 12400000 },
          { label: ["Google Search", "Google Search"], val: 6800000 }
        ]
      },
      "dash-prod": {
        chartTitle: ["Laba Bersih per Kategori Produk", "Net Profit by Product Category"],
        format: (v) => rp(v),
        kpis: (f) => [
          { label: ["Produk Terlaris", "Top Seller"], value: tx("Paket Hemat A", "Value Bundle A") },
          { label: ["Laba Bersih Total", "Total Net Profit"], value: rp(27400000 * f) },
          { label: ["Margin Rata-rata", "Average Margin"], value: "34.2%" }
        ],
        rows: [
          { label: ["Paket Hemat A", "Value Bundle A"], val: 12800000 },
          { label: ["Minuman Signature", "Signature Drinks"], val: 9400000 },
          { label: ["Snack & Add-on", "Snacks & Add-ons"], val: 5200000 }
        ]
      },
      "dash-mrr": {
        chartTitle: ["Pendapatan Berulang per Paket Langganan", "Recurring Revenue by Plan"],
        format: (v) => rp(v),
        kpis: (f) => [
          { label: ["Pelanggan Aktif", "Active Accounts"], value: `${Math.round(74 * Math.min(f, 1.2))} ${tx("akun", "accounts")}` },
          { label: ["Pendapatan Berulang", "Monthly Recurring"], value: rp(36500000 * f) },
          { label: ["Tingkat Retensi", "Retention Rate"], value: "95.2%" }
        ],
        rows: [
          { label: ["Paket Bisnis Pro", "Business Pro Plan"], val: 19500000 },
          { label: ["Paket Starter", "Starter Plan"], val: 11200000 },
          { label: ["Add-on Maintenance", "Maintenance Add-on"], val: 5800000 }
        ]
      }
    };

    if (ANALYTICS[slug]) return mountAnalytics(root, ANALYTICS[slug]);
    return mountKasir(root);
  }

  let currentSlug = getSlug();
  populateSwitcher(currentSlug);
  renderApp(currentSlug);

  switcher.addEventListener("change", () => {
    currentSlug = switcher.value;
    const url = new URL(location.href);
    url.searchParams.set("app", currentSlug);
    history.pushState(null, "", url.toString());
    renderApp(currentSlug);
  });

  window.addEventListener("popstate", () => {
    currentSlug = getSlug();
    switcher.value = currentSlug;
    renderApp(currentSlug);
  });

  document.addEventListener("portfolio:langchange", () => {
    populateSwitcher(currentSlug);
    renderApp(currentSlug);
  });
})();
