(function () {
  "use strict";

  var MODAL_ID = "knt-founder-modal";
  var SVG_NS = "http://www.w3.org/2000/svg";
  var lastTrigger = null;
  var backdrop = null;

  function el(tag, cls, text, i18nKey) {
    var node = document.createElement(tag);
    if (cls) node.className = cls;
    if (text) node.textContent = text;
    if (i18nKey) node.setAttribute("data-i18n", i18nKey);
    return node;
  }

  function applyModalTranslations() {
    if (!backdrop) return;
    var nodes = backdrop.querySelectorAll("[data-i18n]");
    var hasT = window.KintaroI18n && typeof window.KintaroI18n.t === "function";
    for (var i = 0; i < nodes.length; i++) {
      var node = nodes[i];
      var key = node.getAttribute("data-i18n");
      if (!key || !hasT) continue;
      var val = window.KintaroI18n.t(key);
      if (typeof val === "string" && val.length > 0 && val !== key) {
        node.textContent = val;
      }
    }
  }

  function buildSignatureSvg() {
    var svg = document.createElementNS(SVG_NS, "svg");
    svg.setAttribute("class", "knt-fm-sig-svg");
    svg.setAttribute("viewBox", "0 0 220 70");
    svg.setAttribute("aria-hidden", "true");

    // Calligraphic fountain-pen stroke for "Kintaro"
    var pMain = document.createElementNS(SVG_NS, "path");
    pMain.setAttribute("d", "M 24 52 C 26 36, 30 18, 34 10 M 48 14 C 38 26, 31 33, 28 36 C 34 38, 42 48, 48 52 C 53 54, 57 44, 60 37 C 61 44, 60 51, 64 51 C 69 51, 73 37, 77 37 C 81 37, 79 51, 84 51 C 89 51, 94 37, 98 37 C 102 37, 100 51, 106 51 C 113 51, 118 22, 123 12 C 120 26, 116 42, 120 50 C 124 54, 132 42, 138 38 C 144 35, 148 41, 144 48 C 140 53, 134 50, 136 43 C 138 38, 146 37, 149 46 C 152 53, 158 43, 162 38 C 165 36, 167 44, 166 50 C 169 43, 174 37, 179 38 C 185 39, 187 47, 182 51 C 177 54, 173 48, 176 42");
    pMain.setAttribute("fill", "none");
    pMain.setAttribute("stroke", "#F0F6FC");
    pMain.setAttribute("stroke-width", "2.1");
    pMain.setAttribute("stroke-linecap", "round");
    pMain.setAttribute("stroke-linejoin", "round");

    // Crossbar & dot + subtle amber underline
    var pAccent = document.createElementNS(SVG_NS, "path");
    pAccent.setAttribute("d", "M 62 27 L 63 27 M 112 24 C 121 22, 130 21, 136 21 M 22 61 C 76 57, 144 55, 198 58");
    pAccent.setAttribute("fill", "none");
    pAccent.setAttribute("stroke", "#F59E0B");
    pAccent.setAttribute("stroke-width", "1.7");
    pAccent.setAttribute("stroke-linecap", "round");
    pAccent.setAttribute("stroke-linejoin", "round");

    svg.appendChild(pMain);
    svg.appendChild(pAccent);
    return svg;
  }

  function buildModal() {
    if (document.getElementById(MODAL_ID)) return document.getElementById(MODAL_ID);

    backdrop = el("div", "knt-fm-backdrop");
    backdrop.id = MODAL_ID;
    backdrop.setAttribute("role", "dialog");
    backdrop.setAttribute("aria-modal", "true");
    backdrop.setAttribute("aria-labelledby", "knt-fm-title");

    var dialog = el("div", "knt-fm-dialog");

    var closeBtn = el("button", "knt-fm-close", "×");
    closeBtn.type = "button";
    closeBtn.setAttribute("aria-label", "Close");
    closeBtn.addEventListener("click", closeModal);
    dialog.appendChild(closeBtn);

    // Stage 1: Masthead
    var masthead = el("div", "knt-fm-masthead");

    var portraitCol = el("div", "knt-fm-portrait-col");
    var photoWrap = el("div", "knt-fm-photo-wrap");
    var pic = document.createElement("picture");
    var srcWebp = document.createElement("source");
    srcWebp.srcset = "assets/founder.webp";
    srcWebp.type = "image/webp";
    var img = el("img", "knt-fm-photo");
    img.src = "assets/founder.jpg";
    img.alt = "Abdelouahad Bakkouch — Founder & Architect of KINTARO ATLAS";
    img.width = 220;
    img.height = 220;
    img.decoding = "async";
    pic.appendChild(srcWebp);
    pic.appendChild(img);
    photoWrap.appendChild(pic);
    portraitCol.appendChild(photoWrap);

    var cartouche = el("div", "knt-fm-cartouche");
    cartouche.appendChild(el("span", "knt-fm-name", "Abdelouahad Bakkouch"));
    cartouche.appendChild(el("span", "knt-fm-role", "Founder & Architect", "eng_role"));
    cartouche.appendChild(el("span", "knt-fm-motto", "STAND FIRM. STAY IN CONTROL."));
    portraitCol.appendChild(cartouche);
    masthead.appendChild(portraitCol);

    var headlineCol = el("div", "knt-fm-headline-col");
    headlineCol.appendChild(el("span", "knt-fm-kicker", "FOUNDER'S NOTE", "eng_kicker"));
    var title = el("h2", "knt-fm-title", "Building the Safety Breaker for the AI Era.", "eng_title");
    title.id = "knt-fm-title";
    headlineCol.appendChild(title);
    headlineCol.appendChild(el("blockquote", "knt-fm-quote", "Give autonomous systems the ability to act—never unrestricted authority over your bill.", "eng_quote"));
    masthead.appendChild(headlineCol);

    dialog.appendChild(masthead);

    // Editorial Rule
    dialog.appendChild(el("div", "knt-fm-rule"));

    // Stage 2: Two-column body
    var body = el("div", "knt-fm-body");

    var col1 = el("div", "knt-fm-col");
    col1.appendChild(el("h3", "", "The Mission", "eng_col1_title"));
    col1.appendChild(el("p", "", "Today, AI agents can operate on their own, trigger paid services, and spend real money in seconds. When an agent loops or loses control, no human can react before the billing shock hits. KINTARO exists for one simple reason: it is the modern safety breaker. It lets your AI work freely, and cuts power the instant a limit is breached—right on your own machine, in a fraction of a millisecond, lightweight, reliable, and with zero cloud dependency.", "eng_p1"));
    body.appendChild(col1);

    var col2 = el("div", "knt-fm-col");
    col2.appendChild(el("h3", "", "Built Solo, From Zero Dollars", "eng_col2_title"));
    col2.appendChild(el("p", "", "KINTARO ATLAS was not born in a venture-backed tower. Every piece of it—the engineering, the design, the platform, and the marketing—was built single-handedly by one founder. No external funding, no team, no paid ads. Just a modest desktop workstation, basic everyday AI subscriptions (Gemini, OpenAI, a touch of DeepSeek), and relentless determination to prove that world-class infrastructure can be forged through craft, discipline, and sheer will.", "eng_p2"));
    col2.appendChild(el("p", "", "That independence is not a limitation—it is your strongest guarantee. It ensures KINTARO always stands with the people paying the bill, never with those profiting from runaway loops.", "eng_p3"));
    body.appendChild(col2);

    dialog.appendChild(body);

    // Stage 3: Typographic stats strip
    var stats = el("div", "knt-fm-stats");
    stats.appendChild(el("div", "knt-fm-stat", "$0 External Funding", "eng_stat1"));
    stats.appendChild(el("div", "knt-fm-stat", "100% Independent & Solo-Built", "eng_stat2"));
    stats.appendChild(el("div", "knt-fm-stat", "Lightweight, Local, Instant", "eng_stat3"));
    dialog.appendChild(stats);

    // Stage 4: Calligraphic signature (zero buttons, zero links)
    var sigWrap = el("div", "knt-fm-sig-wrap");
    sigWrap.appendChild(buildSignatureSvg());
    sigWrap.appendChild(el("span", "knt-fm-sig-name", "Abdelouahad Bakkouch"));
    sigWrap.appendChild(el("span", "knt-fm-sig-role", "Founder, KINTARO ATLAS", "eng_sig_role"));
    dialog.appendChild(sigWrap);

    backdrop.appendChild(dialog);

    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });

    document.body.appendChild(backdrop);
    applyModalTranslations();
    return backdrop;
  }

  function openModal(trigger) {
    lastTrigger = trigger || document.activeElement;
    var navLinks = document.getElementById("nav-links");
    var menuToggle = document.getElementById("menu-toggle");
    if (navLinks && navLinks.classList.contains("open")) {
      navLinks.classList.remove("open");
      if (menuToggle) menuToggle.setAttribute("aria-expanded", "false");
    }
    var modal = buildModal();
    applyModalTranslations();
    modal.classList.add("is-open");
    document.body.classList.add("knt-fm-open");
    var closeBtn = modal.querySelector(".knt-fm-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove("is-open");
    document.body.classList.remove("knt-fm-open");
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
  }

  if (typeof MutationObserver === "function") {
    var langObserver = new MutationObserver(function () {
      applyModalTranslations();
    });
    langObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
  }

  window.addEventListener("kintaro:langchange", function () {
    applyModalTranslations();
  });

  document.addEventListener("click", function (e) {
    if (e.target.closest("#lang-dropdown")) {
      setTimeout(applyModalTranslations, 0);
    }
    var trigger = e.target.closest('[data-founder-open="true"]');
    if (trigger) {
      e.preventDefault();
      openModal(trigger);
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && backdrop && backdrop.classList.contains("is-open")) {
      closeModal();
    }
  });

  if (window.location.hash === "#about-founder") {
    if (document.readyState === "loading") {
      document.addEventListener("DOMContentLoaded", function () { openModal(null); });
    } else {
      openModal(null);
    }
  }
})();
