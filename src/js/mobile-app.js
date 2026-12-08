(() => {
  const { initQuiz, renderBusinessSheet, renderDemoSheet, renderProjectSheet, i18n } = window.__PortfolioApp;
  const app = document.querySelector(".app");
  if (!app) return;

  const root = document.documentElement;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const phoneMQ = window.matchMedia("(max-width: 899.98px)");
  const smooth = still ? "auto" : "smooth";

  // ---- Bottom Nav Tabs ----
  const nav = app.querySelector(".a-nav");
  const fromHash = () => {
    const m = /^#(demo|cek|klien)$/.exec(location.hash);
    return m ? m[1] : "home";
  };

  function setTab(tab) {
    root.setAttribute("data-tab", tab);
    app.querySelectorAll(".a-nav a[data-tab]").forEach((a) => {
      if (a.getAttribute("data-tab") === tab) {
        a.setAttribute("aria-current", "page");
      } else {
        a.removeAttribute("aria-current");
      }
    });
    countUp();
    spy();
  }

  if (nav) {
    app.addEventListener("click", (e) => {
      const a = e.target.closest("a[data-tab]");
      if (!a || !phoneMQ.matches || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const tab = a.getAttribute("data-tab");
      if (tab !== root.getAttribute("data-tab")) {
        history.pushState(null, "", tab === "home" ? location.pathname + location.search : `#${tab}`);
      }
      setTab(tab);
      window.scrollTo(0, 0);
    });
  }

  // ---- Demo Tab Jump Scroll-Spy ----
  const jumps = Array.from(app.querySelectorAll(".a-jump"));
  function stuckEdge() {
    const bar = app.querySelector(".a-jumps");
    if (!bar) return 140;
    return parseFloat(getComputedStyle(bar).top) + bar.offsetHeight;
  }

  function spy() {
    if (!jumps.length || root.getAttribute("data-tab") !== "demo") return;
    const threshold = stuckEdge() + 32;
    let active = jumps[0];
    jumps.forEach((j) => {
      const grp = document.getElementById(`g-${j.getAttribute("data-g")}`);
      if (grp && grp.getBoundingClientRect().top <= threshold) active = j;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
      active = jumps[jumps.length - 1];
    }
    jumps.forEach((j) => j.classList.toggle("on", j === active));
  }

  if (jumps.length) {
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (!ticking) {
          ticking = true;
          requestAnimationFrame(() => {
            ticking = false;
            spy();
          });
        }
      },
      { passive: true }
    );

    jumps.forEach((j) => {
      j.addEventListener("click", (e) => {
        e.preventDefault();
        const grp = document.getElementById(`g-${j.getAttribute("data-g")}`);
        if (grp) {
          window.scrollTo({
            top: grp.getBoundingClientRect().top + window.scrollY - stuckEdge() - 14,
            behavior: smooth
          });
        }
      });
    });
  }

  // ---- Bottom Sheet Modal ----
  const sheet = app.querySelector("dialog.a-sheet");
  const sheetBody = sheet?.querySelector(".sh-body");
  let pushed = false;
  let activeSheetState = null;

  function openSheet(html, labelKey, state) {
    if (!sheet || !sheetBody || !html) return;
    activeSheetState = state || null;
    sheet.setAttribute("aria-label", i18n.t(labelKey || "aria.detail"));
    sheetBody.innerHTML = html;
    const invMount = sheetBody.querySelector("[data-inv-demo]");
    if (invMount && typeof window.__PortfolioApp.mountInventoryDemo === "function") {
      window.__PortfolioApp.mountInventoryDemo(invMount);
    }
    const aiPanelMount = sheetBody.querySelector("[data-ai-panel]");
    if (aiPanelMount && typeof window.__PortfolioApp.mountAiAgentPanel === "function") {
      window.__PortfolioApp.mountAiAgentPanel(aiPanelMount);
    }
    const inner = sheet.querySelector(".sh-in");
    if (inner) inner.scrollTop = 0;
    if (!sheet.open) {
      sheet.showModal();
      history.pushState({ sheet: 1 }, "", location.href);
      pushed = true;
    }
  }

  function closeSheet(fromHistory = false) {
    if (!sheet || !sheet.open) return;
    if (pushed && !fromHistory) {
      pushed = false;
      history.back();
      return;
    }
    pushed = false;
    activeSheetState = null;
    if (still) {
      sheet.close();
      return;
    }
    sheet.classList.add("closing");
    setTimeout(() => {
      sheet.classList.remove("closing");
      if (sheet.open) sheet.close();
    }, 210);
  }

  if (sheet) {
    app.addEventListener("click", (e) => {
      const caseBtn = e.target.closest("[data-case]");
      if (caseBtn) {
        const key = caseBtn.getAttribute("data-case");
        if (key?.startsWith("biz-")) {
          const iconHtml = caseBtn.querySelector("i")?.innerHTML || "";
          openSheet(renderBusinessSheet(key, iconHtml), "modal.bizLabel", { type: "biz", key, iconHtml });
        } else {
          openSheet(renderProjectSheet(key), "modal.projectLabel", { type: "project", key });
        }
        return;
      }

      const demoBtn = e.target.closest("[data-demo]");
      if (demoBtn) {
        e.preventDefault();
        const key = demoBtn.getAttribute("data-demo");
        openSheet(renderDemoSheet(key), "modal.previewLabel", { type: "demo", key });
      }
    });

    sheet.querySelector(".sh-x")?.addEventListener("click", () => closeSheet(false));
    sheet.addEventListener("click", (e) => {
      if (e.target === sheet) closeSheet(false);
    });
    sheet.addEventListener("cancel", (e) => {
      e.preventDefault();
      closeSheet(false);
    });
    sheet.addEventListener("close", () => {
      activeSheetState = null;
    });
  }

  document.addEventListener("portfolio:langchange", () => {
    if (!sheet?.open || !activeSheetState) return;
    if (activeSheetState.type === "biz") {
      openSheet(renderBusinessSheet(activeSheetState.key, activeSheetState.iconHtml), "modal.bizLabel", activeSheetState);
    } else if (activeSheetState.type === "project") {
      openSheet(renderProjectSheet(activeSheetState.key), "modal.projectLabel", activeSheetState);
    } else if (activeSheetState.type === "demo") {
      openSheet(renderDemoSheet(activeSheetState.key), "modal.previewLabel", activeSheetState);
    }
  });

  window.addEventListener("popstate", () => {
    if (sheet && sheet.open) {
      closeSheet(true);
      return;
    }
    if (nav) setTab(fromHash());
  });

  // ---- Mini phone preview cycling inside featured card ----
  const miniPhoneImg = app.querySelector(".a-feat .ph img");
  if (miniPhoneImg && !still) {
    const screens = [
      "./assets/img/screen-inventory.svg",
      "./assets/img/screen-payroll.svg",
      "./assets/img/screen-trend.svg",
      "./assets/img/screen-property-kpi.svg"
    ];
    let idx = 0;
    setInterval(() => {
      if (document.hidden || !phoneMQ.matches || root.getAttribute("data-tab") !== "home") return;
      idx = (idx + 1) % screens.length;
      miniPhoneImg.src = i18n.localizeImg(screens[idx]);
    }, 3200);
  }

  // ---- Count-up numbers ----
  const counted = new WeakSet();
  function countUp() {
    if (still) return;
    app.querySelectorAll("[data-count]").forEach((el) => {
      if (counted.has(el) || !el.getClientRects().length) return;
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight || rect.bottom < 0) return;
      counted.add(el);
      const target = Number(el.getAttribute("data-count") || "0");
      const start = performance.now();
      const duration = 800;

      function tick(now) {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      }

      el.textContent = "0";
      requestAnimationFrame(tick);
    });
  }

  window.addEventListener("scroll", countUp, { passive: true });

  // ---- Mobile Quiz ----
  const mobileQuiz = app.querySelector(".p-cek .quiz");
  if (mobileQuiz) {
    initQuiz(mobileQuiz, {
      scrollRoot: app.querySelector(".p-cek"),
      onSelectDemo: (demoKey) => {
        openSheet(renderDemoSheet(demoKey), "modal.previewLabel", { type: "demo", key: demoKey });
      }
    });
  }

  setTab(fromHash());
})();
