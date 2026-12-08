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

  const OPENING_CASH = 18500000;

  // Categories explicitly separate operating revenue/expense from financing & settlements.
  // Capital injection, loans, and receivable collections NEVER count as revenue in Profit & Loss.
  const CATEGORIES = [
    { key: "sales", dir: "in", isRevenue: true, id: "Penjualan", en: "Sales Revenue" },
    { key: "service", dir: "in", isRevenue: true, id: "Pendapatan Jasa", en: "Service Revenue" },
    { key: "capital", dir: "in", isRevenue: false, id: "Setor Modal Pemilik", en: "Owner Capital Injection" },
    { key: "loan", dir: "in", isRevenue: false, id: "Pinjaman Usaha", en: "Business Loan Inflow" },
    { key: "receivable", dir: "in", isRevenue: false, id: "Pembayaran Piutang", en: "Receivable Collection" },
    { key: "cogs", dir: "out", isExpense: true, id: "Bahan & Barang Dagang", en: "Supplies & Inventory" },
    { key: "payroll", dir: "out", isExpense: true, id: "Gaji Tim", en: "Team Payroll" },
    { key: "ops", dir: "out", isExpense: true, id: "Operasional (Listrik/Sewa)", en: "Operations (Utilities/Rent)" },
    { key: "debt-pay", dir: "out", isExpense: false, id: "Bayar Utang / Cicilan", en: "Payable / Loan Settlement" }
  ];

  const INITIAL_TXS = [
    { id: 1, date: "2026-11-04", cat: "sales", noteId: "Penjualan retail minggu 1 Nov", noteEn: "Nov week 1 retail sales", dir: "in", amount: 16400000 },
    { id: 2, date: "2026-11-08", cat: "cogs", noteId: "Kulakan stok & bahan Nov", noteEn: "Nov inventory restock", dir: "out", amount: 7200000 },
    { id: 3, date: "2026-11-18", cat: "service", noteId: "Paket pesanan katering", noteEn: "Catering order package", dir: "in", amount: 9800000 },
    { id: 4, date: "2026-11-25", cat: "payroll", noteId: "Gaji staf bulan November", noteEn: "November staff payroll", dir: "out", amount: 6400000 },
    { id: 5, date: "2026-11-28", cat: "ops", noteId: "Sewa tempat & listrik Nov", noteEn: "Nov rent & electricity", dir: "out", amount: 2800000 },
    { id: 6, date: "2026-12-01", cat: "capital", noteId: "Tambahan modal kerja pemilik", noteEn: "Owner working capital top-up", dir: "in", amount: 10000000 },
    { id: 7, date: "2026-12-03", cat: "sales", noteId: "Penjualan kasir & online Des", noteEn: "Dec POS & online sales", dir: "in", amount: 24500000 },
    { id: 8, date: "2026-12-04", cat: "cogs", noteId: "Belanja bahan mingguan", noteEn: "Weekly supplies purchase", dir: "out", amount: 9100000 },
    { id: 9, date: "2026-12-05", cat: "receivable", noteId: "Pelunasan tagihan Toko Berkah", noteEn: "Collection from Toko Berkah", dir: "in", amount: 3500000 },
    { id: 10, date: "2026-12-06", cat: "service", noteId: "Jasa pengiriman & langganan", noteEn: "Delivery & subscription fees", dir: "in", amount: 8600000 },
    { id: 11, date: "2026-12-07", cat: "ops", noteId: "Ongkir, internet & listrik Des", noteEn: "Dec shipping, internet & power", dir: "out", amount: 2450000 },
    { id: 12, date: "2026-12-08", cat: "payroll", noteId: "Pembayaran gaji awal Des", noteEn: "Early Dec team payroll", dir: "out", amount: 6500000 }
  ];

  const INITIAL_ACCOUNTS = [
    { id: "AR-01", kind: "ar", party: "CV Maju Bersama", due: "2026-12-06", amount: 4200000, overdue: true, settled: false, noteId: "Invoice order grosir #88", noteEn: "Wholesale invoice #88" },
    { id: "AR-02", kind: "ar", party: "Kafe Ruang Temu", due: "2026-12-10", amount: 2850000, overdue: false, settled: false, noteId: "Paket pasokan kopi Desember", noteEn: "Dec coffee supply order" },
    { id: "AP-01", kind: "ap", party: "PT Kemasan Jaya", due: "2026-12-07", amount: 3100000, overdue: true, settled: false, noteId: "Tagihan kemasan cup & box", noteEn: "Cup & carton packaging bill" },
    { id: "AP-02", kind: "ap", party: "CV Bahan Segar", due: "2026-12-14", amount: 2400000, overdue: false, settled: false, noteId: "Belanja bahan baku tempo 7 hr", noteEn: "7-day net raw materials bill" }
  ];

  function catMeta(key) {
    return CATEGORIES.find((c) => c.key === key) || CATEGORIES[0];
  }

  function monthLabel(ym) {
    const [y, m] = ym.split("-");
    const idx = Number(m) - 1;
    const monthsId = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agt", "Sep", "Okt", "Nov", "Des"];
    const monthsEn = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    const name = isEn() ? monthsEn[idx] || m : monthsId[idx] || m;
    return `${name} ${y}`;
  }

  function mountFinanceDemo(container) {
    if (!container) return;

    let activeSheet = "tx"; // tx | pnl | cashflow | dues | summary
    let transactions = INITIAL_TXS.map((t) => ({ ...t }));
    let accounts = INITIAL_ACCOUNTS.map((a) => ({ ...a }));
    let draftDir = "in";
    let draftCat = "sales";
    let toast = "";

    function computeMetrics() {
      let totalIn = 0;
      let totalOut = 0;
      let totalRev = 0;
      let totalExp = 0;
      let nonRevIn = 0;
      let nonExpOut = 0;

      const byMonth = {};

      transactions.forEach((t) => {
        const ym = (t.date || "2026-12").slice(0, 7);
        if (!byMonth[ym]) {
          byMonth[ym] = { rev: 0, exp: 0, cashIn: 0, cashOut: 0, nonRevIn: 0, nonExpOut: 0, cats: {} };
        }
        const m = byMonth[ym];
        const meta = catMeta(t.cat);
        m.cats[t.cat] = (m.cats[t.cat] || 0) + t.amount;

        if (t.dir === "in") {
          totalIn += t.amount;
          m.cashIn += t.amount;
          if (meta.isRevenue) {
            totalRev += t.amount;
            m.rev += t.amount;
          } else {
            nonRevIn += t.amount;
            m.nonRevIn += t.amount;
          }
        } else {
          totalOut += t.amount;
          m.cashOut += t.amount;
          if (meta.isExpense) {
            totalExp += t.amount;
            m.exp += t.amount;
          } else {
            nonExpOut += t.amount;
            m.nonExpOut += t.amount;
          }
        }
      });

      const months = Object.keys(byMonth).sort();
      const latestYm = months[months.length - 1] || "2026-12";
      const openAr = accounts.filter((a) => a.kind === "ar" && !a.settled).reduce((s, a) => s + a.amount, 0);
      const openAp = accounts.filter((a) => a.kind === "ap" && !a.settled).reduce((s, a) => s + a.amount, 0);

      return {
        totalIn,
        totalOut,
        totalRev,
        totalExp,
        netProfit: totalRev - totalExp,
        nonRevIn,
        nonExpOut,
        endingCash: OPENING_CASH + totalIn - totalOut,
        byMonth,
        months,
        latestYm,
        openAr,
        openAp
      };
    }

    function draw() {
      const stats = computeMetrics();
      const catsForDir = CATEGORIES.filter((c) => c.dir === draftDir);
      if (!catsForDir.some((c) => c.key === draftCat)) draftCat = catsForDir[0].key;

      const sheets = [
        { key: "tx", id: "1. Input & Transaksi", en: "1. Input & Ledger" },
        { key: "pnl", id: "2. Laba Rugi", en: "2. Profit & Loss" },
        { key: "cashflow", id: "3. Arus Kas", en: "3. Cash Flow" },
        { key: "dues", id: "4. Piutang & Utang", en: "4. Due Accounts" },
        { key: "summary", id: "5. Ringkasan Pemilik", en: "5. Owner Summary" }
      ];

      let sheetBody = "";

      if (activeSheet === "tx") {
        sheetBody = `
          <div class="fin-split">
            <form class="fin-form" id="fin-tx-form">
              <h3>${tx("Input Transaksi Sekali", "Single Transaction Entry")}</h3>
              <p class="fin-hint">${tx(
                "Catat transaksi sekali: Laba Rugi, Arus Kas, dan Ringkasan Pemilik terhitung otomatis.",
                "Record once: Profit & Loss, Cash Flow, and Owner Summary recalculate automatically."
              )}</p>
              <div class="fin-field-row">
                <div class="fin-field">
                  <label for="fin-date">${tx("Tanggal", "Date")}</label>
                  <input id="fin-date" type="date" class="fin-input" value="2026-12-08" required>
                </div>
                <div class="fin-field">
                  <label for="fin-dir">${tx("Jenis Arus", "Direction")}</label>
                  <select id="fin-dir" class="fin-select">
                    <option value="in" ${draftDir === "in" ? "selected" : ""}>${tx("Kas Masuk", "Cash In")}</option>
                    <option value="out" ${draftDir === "out" ? "selected" : ""}>${tx("Kas Keluar", "Cash Out")}</option>
                  </select>
                </div>
              </div>
              <div class="fin-field">
                <label for="fin-cat">${tx("Kategori", "Category")}</label>
                <select id="fin-cat" class="fin-select">
                  ${catsForDir
                    .map(
                      (c) => `<option value="${c.key}" ${draftCat === c.key ? "selected" : ""}>${tx(c.id, c.en)}${
                        c.dir === "in" && !c.isRevenue ? tx(" (Non-Pendapatan)", " (Non-Revenue)") : ""
                      }</option>`
                    )
                    .join("")}
                </select>
              </div>
              <div class="fin-field">
                <label for="fin-note">${tx("Keterangan", "Description")}</label>
                <input id="fin-note" type="text" class="fin-input" required placeholder="${tx("Mis. Penjualan harian / Setor modal", "e.g. Daily sales / Capital top-up")}">
              </div>
              <div class="fin-field">
                <label for="fin-amt">${tx("Nominal", "Amount")}</label>
                <input id="fin-amt" type="number" class="fin-input" min="1000" step="10000" required value="1500000">
              </div>
              <button type="submit" class="fin-btn-primary">${tx("+ Simpan ke Buku Kas", "+ Add Transaction")}</button>
            </form>

            <div class="fin-sheet-card">
              <div class="fin-card-head">
                <h3>${tx("Daftar Transaksi", "Transaction Register")} (${transactions.length})</h3>
                <small>${tx("Urutan terbaru di atas", "Newest first")}</small>
              </div>
              <div class="fin-table-wrap">
                <table class="fin-table">
                  <thead>
                    <tr>
                      <th>${tx("Tanggal", "Date")}</th>
                      <th>${tx("Kategori", "Category")}</th>
                      <th>${tx("Keterangan", "Description")}</th>
                      <th>${tx("Masuk / Keluar", "In / Out")}</th>
                      <th class="num">${tx("Nominal", "Amount")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${[...transactions]
                      .reverse()
                      .map((t) => {
                        const m = catMeta(t.cat);
                        return `
                          <tr>
                            <td class="mono">${esc(t.date)}</td>
                            <td>
                              <span class="fin-cat-tag">${esc(tx(m.id, m.en))}</span>
                              ${t.dir === "in" && !m.isRevenue ? `<small class="fin-nonrev">${tx("Non-pendapatan", "Non-revenue")}</small>` : ""}
                            </td>
                            <td>${esc(tx(t.noteId, t.noteEn))}</td>
                            <td><span class="fin-dir ${t.dir === "in" ? "is-in" : "is-out"}">${t.dir === "in" ? tx("Masuk", "In") : tx("Keluar", "Out")}</span></td>
                            <td class="num"><b>${rp(t.amount)}</b></td>
                          </tr>
                        `;
                      })
                      .join("")}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        `;
      } else if (activeSheet === "pnl") {
        const latest = stats.byMonth[stats.latestYm];
        const prevYm = stats.months.length > 1 ? stats.months[stats.months.length - 2] : null;
        const prev = prevYm ? stats.byMonth[prevYm] : null;
        sheetBody = `
          <div class="fin-sheet-card">
            <div class="fin-card-head">
              <h3>${tx("Laporan Laba Rugi Sederhana per Bulan", "Monthly Profit & Loss Statement")}</h3>
              <small>${tx("Modal, pinjaman & bayar piutang tidak dihitung sebagai pendapatan", "Capital, loans & receivable collections excluded from revenue")}</small>
            </div>
            <div class="fin-table-wrap">
              <table class="fin-table">
                <thead>
                  <tr>
                    <th>${tx("Pos Laporan", "Line Item")}</th>
                    ${prev ? `<th class="num">${monthLabel(prevYm)}</th>` : ""}
                    <th class="num">${monthLabel(stats.latestYm)}</th>
                    <th class="num">${tx("Total Periode", "Total Period")}</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td><b>${tx("Pendapatan Penjualan", "Sales Revenue")}</b></td>
                    ${prev ? `<td class="num">${rp(prev.cats.sales || 0)}</td>` : ""}
                    <td class="num">${rp(latest.cats.sales || 0)}</td>
                    <td class="num">${rp(transactions.filter((t) => t.cat === "sales").reduce((s, t) => s + t.amount, 0))}</td>
                  </tr>
                  <tr>
                    <td><b>${tx("Pendapatan Jasa / Layanan", "Service Revenue")}</b></td>
                    ${prev ? `<td class="num">${rp(prev.cats.service || 0)}</td>` : ""}
                    <td class="num">${rp(latest.cats.service || 0)}</td>
                    <td class="num">${rp(transactions.filter((t) => t.cat === "service").reduce((s, t) => s + t.amount, 0))}</td>
                  </tr>
                  <tr class="fin-subtotal">
                    <td><b>${tx("Total Pendapatan Usaha", "Total Operating Revenue")}</b></td>
                    ${prev ? `<td class="num"><b>${rp(prev.rev)}</b></td>` : ""}
                    <td class="num"><b>${rp(latest.rev)}</b></td>
                    <td class="num"><b>${rp(stats.totalRev)}</b></td>
                  </tr>
                  <tr>
                    <td>${tx("Bahan & Barang Dagang", "Supplies & Inventory")}</td>
                    ${prev ? `<td class="num">-${rp(prev.cats.cogs || 0)}</td>` : ""}
                    <td class="num">-${rp(latest.cats.cogs || 0)}</td>
                    <td class="num">-${rp(transactions.filter((t) => t.cat === "cogs").reduce((s, t) => s + t.amount, 0))}</td>
                  </tr>
                  <tr>
                    <td>${tx("Gaji Tim", "Team Payroll")}</td>
                    ${prev ? `<td class="num">-${rp(prev.cats.payroll || 0)}</td>` : ""}
                    <td class="num">-${rp(latest.cats.payroll || 0)}</td>
                    <td class="num">-${rp(transactions.filter((t) => t.cat === "payroll").reduce((s, t) => s + t.amount, 0))}</td>
                  </tr>
                  <tr>
                    <td>${tx("Operasional (Listrik/Sewa/Ongkir)", "Operations (Utilities/Rent)")}</td>
                    ${prev ? `<td class="num">-${rp(prev.cats.ops || 0)}</td>` : ""}
                    <td class="num">-${rp(latest.cats.ops || 0)}</td>
                    <td class="num">-${rp(transactions.filter((t) => t.cat === "ops").reduce((s, t) => s + t.amount, 0))}</td>
                  </tr>
                  <tr class="fin-subtotal">
                    <td><b>${tx("Total Beban Usaha", "Total Operating Expenses")}</b></td>
                    ${prev ? `<td class="num"><b>-${rp(prev.exp)}</b></td>` : ""}
                    <td class="num"><b>-${rp(latest.exp)}</b></td>
                    <td class="num"><b>-${rp(stats.totalExp)}</b></td>
                  </tr>
                  <tr class="fin-grand">
                    <td><b>${tx("Laba / Rugi Bersih Usaha", "Net Operating Profit")}</b></td>
                    ${prev ? `<td class="num"><b>${rp(prev.rev - prev.exp)}</b></td>` : ""}
                    <td class="num"><b>${rp(latest.rev - latest.exp)}</b></td>
                    <td class="num"><b>${rp(stats.netProfit)}</b></td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div class="fin-guard-note">
              ${tx(
                `Catatan formula: Kas masuk non-pendapatan (Modal/Pinjaman/Bayar Piutang) sebesar ${rp(stats.nonRevIn)} otomatis dipisahkan ke Arus Kas dan tidak menambah Pendapatan Usaha.`,
                `Formula note: Non-revenue cash inflows (Capital/Loans/Receivable payments) totaling ${rp(stats.nonRevIn)} are routed to Cash Flow and excluded from Operating Revenue.`
              )}
            </div>
          </div>
        `;
      } else if (activeSheet === "cashflow") {
        let running = OPENING_CASH;
        const rows = transactions.map((t) => {
          running += t.dir === "in" ? t.amount : -t.amount;
          return { ...t, balanceAfter: running };
        });
        sheetBody = `
          <div class="fin-sheet-card">
            <div class="fin-card-head">
              <h3>${tx("Laporan Arus Kas & Saldo Berjalan", "Cash Flow & Running Balance")}</h3>
              <small>${tx("Semua kas masuk & keluar termasuk modal, pinjaman, dan pembayaran piutang/utang", "Includes all cash movements including capital, loans, and collections")}</small>
            </div>
            <div class="fin-cf-summary">
              <div><small>${tx("Saldo Awal", "Opening Cash")}</small><b>${rp(OPENING_CASH)}</b></div>
              <div><small>${tx("Total Kas Masuk", "Total Cash In")}</small><b class="pos">+${rp(stats.totalIn)}</b></div>
              <div><small>${tx("Total Kas Keluar", "Total Cash Out")}</small><b class="neg">-${rp(stats.totalOut)}</b></div>
              <div><small>${tx("Saldo Kas Akhir", "Ending Cash")}</small><b>${rp(stats.endingCash)}</b></div>
            </div>
            <div class="fin-table-wrap">
              <table class="fin-table">
                <thead>
                  <tr>
                    <th>${tx("Tanggal", "Date")}</th>
                    <th>${tx("Kategori & Keterangan", "Category & Note")}</th>
                    <th class="num">${tx("Kas Masuk", "Cash In")}</th>
                    <th class="num">${tx("Kas Keluar", "Cash Out")}</th>
                    <th class="num">${tx("Saldo Kas", "Balance")}</th>
                  </tr>
                </thead>
                <tbody>
                  ${rows
                    .reverse()
                    .map((r) => {
                      const m = catMeta(r.cat);
                      return `
                        <tr>
                          <td class="mono">${esc(r.date)}</td>
                          <td><b>${esc(tx(m.id, m.en))}</b> · <small>${esc(tx(r.noteId, r.noteEn))}</small></td>
                          <td class="num pos">${r.dir === "in" ? "+" + rp(r.amount) : "-"}</td>
                          <td class="num neg">${r.dir === "out" ? "-" + rp(r.amount) : "-"}</td>
                          <td class="num"><b>${rp(r.balanceAfter)}</b></td>
                        </tr>
                      `;
                    })
                    .join("")}
                </tbody>
              </table>
            </div>
          </div>
        `;
      } else if (activeSheet === "dues") {
        sheetBody = `
          <div class="fin-sheet-card">
            <div class="fin-card-head">
              <h3>${tx("Piutang & Utang yang Jatuh Tempo", "Due Receivables & Payables")}</h3>
              <small>${tx("Pelunasan piutang menambah Kas tetapi tidak mengubah Pendapatan", "Settling a receivable adds Cash without inflating Operating Revenue")}</small>
            </div>
            <div class="fin-dues-grid">
              <div>
                <h4>${tx("Piutang Pelanggan", "Receivables (Owed to You)")} · ${rp(stats.openAr)}</h4>
                <div class="fin-due-list">
                  ${accounts
                    .filter((a) => a.kind === "ar")
                    .map(
                      (a) => `
                    <div class="fin-due-item ${a.settled ? "is-done" : a.overdue ? "is-late" : ""}">
                      <div>
                        <b>${esc(a.party)} — ${rp(a.amount)}</b>
                        <small>${esc(tx(a.noteId, a.noteEn))} · ${tx("Tempo:", "Due:")} ${esc(a.due)}</small>
                      </div>
                      ${
                        a.settled
                          ? `<span class="fin-status-done">${tx("Lunas", "Settled")}</span>`
                          : `<button type="button" class="fin-act-btn" data-settle="${a.id}">${tx("Terima Pembayaran", "Record Payment")}</button>`
                      }
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
              <div>
                <h4>${tx("Utang ke Supplier", "Payables (Owed to Suppliers)")} · ${rp(stats.openAp)}</h4>
                <div class="fin-due-list">
                  ${accounts
                    .filter((a) => a.kind === "ap")
                    .map(
                      (a) => `
                    <div class="fin-due-item ${a.settled ? "is-done" : a.overdue ? "is-late" : ""}">
                      <div>
                        <b>${esc(a.party)} — ${rp(a.amount)}</b>
                        <small>${esc(tx(a.noteId, a.noteEn))} · ${tx("Tempo:", "Due:")} ${esc(a.due)}</small>
                      </div>
                      ${
                        a.settled
                          ? `<span class="fin-status-done">${tx("Lunas", "Paid")}</span>`
                          : `<button type="button" class="fin-act-btn" data-settle="${a.id}">${tx("Bayar Tagihan", "Mark Paid")}</button>`
                      }
                    </div>
                  `
                    )
                    .join("")}
                </div>
              </div>
            </div>
          </div>
        `;
      } else {
        const marginPct = stats.totalRev ? Math.round((stats.netProfit / stats.totalRev) * 100) : 0;
        const netAfterPayables = stats.endingCash + stats.openAr - stats.openAp;
        sheetBody = `
          <div class="fin-sheet-card">
            <div class="fin-card-head">
              <h3>${tx("Ringkasan untuk Pemilik Usaha", "Owner Executive Summary")}</h3>
              <small>${tx("Terhitung langsung dari daftar transaksi & tagihan aktif", "Calculated directly from active transactions and due accounts")}</small>
            </div>
            <div class="fin-summary-cards">
              <div class="fin-sum-box">
                <small>${tx("Margin Laba Usaha", "Operating Margin")}</small>
                <b>${marginPct}%</b>
                <p>${tx(`Dari ${rp(stats.totalRev)} pendapatan usaha`, `From ${rp(stats.totalRev)} operating revenue`)}</p>
              </div>
              <div class="fin-sum-box">
                <small>${tx("Kas Masuk Non-Pendapatan", "Non-Revenue Cash In")}</small>
                <b>${rp(stats.nonRevIn)}</b>
                <p>${tx("Modal, pinjaman & bayar piutang dipisah dari laba", "Capital, loans & collections kept out of profit")}</p>
              </div>
              <div class="fin-sum-box">
                <small>${tx("Posisi Kas Setelah Tagihan", "Net Cash Position After Dues")}</small>
                <b>${rp(netAfterPayables)}</b>
                <p>${tx(`Kas ${rp(stats.endingCash)} + Piutang ${rp(stats.openAr)} - Utang ${rp(stats.openAp)}`, `Cash ${rp(stats.endingCash)} + AR ${rp(stats.openAr)} - AP ${rp(stats.openAp)}`)}</p>
              </div>
            </div>
          </div>
        `;
      }

      container.innerHTML = `
        <div class="fin-wb" role="region" aria-label="${tx("Simulasi Laporan Keuangan Excel", "Excel Financial Report Simulation")}">
          <div class="fin-ribbon">
            <div class="fin-ribbon__left">
              <span class="fin-badge">${tx("Simulasi dengan data contoh", "Simulation with sample data")}</span>
              <span class="fin-fx"><i>fx</i> =SUMIFS(${tx("Transaksi", "Ledger")}, "${tx("Pendapatan", "Revenue")}")</span>
            </div>
            <button type="button" class="fin-reset" data-fin-reset>${tx("Reset data", "Reset data")}</button>
          </div>

          ${toast ? `<div class="inv-toast" role="status">${esc(toast)}</div>` : ""}

          <div class="inv-kpis">
            <div class="inv-kpi">
              <small>${tx("Pendapatan Usaha", "Operating Revenue")}</small>
              <b>${rp(stats.totalRev)}</b>
              <span>${tx("Tidak termasuk modal & pinjaman", "Excludes capital & loans")}</span>
            </div>
            <div class="inv-kpi">
              <small>${tx("Beban Operasional", "Operating Expenses")}</small>
              <b>${rp(stats.totalExp)}</b>
              <span>${tx("Bahan, gaji & biaya jalan", "Supplies, payroll & ops")}</span>
            </div>
            <div class="inv-kpi ${stats.netProfit >= 0 ? "" : "inv-kpi--warn"}">
              <small>${tx("Laba Bersih", "Net Profit")}</small>
              <b>${rp(stats.netProfit)}</b>
              <span>${tx("Pendapatan dikurangi beban", "Revenue minus expenses")}</span>
            </div>
            <div class="inv-kpi">
              <small>${tx("Saldo Kas", "Cash Balance")}</small>
              <b>${rp(stats.endingCash)}</b>
              <span>${tx(`Piutang ${rp(stats.openAr)} · Utang ${rp(stats.openAp)}`, `AR ${rp(stats.openAr)} · AP ${rp(stats.openAp)}`)}</span>
            </div>
          </div>

          <div class="fin-tabs" role="tablist" aria-label="${tx("Tab lembar kerja laporan", "Workbook report tabs")}">
            ${sheets
              .map(
                (s) => `<button type="button" role="tab" class="fin-tab" data-fin-tab="${s.key}" aria-selected="${activeSheet === s.key}">${tx(s.id, s.en)}</button>`
              )
              .join("")}
          </div>

          <div class="fin-sheet-wrap">
            ${sheetBody}
          </div>
        </div>
      `;

      container.querySelector("[data-fin-reset]")?.addEventListener("click", () => {
        transactions = INITIAL_TXS.map((t) => ({ ...t }));
        accounts = INITIAL_ACCOUNTS.map((a) => ({ ...a }));
        draftDir = "in";
        draftCat = "sales";
        toast = tx("Data lembar kerja dikembalikan ke kondisi awal.", "Workbook sample data reset.");
        draw();
      });

      container.querySelectorAll("[data-fin-tab]").forEach((btn) =>
        btn.addEventListener("click", () => {
          activeSheet = btn.getAttribute("data-fin-tab");
          toast = "";
          draw();
        })
      );

      const dirSel = container.querySelector("#fin-dir");
      const catSel = container.querySelector("#fin-cat");
      if (dirSel) {
        dirSel.addEventListener("change", () => {
          draftDir = dirSel.value;
          draftCat = CATEGORIES.find((c) => c.dir === draftDir).key;
          draw();
        });
      }
      if (catSel) {
        catSel.addEventListener("change", () => {
          draftCat = catSel.value;
        });
      }

      const form = container.querySelector("#fin-tx-form");
      if (form) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const date = container.querySelector("#fin-date")?.value || "2026-12-08";
          const dir = container.querySelector("#fin-dir")?.value || "in";
          const cat = container.querySelector("#fin-cat")?.value || (dir === "in" ? "sales" : "ops");
          const note = container.querySelector("#fin-note")?.value.trim();
          const amount = Number(container.querySelector("#fin-amt")?.value || 0);
          if (!note || amount <= 0) return;

          const meta = catMeta(cat);
          transactions.push({
            id: Date.now(),
            date,
            cat,
            noteId: note,
            noteEn: note,
            dir,
            amount
          });

          if (dir === "in" && !meta.isRevenue) {
            toast = tx(
              `Disimpan ke Arus Kas (+${rp(amount)}). Kategori "${meta.id}" tidak dihitung sebagai Pendapatan Laba Rugi.`,
              `Logged to Cash Flow (+${rp(amount)}). "${meta.en}" is excluded from Profit & Loss revenue.`
            );
          } else {
            toast = tx(
              `Transaksi "${note}" disimpan. Laba Rugi & Arus Kas diperbarui.`,
              `Transaction "${note}" saved. Profit & Loss and Cash Flow updated.`
            );
          }
          draw();
        });
      }

      container.querySelectorAll("[data-settle]").forEach((btn) =>
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-settle");
          const acc = accounts.find((a) => a.id === id && !a.settled);
          if (!acc) return;
          acc.settled = true;
          const isAr = acc.kind === "ar";
          transactions.push({
            id: Date.now(),
            date: "2026-12-08",
            cat: isAr ? "receivable" : "debt-pay",
            noteId: `${isAr ? "Pelunasan piutang" : "Bayar utang"} ${acc.party}`,
            noteEn: `${isAr ? "Collection from" : "Payment to"} ${acc.party}`,
            dir: isAr ? "in" : "out",
            amount: acc.amount
          });
          toast = isAr
            ? tx(
                `Piutang ${acc.party} lunas (+${rp(acc.amount)} ke Kas, bukan Pendapatan baru).`,
                `${acc.party} settled (+${rp(acc.amount)} to Cash, excluded from new Revenue).`
              )
            : tx(
                `Utang ke ${acc.party} dibayar (-${rp(acc.amount)} dari Kas).`,
                `Paid ${acc.party} (-${rp(acc.amount)} from Cash).`
              );
          draw();
        })
      );
    }

    container._redrawFinDemo = draw;
    draw();
  }

  document.addEventListener("portfolio:langchange", () => {
    document.querySelectorAll("[data-fin-demo]").forEach((el) => {
      if (typeof el._redrawFinDemo === "function") el._redrawFinDemo();
    });
  });

  App.mountFinanceDemo = mountFinanceDemo;
})();
