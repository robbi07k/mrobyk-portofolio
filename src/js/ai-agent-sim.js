(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { i18n } = App;

  function isEn() {
    return i18n && i18n.getLang() === "en";
  }

  function tx(idText, enText) {
    return isEn() ? enText : idText;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  const SCENARIOS = [
    {
      id: "stok",
      labelId: "Cek stok",
      labelEn: "Check stock",
      cmdId: "Cek stok Susu UHT, Cup 16oz, dan Filter Oli #A2",
      cmdEn: "Check stock for UHT Milk, 16oz Cups, and Oil Filter #A2",
      agentId: "AI Agent membaca niat: query stok gudang (hanya baca, tanpa ubah data)",
      agentEn: "AI Agent parses intent: read warehouse inventory (read-only)",
      dbId: "Database [stok_gudang]: Susu UHT = 42L, Cup 16oz = 110 pcs, Filter Oli #A2 = 8 pcs",
      dbEn: "Database [warehouse_stock]: UHT Milk = 42L, 16oz Cups = 110 pcs, Oil Filter #A2 = 8 pcs",
      replyId: "Stok aman: Susu UHT sisa 42 liter, Cup 16oz sisa 110 pcs, Filter Oli #A2 sisa 8 pcs.",
      replyEn: "Stock healthy: UHT Milk 42L, 16oz Cups 110 pcs, Oil Filter #A2 8 pcs remaining."
    },
    {
      id: "order",
      labelId: "Catat order",
      labelEn: "Log order",
      cmdId: "Catat order 25 box Paket A untuk Toko Maju",
      cmdEn: "Log order: 25 boxes of Pack A for Toko Maju",
      agentId: "AI Agent validasi harga & stok, lalu tahan sebagai draf karena mengubah data transaksi",
      agentEn: "AI Agent validates pricing & stock, and stages a draft awaiting approval",
      dbId: "Database [draf_order]: #ORD-208 · Toko Maju · 25 box · Rp 875.000 (Status: Menunggu Persetujuan)",
      dbEn: "Database [draft_orders]: #ORD-208 · Toko Maju · 25 boxes · IDR 875,000 (Pending Approval)",
      replyId: "Draf order #ORD-208 untuk Toko Maju (25 box · Rp 875.000) siap disimpan. Aksi penting menunggu persetujuan Anda.",
      replyEn: "Draft order #ORD-208 for Toko Maju (25 boxes · IDR 875,000) is ready. Confirm approval before saving to database.",
      approval: {
        actionId: "Simpan order #ORD-208 ke database",
        actionEn: "Save order #ORD-208 to database",
        approvedReplyId: "Disetujui! Order #ORD-208 resmi tercatat di database usaha dan stok otomatis diperbarui.",
        approvedReplyEn: "Approved! Order #ORD-208 is now saved to the business database and stock updated.",
        delta: { orders: 1 }
      }
    },
    {
      id: "rekap",
      labelId: "Rekap harian",
      labelEn: "Daily recap",
      cmdId: "Kirim rekap operasional & penjualan hari ini",
      cmdEn: "Send today's operations and sales recap",
      agentId: "AI Agent merangkum nota masuk, kas, dan status pengiriman hari ini",
      agentEn: "AI Agent summarizes today's receipts, cash drawer, and fulfillment",
      dbId: "Database [rekap_harian]: 34 nota · Omzet Rp 4.280.000 · Tunai Rp 1.450.000 · Non-tunai Rp 2.830.000",
      dbEn: "Database [daily_summary]: 34 receipts · Revenue IDR 4,280,000 · Cash IDR 1,450,000 · Cashless IDR 2,830,000",
      replyId: "Rekap hari ini: 34 transaksi (total Rp 4.280.000). Tunai Rp 1.450.000, QRIS/transfer Rp 2.830.000. Semua kasir sudah tutup buku.",
      replyEn: "Today's recap: 34 orders totaling IDR 4,280,000 (IDR 1,450,000 cash, IDR 2,830,000 cashless). All outlets balanced."
    },
    {
      id: "tagihan",
      labelId: "Pengingat tagihan",
      labelEn: "Invoice reminders",
      cmdId: "Cek tagihan jatuh tempo minggu ini & siapkan pengingat",
      cmdEn: "Check invoices due this week & prepare reminders",
      agentId: "AI Agent memeriksa daftar piutang jatuh tempo dan menyiapkan draf pesan ke klien",
      agentEn: "AI Agent scans overdue receivables and drafts client reminder messages",
      dbId: "Database [piutang]: 3 invoice jatuh tempo (CV Karya Rp 6,2 jt · Toko Indah Rp 4,8 jt · Bengkel Jaya Rp 3,5 jt)",
      dbEn: "Database [invoices]: 3 due invoices (CV Karya IDR 6.2M · Toko Indah IDR 4.8M · Bengkel Jaya IDR 3.5M)",
      replyId: "Ada 3 tagihan jatuh tempo (total Rp 14.500.000). Pengiriman pengingat WhatsApp ke pelanggan menunggu persetujuan Anda.",
      replyEn: "Found 3 due invoices (IDR 14,500,000 total). Sending customer reminders requires your approval.",
      approval: {
        actionId: "Kirim pengingat ke 3 pelanggan",
        actionEn: "Send reminders to 3 customers",
        approvedReplyId: "Disetujui! Pengingat tagihan terjadwal dikirim via chat resmi usaha dan status piutang diperbarui.",
        approvedReplyEn: "Approved! Payment reminders have been queued via your official chat channel and logged.",
        delta: { remindersSent: 1 }
      }
    },
    {
      id: "maintenance",
      labelId: "Jadwal maintenance alat",
      labelEn: "Maintenance schedule",
      cmdId: "Cek jadwal maintenance alat minggu ini",
      cmdEn: "Check equipment maintenance schedule this week",
      agentId: "AI Agent membaca jadwal servis berkala dari kalender & database aset",
      agentEn: "AI Agent checks preventive maintenance logs from calendar & asset DB",
      dbId: "Database [aset_alat]: Genset B12 (Jatuh tempo 12 Des) · Kompresor #2 (Aman, 24 Des) · Chiller Utama (Aman)",
      dbEn: "Database [equipment_assets]: Genset B12 (Due Dec 12) · Compressor #2 (OK, Dec 24) · Main Chiller (OK)",
      replyId: "Jadwal dekat ini: Genset B12 perlu ganti oli & cek filter pada 12 Des (2 hari lagi). Kompresor #2 terjadwal 24 Des.",
      replyEn: "Upcoming service: Genset B12 is due for oil & filter service on Dec 12 (in 2 days). Compressor #2 is due Dec 24."
    },
    {
      id: "kerusakan",
      labelId: "Laporan kerusakan unit",
      labelEn: "Unit breakdown report",
      cmdId: "Lapor unit Forklift 03 hidrolik bocor di gudang B",
      cmdEn: "Report Unit Forklift 03 hydraulic leak in Warehouse B",
      agentId: "AI Agent mencatat detail unit & prioritas tinggi, lalu minta konfirmasi pembukaan tiket servis",
      agentEn: "AI Agent extracts unit ID & severity, then requests confirmation to open a repair ticket",
      dbId: "Database [tiket_alat]: Draf #MT-109 · Forklift 03 · Hidrolik bocor · Prioritas Tinggi (Menunggu Persetujuan)",
      dbEn: "Database [repair_tickets]: Draft #MT-109 · Forklift 03 · Hydraulic leak · High Priority (Pending Approval)",
      replyId: "Laporan kerusakan Forklift 03 (hidrolik bocor) dicatat ke draf tiket #MT-109. Setujui untuk mengirim tugas ke teknisi?",
      replyEn: "Forklift 03 breakdown (hydraulic leak) logged in draft ticket #MT-109. Approve to dispatch the maintenance technician?",
      approval: {
        actionId: "Terbitkan tiket #MT-109 ke teknisi",
        actionEn: "Dispatch ticket #MT-109 to technician",
        approvedReplyId: "Disetujui! Tiket #MT-109 aktif dan diteruskan ke grup teknisi serta kalender perbaikan.",
        approvedReplyEn: "Approved! Ticket #MT-109 is now active and assigned to the maintenance team.",
        delta: { tickets: 1 }
      }
    }
  ];

  function matchScenario(inputText) {
    const low = inputText.toLowerCase();
    if (/stok|stock|gudang|susu|cup|oli|filter/.test(low)) return SCENARIOS[0];
    if (/order|pesanan|catat|box|toko maju/.test(low)) return SCENARIOS[1];
    if (/rekap|recap|omzet|laporan hari|harian|sales|summary/.test(low)) return SCENARIOS[2];
    if (/tagih|invoice|piutang|jatuh tempo|bayar|reminder|due/.test(low)) return SCENARIOS[3];
    if (/maint|servis|jadwal|genset|kompresor|alat|service/.test(low)) return SCENARIOS[4];
    if (/rusak|kerusakan|lapor|forklift|bocor|unit|breakdown|repair/.test(low)) return SCENARIOS[5];
    return null;
  }

  function mountAiAgentSim(container) {
    if (!container) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dbState = {
      orders: 12,
      dueInvoices: 3,
      tickets: 1
    };

    const messages = [
      {
        role: "bot",
        metaId: "Simulasi · Siap menerima perintah chat",
        metaEn: "Simulation · Ready for chat commands",
        textId: "Ketuk salah satu skenario di atas atau ketik perintah chat untuk melihat alur Chat > AI Agent > Database > Balasan.",
        textEn: "Tap a scenario above or type a chat command to trace the Chat > AI Agent > Database > Reply flow."
      }
    ];

    let activeStep = 0; // 0 = idle, 1..4 = pipeline step
    let activeTrace = {
      step1Id: "Pesan masuk",
      step1En: "Incoming chat",
      step2Id: "Cek aturan & pengguna",
      step2En: "Check user & intent",
      step3Id: "Database khusus usaha",
      step3En: "Dedicated business DB",
      step4Id: "Balasan siap",
      step4En: "Verified reply"
    };
    let pendingApproval = null;
    let stepTimer = null;

    function runPipelineAnimation(onComplete) {
      if (stepTimer) clearTimeout(stepTimer);
      if (still) {
        activeStep = 4;
        draw();
        if (onComplete) onComplete();
        return;
      }
      activeStep = 1;
      draw();
      stepTimer = setTimeout(() => {
        activeStep = 2;
        draw();
        stepTimer = setTimeout(() => {
          activeStep = 3;
          draw();
          stepTimer = setTimeout(() => {
            activeStep = 4;
            if (onComplete) onComplete();
            draw();
          }, 150);
        }, 150);
      }, 150);
    }

    function sendCommand(rawText, presetScenario) {
      const clean = rawText.trim();
      if (!clean) return;
      const scenario = presetScenario || matchScenario(clean);

      messages.push({ role: "user", text: clean });
      pendingApproval = null;

      if (scenario) {
        activeTrace = {
          step1Id: `"${clean}"`,
          step1En: `"${clean}"`,
          step2Id: scenario.agentId,
          step2En: scenario.agentEn,
          step3Id: scenario.dbId,
          step3En: scenario.dbEn,
          step4Id: "Balasan dikirim ke chat",
          step4En: "Reply sent to chat"
        };
        runPipelineAnimation(() => {
          messages.push({
            role: "bot",
            metaId: scenario.dbId,
            metaEn: scenario.dbEn,
            textId: scenario.replyId,
            textEn: scenario.replyEn
          });
          if (scenario.approval) {
            pendingApproval = { scenario, handled: false };
          }
        });
      } else {
        activeTrace = {
          step1Id: `"${clean}"`,
          step1En: `"${clean}"`,
          step2Id: "AI Agent periksa ruang lingkup & izin",
          step2En: "AI Agent validates scope & permissions",
          step3Id: "Tidak ada tabel contoh yang cocok",
          step3En: "No matching sample record found",
          step4Id: "Aman: tidak mengubah data",
          step4En: "Safe fallback: no DB write"
        };
        runPipelineAnimation(() => {
          messages.push({
            role: "bot",
            metaId: "Simulasi · Penjaga data aktif",
            metaEn: "Simulation · Safety guard active",
            textId: "Data untuk perintah tersebut belum tersedia di simulasi contoh. Coba pilih tombol skenario (cek stok, catat order, rekap harian, tagihan, maintenance, kerusakan unit).",
            textEn: "That specific command isn't in the sample database. Try one of the scenario buttons above (stock, order, daily recap, invoices, maintenance, breakdown)."
          });
        });
      }
    }

    function handleApproval(approved) {
      if (!pendingApproval || pendingApproval.handled) return;
      const sc = pendingApproval.scenario;
      pendingApproval.handled = true;

      if (approved) {
        if (sc.approval.delta.orders) dbState.orders += sc.approval.delta.orders;
        if (sc.approval.delta.remindersSent && dbState.dueInvoices > 0) dbState.dueInvoices -= 1;
        if (sc.approval.delta.tickets) dbState.tickets += sc.approval.delta.tickets;
        messages.push({
          role: "bot",
          metaId: "Disetujui pengguna · Database diperbarui",
          metaEn: "User approved · Database updated",
          textId: sc.approval.approvedReplyId,
          textEn: sc.approval.approvedReplyEn
        });
      } else {
        messages.push({
          role: "bot",
          metaId: "Dibatalkan pengguna · Data tidak berubah",
          metaEn: "Cancelled by user · No changes made",
          textId: "Aksi dibatalkan. Tidak ada perubahan yang disimpan ke database usaha.",
          textEn: "Action cancelled. No changes were written to your business database."
        });
      }
      pendingApproval = null;
      draw();
    }

    function draw() {
      const steps = [
        { num: 1, titleId: "Chat", titleEn: "Chat", subId: activeTrace.step1Id, subEn: activeTrace.step1En },
        { num: 2, titleId: "AI Agent", titleEn: "AI Agent", subId: activeTrace.step2Id, subEn: activeTrace.step2En },
        { num: 3, titleId: "Database", titleEn: "Database", subId: activeTrace.step3Id, subEn: activeTrace.step3En },
        { num: 4, titleId: "Balasan", titleEn: "Reply", subId: activeTrace.step4Id, subEn: activeTrace.step4En }
      ];

      container.innerHTML = `
        <div class="ai-sim" role="region" aria-label="${tx("Simulasi chat AI Agent", "AI Agent chat simulation")}">
          <div class="ai-sim__head">
            <div>
              <span class="ai-sim__badge">${tx("Simulasi", "Simulation")}</span>
              <h3>${tx("Demo Alur Perintah Lewat Chat", "Interactive Chat Command Demo")}</h3>
            </div>
            <div class="ai-sim__stats" aria-label="${tx("Status data contoh", "Sample database metrics")}">
              <span><small>${tx("Order hari ini", "Today's orders")}</small><b>${dbState.orders}</b></span>
              <span><small>${tx("Tagihan perlu kirim", "Due reminders")}</small><b>${dbState.dueInvoices}</b></span>
              <span><small>${tx("Tiket alat", "Unit tickets")}</small><b>${dbState.tickets}</b></span>
            </div>
          </div>

          <div class="ai-flow" aria-label="${tx("Alur proses: Chat, AI Agent, Database, Balasan", "Process flow: Chat, AI Agent, Database, Reply")}">
            ${steps
              .map((s, idx) => {
                const stateClass = activeStep === s.num ? "is-active" : activeStep > s.num ? "is-done" : "";
                return `
                  <div class="ai-flow__step ${stateClass}">
                    <b>${s.num}. ${tx(s.titleId, s.titleEn)}</b>
                    <small>${escapeHtml(tx(s.subId, s.subEn))}</small>
                  </div>
                  ${idx < steps.length - 1 ? '<span class="ai-flow__arr" aria-hidden="true">&gt;</span>' : ""}
                `;
              })
              .join("")}
          </div>

          <div class="ai-sim__pills" role="group" aria-label="${tx("Pilih contoh perintah", "Choose sample command")}">
            ${SCENARIOS.map(
              (sc, i) => `<button type="button" class="ai-sim__pill" data-sc="${i}">${tx(sc.labelId, sc.labelEn)}</button>`
            ).join("")}
          </div>

          <div class="ai-sim__chat">
            ${messages
              .map((m) =>
                m.role === "user"
                  ? `<div class="ai-sim__msg ai-sim__msg--user">${escapeHtml(m.text)}</div>`
                  : `<div class="ai-sim__msg ai-sim__msg--bot"><small>${escapeHtml(tx(m.metaId, m.metaEn))}</small>${escapeHtml(tx(m.textId, m.textEn))}</div>`
              )
              .join("")}
            ${
              pendingApproval
                ? `
              <div class="ai-sim__approval">
                <span>${tx("Persetujuan diperlukan:", "Approval required:")} <b>${escapeHtml(tx(pendingApproval.scenario.approval.actionId, pendingApproval.scenario.approval.actionEn))}</b></span>
                <div class="ai-sim__approval-btns">
                  <button type="button" class="ai-sim__btn-ok" data-approve="1">${tx("Setujui", "Approve")}</button>
                  <button type="button" class="ai-sim__btn-no" data-approve="0">${tx("Batalkan", "Cancel")}</button>
                </div>
              </div>
            `
                : ""
            }
          </div>

          <form class="ai-sim__form">
            <label class="visually-hidden" for="ai-sim-in-${Math.abs(container.dataset.simId || 1)}">${tx("Tulis perintah chat simulasi", "Type a simulated chat command")}</label>
            <input id="ai-sim-in-${Math.abs(container.dataset.simId || 1)}" type="text" class="ai-sim__input" placeholder="${tx("Coba ketik: cek stok, catat order, rekap harian…", "Try typing: check stock, log order, daily recap…")}" autocomplete="off">
            <button type="submit" class="ai-sim__submit">${tx("Kirim", "Send")}</button>
          </form>
        </div>
      `;

      const chatBox = container.querySelector(".ai-sim__chat");
      if (chatBox) chatBox.scrollTop = chatBox.scrollHeight;

      container.querySelectorAll("[data-sc]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const sc = SCENARIOS[Number(btn.dataset.sc)];
          if (sc) sendCommand(tx(sc.cmdId, sc.cmdEn), sc);
        });
      });

      container.querySelectorAll("[data-approve]").forEach((btn) => {
        btn.addEventListener("click", () => {
          handleApproval(btn.dataset.approve === "1");
        });
      });

      const form = container.querySelector(".ai-sim__form");
      const input = container.querySelector(".ai-sim__input");
      if (form && input) {
        form.addEventListener("submit", (e) => {
          e.preventDefault();
          const val = input.value.trim();
          if (!val) return;
          input.value = "";
          sendCommand(val);
        });
      }
    }

    container._redrawAiSim = draw;
    draw();
  }

  function mountAiAgentPanel(container) {
    if (!container) return;
    const t = (key, fallback) => (i18n ? i18n.t(key) : fallback);

    function drawPanel() {
      container.innerHTML = `
        <div class="ai-layout">
          <div class="ai-panels">
            <div class="ai-box">
              <h3>${t("aiAgent.connTitle", "Bisa terhubung ke mana saja")}</h3>
              <div class="ai-conn-grid">
                <div class="ai-conn-row"><b>${t("aiAgent.connChatLabel", "Chat")}</b><span>${t("aiAgent.connChatVal", "WhatsApp, Telegram, Slack, Microsoft Teams, Email")}</span></div>
                <div class="ai-conn-row"><b>${t("aiAgent.connDataLabel", "Data")}</b><span>${t("aiAgent.connDataVal", "Database pribadi, spreadsheet")}</span></div>
                <div class="ai-conn-row"><b>${t("aiAgent.connWorkLabel", "Kerja")}</b><span>${t("aiAgent.connWorkVal", "Google Drive, Google Calendar")}</span></div>
                <div class="ai-conn-row"><b>${t("aiAgent.connSysLabel", "Sistem usaha")}</b><span>${t("aiAgent.connSysVal", "Kasir, ERP, akuntansi, marketplace (sesuai akses API yang tersedia)")}</span></div>
              </div>
            </div>

            <div class="ai-box">
              <h3>${t("aiAgent.useTitle", "Contoh kegunaan")}</h3>
              <div class="ai-use-grid">
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9Z"></path></svg></i><span>${t("aiAgent.u1", "Cek stok")}</span></div>
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 8h14l-1 12H6Z"></path></svg></i><span>${t("aiAgent.u2", "Catat order")}</span></div>
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 19h16M8 16v-4M13 16V8M18 16v-6"></path></svg></i><span>${t("aiAgent.u3", "Rekap harian")}</span></div>
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="8" width="18" height="12" rx="2"></rect></svg></i><span>${t("aiAgent.u4", "Pengingat tagihan")}</span></div>
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3.5" y="5" width="17" height="15" rx="2.5"></rect></svg></i><span>${t("aiAgent.u5", "Jadwal maintenance alat")}</span></div>
                <div class="ai-use-item"><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16.5h.01"></path></svg></i><span>${t("aiAgent.u6", "Laporan kerusakan unit")}</span></div>
              </div>
            </div>

            <div class="ai-box">
              <h3>${t("aiAgent.secTitle", "Keamanan")}</h3>
              <ul class="ai-sec-list">
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg><span>${t("aiAgent.sec1", "Server dan database khusus untuk tiap usaha")}</span></li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg><span>${t("aiAgent.sec2", "Hanya pengguna yang diizinkan")}</span></li>
                <li><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg><span>${t("aiAgent.sec3", "Aksi penting menunggu persetujuan")}</span></li>
              </ul>
            </div>
          </div>

          <div data-ai-sim="panel"></div>
        </div>
      `;
      const simEl = container.querySelector("[data-ai-sim]");
      if (simEl) {
        simEl.dataset.simId = container.dataset.simId || "panel";
        mountAiAgentSim(simEl);
      }
    }

    container._redrawAiPanel = drawPanel;
    drawPanel();
  }

  function initAiAgentSims() {
    document.querySelectorAll("[data-ai-sim]").forEach((el, idx) => {
      el.dataset.simId = String(idx + 1);
      mountAiAgentSim(el);
    });
  }

  document.addEventListener("portfolio:langchange", () => {
    document.querySelectorAll("[data-ai-panel]").forEach((el) => {
      if (typeof el._redrawAiPanel === "function") el._redrawAiPanel();
    });
    document.querySelectorAll("[data-ai-sim]").forEach((el) => {
      if (typeof el._redrawAiSim === "function") el._redrawAiSim();
    });
  });

  App.mountAiAgentSim = mountAiAgentSim;
  App.mountAiAgentPanel = mountAiAgentPanel;
  App.initAiAgentSims = initAiAgentSims;
  initAiAgentSims();
})();
