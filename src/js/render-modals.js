(() => {
  const App = (window.__PortfolioApp = window.__PortfolioApp || {});
  const { OWNER, waUrl, i18n } = App;

  const WA_ICON = `<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.03c-.25.69-1.45 1.33-2 1.38-.51.05-1.16.07-1.87-.12-.43-.13-.98-.32-1.69-.62-2.98-1.29-4.92-4.29-5.07-4.49-.15-.2-1.21-1.61-1.21-3.07 0-1.46.77-2.18 1.04-2.48.27-.3.6-.37.8-.37h.57c.18 0 .43-.07.67.51.25.6.84 2.06.92 2.21.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.45.52-.15.15-.3.31-.13.61.17.3.77 1.27 1.65 2.06 1.14 1.01 2.09 1.33 2.39 1.48.3.15.47.12.65-.07.17-.2.75-.87.95-1.17.2-.3.4-.25.67-.15.27.1 1.73.82 2.03.97.3.15.5.22.57.35.07.12.07.72-.18 1.42Z"></path></svg>`;
  const CHEV_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m9 6 6 6-6 6"></path></svg>`;
  const CHECK_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12 4.5 4.5L19 7"></path></svg>`;
  const PLAY_ICON = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"></polygon></svg>`;

  function demoHref(demoKey) {
    const lang = i18n.getLang();
    return `./demo.html?app=${encodeURIComponent(demoKey)}${lang === "en" ? "&lang=en" : ""}`;
  }

  function projectWaText(item) {
    return i18n.getLang() === "en"
      ? `Hi ${OWNER.shortName}, I saw the "${item.title}" sample project in your portfolio. I'd like to discuss something similar for my business.`
      : `Halo ${OWNER.shortName}, saya melihat contoh proyek "${item.title}" di portofolio Anda. Saya ingin berkonsultasi untuk usaha saya.`;
  }

  function demoWaText(demoKey, item) {
    if (demoKey === "ai-agent") return i18n.t("wa.aiAgent");
    if (demoKey === "website-usaha") return i18n.t("wa.website");
    return i18n.getLang() === "en"
      ? `Hi ${OWNER.shortName}, I'm interested in the "${item.title}" workflow in your portfolio. Could we discuss it for my business?`
      : `Halo ${OWNER.shortName}, saya tertarik dengan contoh "${item.title}" di portofolio Anda. Boleh saya konsultasi untuk usaha saya?`;
  }

  function renderProjectSheet(caseId) {
    const item = i18n.getProject(caseId);
    if (!item) return "";
    const t = i18n.t;
    const waHref = waUrl(projectWaText(item));
    const tryBtn = item.demoKey
      ? `<a class="a-wa" href="${demoHref(item.demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>`
      : "";
    return `
      <div class="cs-pic"><img src="${item.img}" alt="${item.title}"></div>
      <span class="kind">${item.badge}</span>
      <h2 class="cs-h">${item.title}</h2>
      <div class="cs-steps">
        <div class="cs-step s1">
          <i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"></circle><path d="M12 8v5M12 16.5h.01"></path></svg></i>
          <div><small>${t("modal.problem")}</small><p>${item.problem}</p></div>
        </div>
        <div class="cs-step">
          <i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="f" d="m14.5 6.5 3 3M4 20l3.5-.8L19 7.7a2.1 2.1 0 0 0-3-3L4.6 16.4Z"></path></svg></i>
          <div><small>${t("modal.solution")}</small><p>${item.solution}</p></div>
        </div>
        <div class="cs-step s3">
          <i>${CHECK_ICON}</i>
          <div>
            <small>${t("modal.scope")}</small>
            <ul>${item.deliverables.map((d) => `<li><i>${CHECK_ICON}</i><span>${d}</span></li>`).join("")}</ul>
          </div>
        </div>
      </div>
      ${tryBtn}
      <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.askSystem")}</a>
    `;
  }

  function renderDemoSheet(demoKey) {
    const item = i18n.getDemo(demoKey);
    if (!item) return "";
    const t = i18n.t;
    const waHref = waUrl(demoWaText(demoKey, item));
    if (demoKey === "inventory") {
      return `
        <span class="kind">${item.group} · ${t("modal.simSuffix")}</span>
        <h2 class="cs-h">${item.title}</h2>
        <p class="bz-lead">${item.subtitle}</p>
        <div data-inv-demo></div>
        <a class="a-wa" href="${demoHref(demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>
        <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.askFlow")}</a>
      `;
    }
    if (demoKey === "ai-agent") {
      return `
        <span class="kind">${item.group} · ${t("modal.simSuffix")}</span>
        <h2 class="cs-h">${item.title}</h2>
        <p class="bz-lead">${item.subtitle}</p>
        <div data-ai-panel></div>
        <a class="a-wa" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("cta.wa")}</a>
        <a class="a-ghost" href="${demoHref(demoKey)}">${PLAY_ICON}${t("aiAgent.tryPage")}</a>
      `;
    }
    return `
      <div class="cs-pic ${item.wide ? "" : "portrait"}"><img src="${item.img}" alt="${item.title}"></div>
      <span class="kind">${item.group} · ${t("modal.simSuffix")}</span>
      <h2 class="cs-h">${item.title}</h2>
      <p class="bz-lead">${item.subtitle}</p>
      <div class="cs-steps">
        <div class="cs-step s3">
          <i>${CHECK_ICON}</i>
          <div>
            <small>${t("modal.whatAuto")}</small>
            <ul>${item.points.map((p) => `<li><i>${CHECK_ICON}</i><span>${p}</span></li>`).join("")}</ul>
          </div>
        </div>
      </div>
      <a class="a-wa" href="${demoHref(demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>
      <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.askFlow")}</a>
    `;
  }

  function renderBusinessSheet(bizKey, iconHtml) {
    const biz = i18n.getBusiness(bizKey);
    if (!biz) return "";
    const t = i18n.t;
    const rows = biz.demos
      .map((key) => {
        const d = i18n.getDemo(key);
        if (!d) return "";
        return `
          <button class="a-li" type="button" data-demo="${key}">
            <span class="th ${d.wide ? "w" : ""}"><img src="${d.img}" alt="" loading="lazy"></span>
            <span class="tx"><b>${d.title}</b><small>${d.subtitle}</small></span>
            <i class="chev">${CHEV_ICON}</i>
          </button>
        `;
      })
      .join("");

    return `
      <div class="bz-top ${biz.tint}">
        <i>${iconHtml}</i>
        <div>
          <small>${t("modal.bizType")}</small>
          <h2 class="cs-h">${biz.title}</h2>
          <span>${biz.sub}</span>
        </div>
      </div>
      <p class="bz-lead">${biz.lead}</p>
      <div class="a-group"><div class="a-rows">${rows}</div></div>
      <h3 class="bz-h">${t("how.titleMobile")}</h3>
      <ol class="a-how">
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="f" d="M20.5 12a8.5 8.5 0 0 1-12.3 7.6L3.5 21l1.4-4.6A8.5 8.5 0 1 1 20.5 12Z"></path></svg><span class="n">1</span></i><span><b>${t("how.s1.t")}</b><small>${t("how.s1.d")}</small></span></li>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect class="f" x="3" y="3" width="18" height="18" rx="5"></rect><path d="M10 8.5v7l6-3.5Z"></path></svg><span class="n">2</span></i><span><b>${t("how.s2.t")}</b><small>${t("how.s2.d")}</small></span></li>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="f" d="m14.5 6.5 3 3M4 20l3.5-.8L19 7.7a2.1 2.1 0 0 0-3-3L4.6 16.4Z"></path></svg><span class="n">3</span></i><span><b>${t("how.s3.t")}</b><small>${t("how.s3.d")}</small></span></li>
        <li><i><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path class="f" d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15Z"></path><path d="M10 21h4"></path></svg><span class="n">4</span></i><span><b>${t("how.s4.t")}</b><small>${t("how.s4.d")}</small></span></li>
      </ol>
      <a class="a-wa" href="${waUrl(biz.waText)}" target="_blank" rel="noopener">${WA_ICON}${t("modal.consultBiz")} ${biz.title}</a>
    `;
  }

  function renderDesktopProjectModal(caseId) {
    const item = i18n.getProject(caseId);
    if (!item) return "";
    const t = i18n.t;
    const waHref = waUrl(projectWaText(item));
    const tryBtn = item.demoKey
      ? `<a class="wa" href="${demoHref(item.demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>`
      : "";
    return `
      <div class="sm-preview wide">
        <div class="sm-preview-frame"><img src="${item.img}" alt="${item.title}"></div>
        <div class="sm-meta">
          <span class="label">${item.badge}</span>
          <h3>${item.title}</h3>
        </div>
      </div>
      <ul class="sm-list">
        <li><strong>${t("modal.problem")}</strong>${item.problem}</li>
        <li><strong>${t("modal.solution")}</strong>${item.solution}</li>
        <li><strong>${t("modal.scope")}</strong>${item.deliverables.join(" · ")}</li>
      </ul>
      <div class="sm-actions">
        ${tryBtn}
        <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.askSystem")}</a>
      </div>
    `;
  }

  function renderDesktopDemoModal(demoKey) {
    const item = i18n.getDemo(demoKey);
    if (!item) return "";
    const t = i18n.t;
    const waHref = waUrl(demoWaText(demoKey, item));
    if (demoKey === "inventory") {
      return `
        <div class="sm-dash-head">
          <div>
            <span class="label">${item.group} · ${t("modal.simSuffix")}</span>
            <h3>${item.title}</h3>
          </div>
          <div class="sm-dash-actions">
            <a class="wa" href="${demoHref(demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>
            <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.discussWa")}</a>
          </div>
        </div>
        <div data-inv-demo></div>
      `;
    }
    if (demoKey === "ai-agent") {
      return `
        <div class="sm-dash-head">
          <div>
            <span class="label">${item.group} · ${t("modal.simSuffix")}</span>
            <h3>${item.title}</h3>
          </div>
          <div class="sm-dash-actions">
            <a class="wa" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("cta.wa")}</a>
            <a class="a-ghost" href="${demoHref(demoKey)}">${PLAY_ICON}${t("aiAgent.tryPage")}</a>
          </div>
        </div>
        <div data-ai-panel></div>
      `;
    }
    return `
      <div class="sm-preview ${item.wide ? "wide" : ""}">
        <div class="sm-preview-frame"><img src="${item.img}" alt="${item.title}"></div>
        <div class="sm-meta">
          <span class="label">${item.group} · ${t("modal.simSuffix")}</span>
          <h3>${item.title}</h3>
          <p>${item.subtitle}</p>
        </div>
      </div>
      <ul class="sm-list">
        ${item.points.map((p, idx) => `<li><strong>${t("modal.point")} ${idx + 1}</strong>${p}</li>`).join("")}
      </ul>
      <div class="sm-actions">
        <a class="wa" href="${demoHref(demoKey)}">${PLAY_ICON}${t("modal.tryDemo")}</a>
        <a class="a-ghost" href="${waHref}" target="_blank" rel="noopener">${WA_ICON}${t("modal.discussWa")}</a>
      </div>
    `;
  }

  App.renderProjectSheet = renderProjectSheet;
  App.renderDemoSheet = renderDemoSheet;
  App.renderBusinessSheet = renderBusinessSheet;
  App.renderDesktopProjectModal = renderDesktopProjectModal;
  App.renderDesktopDemoModal = renderDesktopDemoModal;
})();
