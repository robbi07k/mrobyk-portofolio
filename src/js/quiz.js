(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { OWNER, waUrl, i18n } = App;

  const BIZ_MAP = {
    toko: ["kasir", "inventory"],
    online: ["leads", "hpp"],
    fnb: ["tutup-toko", "hpp"],
    jasa: ["booking", "leads"],
    kos: ["property-kpi", "rental"],
    distributor: ["sales-crm", "commission"],
    kantor: ["payroll", "kanban"],
    lain: ["kasir", "root-cause"]
  };

  const PAIN_MAP = {
    stok: ["inventory", "kasir"],
    gaji: ["payroll", "hr-attrition"],
    kas: ["budget", "hpp"],
    laporan: ["root-cause", "trend"],
    chat: ["leads"],
    jadwal: ["booking", "kanban"]
  };

  const CHEV_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>`;

  function initQuiz(quiz, { scrollRoot, onSelectDemo } = {}) {
    if (!quiz) return null;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const doneBtn = quiz.querySelector(".q-done");
    const listEl = quiz.querySelector(".r-list");
    const aiRow = quiz.querySelector(".r-ai");
    const countEl = quiz.querySelector(".q-count");
    const waBtn = quiz.querySelector(".r-wa");

    let ans = {};
    let pains = [];

    const cur = () => Number(quiz.getAttribute("data-step") || "1");

    function getSelectedLabel(q, v) {
      const btn = quiz.querySelector(`[data-q="${q}"][data-v="${v}"]`);
      if (!btn) return v || "-";
      return btn.getAttribute("data-l") || btn.textContent.trim();
    }

    function go(step) {
      quiz.setAttribute("data-step", String(step));
      if (countEl) countEl.textContent = `${Math.min(step, 4)}/4`;
      if (scrollRoot) {
        const top = scrollRoot.getBoundingClientRect().top + window.scrollY - 70;
        if (window.scrollY > top) {
          window.scrollTo({ top: Math.max(0, top), behavior: still ? "auto" : "smooth" });
        }
      }
    }

    function buildRecommendationRow(key) {
      const demo = i18n.getDemo(key);
      if (!demo) return null;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "a-li r-pick";
      btn.setAttribute("data-demo", key);
      btn.innerHTML = `
        <span class="th ${demo.wide ? "w" : ""}"><img src="${demo.img}" alt="" loading="lazy"></span>
        <span class="tx"><b>${demo.title}</b><small>${demo.subtitle}</small></span>
        <i class="chev">${CHEV_SVG}</i>
      `;
      return btn;
    }

    function renderResults(advanceStep = true) {
      if (!listEl) return;
      quiz.querySelectorAll(".r-pick").forEach((el) => el.remove());

      const keys = [];
      for (let i = 0; i < 2; i += 1) {
        pains.forEach((p) => {
          const k = (PAIN_MAP[p] || [])[i];
          if (k && !keys.includes(k)) keys.push(k);
        });
      }
      (BIZ_MAP[ans.biz] || []).forEach((k) => {
        if (!keys.includes(k)) keys.push(k);
      });

      keys.slice(0, 4).forEach((k) => {
        const row = buildRecommendationRow(k);
        if (row) listEl.insertBefore(row, aiRow || null);
      });

      if (aiRow) {
        aiRow.hidden = !pains.includes("chat") && ans.biz !== "jasa";
        const aiDemo = i18n.getDemo("ai");
        if (aiDemo) {
          const b = aiRow.querySelector("b");
          const sm = aiRow.querySelector("small");
          if (b) b.textContent = aiDemo.title;
          if (sm) sm.textContent = aiDemo.subtitle;
        }
      }

      const bizLabel = getSelectedLabel("biz", ans.biz);
      const teamLabel = getSelectedLabel("team", ans.team);
      const toolLabel = getSelectedLabel("tool", ans.tool);
      const painText = pains.map((p) => getSelectedLabel("pain", p)).join(", ");

      const msg =
        i18n.getLang() === "en"
          ? `Hi ${OWNER.shortName}, I just completed the business checkup on your portfolio.\n` +
            `Business: ${bizLabel}\n` +
            `Team size: ${teamLabel}\n` +
            `Current tools: ${toolLabel}\n` +
            `Biggest time drain: ${painText || "-"}\n` +
            `Can we discuss automating this?`
          : `Halo ${OWNER.shortName}, saya sudah cek kebutuhan bisnis di portofolio Anda.\n` +
            `Bisnis: ${bizLabel}\n` +
            `Tim: ${teamLabel}\n` +
            `Sekarang dicatat di: ${toolLabel}\n` +
            `Yang paling makan waktu: ${painText || "-"}\n` +
            `Bisa dibantu?`;

      if (waBtn) waBtn.setAttribute("href", waUrl(msg));
      if (advanceStep) go(5);
    }

    function resetQuiz() {
      ans = {};
      pains = [];
      if (doneBtn) doneBtn.disabled = true;
      quiz.querySelectorAll("[data-q]").forEach((btn) => btn.removeAttribute("aria-pressed"));
      go(1);
    }

    quiz.addEventListener("click", (event) => {
      const demoBtn = event.target.closest("[data-demo]");
      if (demoBtn && onSelectDemo) {
        onSelectDemo(demoBtn.getAttribute("data-demo"));
        return;
      }

      const btn = event.target.closest("button");
      if (!btn || !quiz.contains(btn)) return;

      const q = btn.getAttribute("data-q");
      if (q === "pain") {
        const nextPressed = btn.getAttribute("aria-pressed") !== "true";
        btn.setAttribute("aria-pressed", String(nextPressed));
        pains = Array.from(quiz.querySelectorAll('.q-tile[data-q="pain"]'))
          .filter((x) => x.getAttribute("aria-pressed") === "true")
          .map((x) => x.getAttribute("data-v"));
        if (doneBtn) doneBtn.disabled = pains.length === 0;
      } else if (q) {
        quiz.querySelectorAll(`[data-q="${q}"]`).forEach((x) => {
          x.setAttribute("aria-pressed", String(x === btn));
        });
        ans[q] = btn.getAttribute("data-v");
        const next = cur() + 1;
        setTimeout(() => go(next), still ? 0 : 210);
      } else if (btn.classList.contains("q-back")) {
        go(Math.max(1, cur() - 1));
      } else if (btn === doneBtn) {
        renderResults(true);
      } else if (btn.classList.contains("q-redo")) {
        resetQuiz();
      }
    });

    document.addEventListener("portfolio:langchange", () => {
      if (cur() === 5) renderResults(false);
    });

    return { reset: resetQuiz };
  }

  App.initQuiz = initQuiz;
})();
