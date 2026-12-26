(() => {
  const SUPPORTED = ["en", "fr", "es", "de", "pt", "it", "ja", "zh", "ko", "hi", "ar"];
  const RTL_LANGS = new Set(["ar"]);
  window.KINTARO_I18N = window.KINTARO_I18N || {};

  let currentLang = "en";

  const sanitizeLang = (code) => {
    const c = (code || "").toLowerCase().trim();
    return SUPPORTED.includes(c) ? c : "en";
  };

  const getUrlLang = () => {
    try {
      const params = new URLSearchParams(window.location.search);
      return sanitizeLang(params.get("lang"));
    } catch {
      return "en";
    }
  };

  const propagateLinks = (lang) => {
    const internalPages = ["index.html", "system-card.html", "verify.html", "docs.html", "community.html", "legal.html"];
    document.querySelectorAll("a[href]").forEach((a) => {
      const raw = a.getAttribute("href");
      if (!raw || raw.startsWith("http") || raw.startsWith("mailto:") || raw.startsWith("#")) return;
      const hashIdx = raw.indexOf("#");
      const hash = hashIdx >= 0 ? raw.slice(hashIdx) : "";
      const baseAndQuery = hashIdx >= 0 ? raw.slice(0, hashIdx) : raw;
      const qIdx = baseAndQuery.indexOf("?");
      const path = qIdx >= 0 ? baseAndQuery.slice(0, qIdx) : baseAndQuery;
      if (!internalPages.some((p) => path.endsWith(p))) return;
      const next = lang === "en" ? `${path}${hash}` : `${path}?lang=${lang}${hash}`;
      a.setAttribute("href", next);
    });
  };

  const getPageKey = () => {
    const p = (window.location.pathname || "").split("/").pop() || "index.html";
    if (p.startsWith("community")) return "community";
    if (p.startsWith("docs")) return "docs";
    if (p.startsWith("system-card")) return "system_card";
    if (p.startsWith("verify")) return "verify";
    if (p.startsWith("legal")) return "legal";
    return "index";
  };

  const setMeta = (selector, val) => {
    if (!val) return;
    const el = document.querySelector(selector);
    if (el) el.setAttribute("content", val);
  };

  const applyDict = (lang) => {
    const dict = window.KINTARO_I18N[lang] || window.KINTARO_I18N.en;
    if (!dict) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    document.documentElement.dir = RTL_LANGS.has(lang) ? "rtl" : "ltr";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      const val = dict[key];
      const isSvg = el.namespaceURI === "http://www.w3.org/2000/svg";
      if (!isSvg && /<(?:span|code|strong|em|a|br)\b/.test(val)) {
        el.innerHTML = val;
      } else {
        el.textContent = val;
      }
    });

    const attrMap = [
      ["data-i18n-aria", "aria-label"],
      ["data-i18n-title", "title"],
      ["data-i18n-placeholder", "placeholder"],
      ["data-i18n-alt", "alt"]
    ];
    attrMap.forEach(([dataAttr, targetAttr]) => {
      document.querySelectorAll(`[${dataAttr}]`).forEach((el) => {
        const key = el.getAttribute(dataAttr);
        if (key in dict) el.setAttribute(targetAttr, dict[key]);
      });
    });

    const pg = getPageKey();
    if (dict[`meta_${pg}_title`]) document.title = dict[`meta_${pg}_title`];
    setMeta('meta[name="description"]', dict[`meta_${pg}_desc`]);
    setMeta('meta[property="og:title"]', dict[`meta_${pg}_og_title`] || dict[`meta_${pg}_title`]);
    setMeta('meta[property="og:description"]', dict[`meta_${pg}_og_desc`] || dict[`meta_${pg}_desc`]);
    setMeta('meta[name="twitter:title"]', dict[`meta_${pg}_og_title`] || dict[`meta_${pg}_title`]);
    setMeta('meta[name="twitter:description"]', dict[`meta_${pg}_og_desc`] || dict[`meta_${pg}_desc`]);

    const codeBadge = document.getElementById("lang-active-code");
    if (codeBadge) codeBadge.textContent = lang.toUpperCase();

    document.querySelectorAll(".lang-item").forEach((btn) => {
      btn.setAttribute("aria-checked", String(btn.dataset.lang === lang));
    });

    propagateLinks(lang);
    try {
      const url = new URL(window.location.href);
      if (lang === "en") url.searchParams.delete("lang");
      else url.searchParams.set("lang", lang);
      window.history.replaceState(null, "", url.toString());
    } catch {
      // Ignore under restricted file:// history
    }

    window.dispatchEvent(new CustomEvent("kintaro:langchange", { detail: { lang, dict } }));
  };

  const loadAndApply = (lang) => {
    const safe = sanitizeLang(lang);
    if (window.KINTARO_I18N[safe]) {
      applyDict(safe);
      return;
    }
    const s = document.createElement("script");
    s.src = `./i18n/${safe}.js`;
    s.onload = () => applyDict(safe);
    s.onerror = () => applyDict("en");
    document.head.appendChild(s);
  };

  window.KintaroI18n = {
    getLang: () => currentLang,
    t: (key, vars) => {
      const d = window.KINTARO_I18N[currentLang] || window.KINTARO_I18N.en || {};
      let val = d[key] ?? (window.KINTARO_I18N.en ? window.KINTARO_I18N.en[key] : key) ?? key;
      if (vars && typeof val === "string") {
        Object.keys(vars).forEach((k) => {
          val = val.replaceAll(`{${k}}`, String(vars[k]));
        });
      }
      return val;
    },
    setLang: loadAndApply
  };

  const initDropdown = () => {
    const trigger = document.getElementById("lang-trigger");
    const menu = document.getElementById("lang-menu");
    if (!trigger || !menu) return;

    const setOpen = (open) => {
      trigger.setAttribute("aria-expanded", String(open));
      menu.classList.toggle("hidden", !open);
    };

    trigger.addEventListener("click", (e) => {
      e.stopPropagation();
      setOpen(trigger.getAttribute("aria-expanded") !== "true");
    });

    menu.querySelectorAll(".lang-item").forEach((item) => {
      item.addEventListener("click", () => {
        loadAndApply(item.dataset.lang);
        setOpen(false);
        trigger.focus();
      });
    });

    document.addEventListener("click", (e) => {
      if (!e.target.closest("#lang-dropdown")) setOpen(false);
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && trigger.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        trigger.focus();
      }
    });
  };

  initDropdown();
  loadAndApply(getUrlLang());
})();
