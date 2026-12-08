(() => {
  const { initQuiz, renderDesktopDemoModal, renderDesktopProjectModal, i18n } = window.__PortfolioApp;
  const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const desktopMQ = window.matchMedia("(min-width: 900px)");

  // ---- Menu dialog ----
  const menu = document.querySelector("dialog.menu");
  const menuBtn = document.querySelector(".menu-btn");
  if (menu && menuBtn) {
    const closeMenu = () => {
      if (still) {
        menu.close();
        return;
      }
      if (menu.classList.contains("closing")) return;
      menu.classList.add("closing");
      setTimeout(() => {
        menu.classList.remove("closing");
        if (menu.open) menu.close();
      }, 170);
    };

    menuBtn.addEventListener("click", () => {
      menu.showModal();
      menuBtn.setAttribute("aria-expanded", "true");
    });

    menu.addEventListener("close", () => {
      menu.classList.remove("closing");
      menuBtn.setAttribute("aria-expanded", "false");
    });

    menu.addEventListener("click", (e) => {
      if (e.target === menu) closeMenu();
    });

    menu.querySelectorAll("[data-close], nav a").forEach((el) => {
      el.addEventListener("click", closeMenu);
    });
    menu.querySelectorAll("nav button[data-demo]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-demo");
        closeMenu();
        openModalHtml(renderDesktopDemoModal(key), "modal.previewLabel", { type: "demo", key });
      });
    });
  }

  // ---- Desktop Detail & Quiz Modal ----
  const siteModal = document.querySelector("dialog.site-modal");
  const modalBody = siteModal?.querySelector(".sm-body");
  let activeModalState = null;

  function openModalHtml(html, labelKey, state) {
    if (!siteModal || !modalBody || !html) return;
    activeModalState = state || null;
    siteModal.classList.toggle("site-modal--wide", state?.key === "inventory" || state?.key === "ai-agent");
    siteModal.setAttribute("aria-label", i18n.t(labelKey || "aria.detail"));
    modalBody.innerHTML = html;
    const invMount = modalBody.querySelector("[data-inv-demo]");
    if (invMount && typeof window.__PortfolioApp.mountInventoryDemo === "function") {
      window.__PortfolioApp.mountInventoryDemo(invMount);
    }
    const aiPanelMount = modalBody.querySelector("[data-ai-panel]");
    if (aiPanelMount && typeof window.__PortfolioApp.mountAiAgentPanel === "function") {
      window.__PortfolioApp.mountAiAgentPanel(aiPanelMount);
    }
    if (!siteModal.open) siteModal.showModal();
  }

  function openDesktopQuiz() {
    const mobileQuiz = document.querySelector(".p-cek .quiz");
    if (!siteModal || !modalBody || !mobileQuiz) return;
    activeModalState = { type: "quiz" };
    siteModal.setAttribute("aria-label", i18n.t("modal.quizLabel"));
    modalBody.innerHTML = `
      <div class="dq-head">
        <h3>${i18n.t("quiz.title")}</h3>
        <p>${i18n.t("quiz.desktopSub")}</p>
      </div>
    `;
    const clone = mobileQuiz.cloneNode(true);
    clone.setAttribute("data-step", "1");
    clone.querySelectorAll("[data-q]").forEach((b) => b.removeAttribute("aria-pressed"));
    const doneBtn = clone.querySelector(".q-done");
    if (doneBtn) doneBtn.disabled = true;
    const countEl = clone.querySelector(".q-count");
    if (countEl) countEl.textContent = "1/4";

    modalBody.appendChild(clone);
    initQuiz(clone, {
      onSelectDemo: (demoKey) => {
        openModalHtml(renderDesktopDemoModal(demoKey), "modal.previewLabel", { type: "demo", key: demoKey });
      }
    });
    if (!siteModal.open) siteModal.showModal();
  }

  if (siteModal) {
    siteModal.querySelector(".sm-close")?.addEventListener("click", () => siteModal.close());
    siteModal.addEventListener("click", (e) => {
      if (e.target === siteModal) siteModal.close();
    });
    siteModal.addEventListener("close", () => {
      activeModalState = null;
    });
  }

  document.addEventListener("portfolio:langchange", () => {
    if (!siteModal?.open || !activeModalState) return;
    if (activeModalState.type === "demo") {
      openModalHtml(renderDesktopDemoModal(activeModalState.key), "modal.previewLabel", activeModalState);
    } else if (activeModalState.type === "project") {
      openModalHtml(renderDesktopProjectModal(activeModalState.key), "modal.projectLabel", activeModalState);
    } else if (activeModalState.type === "quiz") {
      const h = modalBody.querySelector(".dq-head h3");
      const p = modalBody.querySelector(".dq-head p");
      if (h) h.textContent = i18n.t("quiz.title");
      if (p) p.textContent = i18n.t("quiz.desktopSub");
      siteModal.setAttribute("aria-label", i18n.t("modal.quizLabel"));
    }
  });

  document.querySelectorAll("[data-open-quiz]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (menu?.open) menu.close();
      openDesktopQuiz();
    });
  });

  // ---- Hero phone scene cycling + tag sync ----
  const stage = document.querySelector(".stage");
  if (stage) {
    const slides = Array.from(stage.querySelectorAll(".phone-slides img"));
    const tags = Array.from(stage.querySelectorAll(".tag[data-i]"));
    const phoneGo = stage.querySelector(".phone-go");
    let activeIdx = 0;

    function setHeroScene(idx) {
      activeIdx = idx;
      slides.forEach((img, i) => img.classList.toggle("on", i === idx));
      tags.forEach((tag, i) => tag.classList.toggle("on", i === idx));
      if (phoneGo && tags[idx]) {
        const demoKey = tags[idx].getAttribute("data-demo");
        if (demoKey) phoneGo.setAttribute("data-demo", demoKey);
      }
    }

    setHeroScene(0);

    tags.forEach((tag, i) => {
      tag.addEventListener("mouseenter", () => setHeroScene(i));
      tag.addEventListener("focus", () => setHeroScene(i));
    });

    if (!still && slides.length > 1) {
      setInterval(() => {
        if (document.hidden || !desktopMQ.matches) return;
        setHeroScene((activeIdx + 1) % slides.length);
      }, 3600);
    }
  }

  // ---- Desktop Business Finder ----
  const fd = document.querySelector(".fd");
  if (fd) {
    const tabs = Array.from(fd.querySelectorAll('[role="tab"]'));
    const panels = Array.from(fd.querySelectorAll('[role="tabpanel"]'));
    const scr = fd.querySelector(".fd-phone .scr");
    const shot = fd.querySelector(".fd-phone img");
    const cap = fd.querySelector(".fd-cap b");
    let currentCard = null;

    function previewCard(card) {
      if (!card || card === currentCard || !scr || !shot || !cap) return;
      if (currentCard) currentCard.classList.remove("on");
      currentCard = card;
      card.classList.add("on");
      cap.textContent = card.querySelector("b")?.textContent || "";
      scr.classList.toggle("wide", card.hasAttribute("data-wide"));
      if (card.dataset.poster) shot.src = card.dataset.poster;
    }

    function selectBiz(biz, moveFocus = false) {
      tabs.forEach((t) => {
        const on = t.getAttribute("data-biz") === biz;
        t.setAttribute("aria-selected", on ? "true" : "false");
        t.tabIndex = on ? 0 : -1;
        if (on && moveFocus) t.focus();
      });
      panels.forEach((p) => {
        p.hidden = p.id !== `up-${biz}`;
      });
      if (currentCard) currentCard.classList.remove("on");
      currentCard = null;
      previewCard(fd.querySelector(`#up-${biz} .fd-card`));
    }

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => selectBiz(tab.getAttribute("data-biz")));
    });

    fd.querySelector('[role="tablist"]')?.addEventListener("keydown", (e) => {
      const i = tabs.indexOf(document.activeElement);
      if (i < 0) return;
      const map = {
        ArrowDown: i + 1,
        ArrowRight: i + 1,
        ArrowUp: i - 1,
        ArrowLeft: i - 1,
        Home: 0,
        End: tabs.length - 1
      };
      if (map[e.key] === undefined) return;
      e.preventDefault();
      const next = (map[e.key] + tabs.length) % tabs.length;
      selectBiz(tabs[next].getAttribute("data-biz"), true);
    });

    fd.querySelectorAll(".fd-card").forEach((card) => {
      card.addEventListener("mouseenter", () => previewCard(card));
      card.addEventListener("focus", () => previewCard(card));
    });

    document.querySelectorAll(".pk[data-biz]").forEach((chip) => {
      chip.addEventListener("click", (e) => {
        e.preventDefault();
        selectBiz(chip.getAttribute("data-biz"));
        document.getElementById("usaha")?.scrollIntoView({ behavior: still ? "auto" : "smooth", block: "start" });
        if (history.replaceState) history.replaceState(null, "", "#usaha");
      });
    });

    previewCard(fd.querySelector(".fd-panel:not([hidden]) .fd-card"));
  }

  // ---- Desktop Demo & Project clicks -> Modal ----
  const mainEl = document.getElementById("main");
  if (mainEl) {
    mainEl.addEventListener("click", (e) => {
      const demoTrigger = e.target.closest("[data-demo]");
      if (demoTrigger) {
        e.preventDefault();
        const key = demoTrigger.getAttribute("data-demo");
        openModalHtml(renderDesktopDemoModal(key), "modal.previewLabel", { type: "demo", key });
        return;
      }

      const caseTrigger = e.target.closest("[data-case]");
      if (caseTrigger) {
        e.preventDefault();
        const key = caseTrigger.getAttribute("data-case");
        openModalHtml(renderDesktopProjectModal(key), "modal.projectLabel", { type: "project", key });
      }
    });
  }

  // ---- Client swipe dots ----
  document.querySelectorAll("[data-swipe]").forEach((row) => {
    const dots = Array.from(row.nextElementSibling?.querySelectorAll("i") || []);
    const cards = Array.from(row.querySelectorAll(".work"));
    if (!dots.length || !cards.length) return;

    row.addEventListener(
      "scroll",
      () => {
        const w = cards[0].getBoundingClientRect().width + 12;
        const idx = Math.round(row.scrollLeft / w);
        dots.forEach((d, n) => d.classList.toggle("on", n === Math.min(idx, dots.length - 1)));
      },
      { passive: true }
    );
  });
})();
