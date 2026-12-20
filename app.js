(() => {
  const TRANSLATIONS = {
    en: {
      skip: "Skip to content",
      nav_product: "Product",
      nav_architecture: "Architecture",
      nav_commands: "Commands",
      nav_download: "Download",
      nav_security: "Security",
      nav_license: "License",
      hero_subtitle: "Autonomous Financial Shield & Local Circuit-Breaker for AI Agents.",
      hero_intro: "Stop runaway AI agents locally in under one millisecond. A single static binary under 10 MB, no cloud, no telemetry, with offline cryptographic audit.",
      copy: "Copy",
      copied: "Copied!",
      btn_download: "Download v1.1.0",
      btn_github: "View on GitHub",
      acc_features: "Key Features",
      acc_commands: "Commands",
      acc_download: "Downloads & Verification",
      acc_security: "Security & License",
      feat1_title: "Single Static Binary",
      feat1_desc: "< 10 MB, Pure Go (CGO_ENABLED=0), zero external dependency, immediate execution.",
      feat2_title: "Zero Cloud / Air-Gap",
      feat2_desc: "No telemetry, no outbound network calls. Control plane strictly locked to loopback (127.0.0.1 / ::1).",
      feat3_title: "Cryptographic Audit",
      feat3_desc: "Canonical StateSeal (171B), offline signed audit logs, tamper detection and forensic export (incident-pack).",
      feat4_title: "Multilingual CLI",
      feat4_desc: "4 languages built-in: en, fr, ja, zh, with no external download.",
      demo_bar: "kintaro demo — local circuit-breaker session",
      commands_heading: "Commands & Capabilities",
      core_commands: "Core Commands",
      ops_control: "Ops & Control",
      cmd_demo: "Simulate the circuit-breaker",
      cmd_serve: "Start local daemon (loopback)",
      cmd_radar: "Local supervision dashboard",
      cmd_verify: "Cryptographic integrity check",
      cmd_incident: "Export a forensic incident pack",
      cmd_kill: "Emergency stop (immediate)",
      cmd_resume: "Controlled resume",
      cmd_doctor: "Local diagnostics",
      cmd_status: "System status",
      cmd_bench: "Performance benchmark",
      cmd_lang: "Language management (en/fr/ja/zh)",
      cmd_version: "Version and build",
      cmd_help: "Help and command list",
      download_heading: "Download, SHA-256 & Verification",
      release_link: "Release v1.1.0 ↗",
      th_platform: "Platform",
      th_file: "File",
      th_size: "Exact size",
      size_linux: "9,412,760 bytes<br>(8.98 MB)",
      size_macos: "9,276,690 bytes<br>(8.85 MB)",
      verify_heading: "Verification commands",
      gk_title: "macOS Gatekeeper Note",
      gk_desc: "The macOS v1.1.0 binary is not signed by an Apple Developer. After verifying the SHA-256, run:",
      arch_title: "Architecture",
      arch_desc: "Local circuit-breaker with deterministic control, offline audit and a minimal, production-ready binary.",
      sec_title: "Security",
      sec_desc: "Signed integrity, tamper detection, forensic export (incident-pack), zero telemetry.",
      lic_title: "License",
      lic_desc: "Binary-only distribution under the proprietary Evaluation & Binary Distribution License.",
      footer_legal: "Binary-only distribution under the proprietary Evaluation & Binary Distribution License.<br>Copyright © 2026 Kintaro ATLAS. All rights reserved."
    },
    fr: {
      skip: "Aller au contenu",
      nav_product: "Produit",
      nav_architecture: "Architecture",
      nav_commands: "Commandes",
      nav_download: "Télécharger",
      nav_security: "Sécurité",
      nav_license: "Licence",
      hero_subtitle: "Bouclier Financier Autonome & Coupe-Circuit Local pour Agents IA.",
      hero_intro: "Arrêtez les agents IA hors de contrôle localement en moins d'une milliseconde. Un binaire statique unique de moins de 10 Mo, sans cloud, sans télémétrie, avec audit cryptographique hors ligne.",
      copy: "Copier",
      copied: "Copié !",
      btn_download: "Télécharger v1.1.0",
      btn_github: "Voir sur GitHub",
      acc_features: "Fonctionnalités clés",
      acc_commands: "Commandes",
      acc_download: "Téléchargements & Vérification",
      acc_security: "Sécurité & Licence",
      feat1_title: "Binaire Statique Unique",
      feat1_desc: "< 10 Mo, Pure Go (CGO_ENABLED=0), zéro dépendance externe, exécution immédiate.",
      feat2_title: "Zéro Cloud / Air-Gap",
      feat2_desc: "Aucune télémétrie, aucun appel sortant. Plan de contrôle verrouillé sur loopback (127.0.0.1 / ::1).",
      feat3_title: "Audit Cryptographique",
      feat3_desc: "StateSeal canonique (171B), journaux signés hors ligne, détection d'altération et export forensique (incident-pack).",
      feat4_title: "CLI Multilingue",
      feat4_desc: "4 langues intégrées : en, fr, ja, zh, sans téléchargement externe.",
      demo_bar: "kintaro demo — session locale du coupe-circuit",
      commands_heading: "Commandes & Capacités",
      core_commands: "Commandes principales",
      ops_control: "Ops & Contrôle",
      cmd_demo: "Simuler le coupe-circuit",
      cmd_serve: "Démarrer le démon local (loopback)",
      cmd_radar: "Tableau de bord de supervision local",
      cmd_verify: "Vérification d'intégrité cryptographique",
      cmd_incident: "Exporter un pack d'incident forensique",
      cmd_kill: "Arrêt d'urgence (immédiat)",
      cmd_resume: "Reprise contrôlée",
      cmd_doctor: "Diagnostics locaux",
      cmd_status: "État du système",
      cmd_bench: "Benchmark de performance",
      cmd_lang: "Gestion de la langue (en/fr/ja/zh)",
      cmd_version: "Version et compilation",
      cmd_help: "Aide et liste des commandes",
      download_heading: "Téléchargement, SHA-256 & Vérification",
      release_link: "Release v1.1.0 ↗",
      th_platform: "Plateforme",
      th_file: "Fichier",
      th_size: "Taille exacte",
      size_linux: "9 412 760 octets<br>(8,98 Mo)",
      size_macos: "9 276 690 octets<br>(8,85 Mo)",
      verify_heading: "Commandes de vérification",
      gk_title: "Note macOS Gatekeeper",
      gk_desc: "Le binaire macOS v1.1.0 n'est pas signé par un Apple Developer. Après vérification du SHA-256, exécutez :",
      arch_title: "Architecture",
      arch_desc: "Coupe-circuit local à contrôle déterministe, audit hors ligne et binaire minimal prêt pour la production.",
      sec_title: "Sécurité",
      sec_desc: "Intégrité signée, détection d'altération, export forensique (incident-pack), zéro télémétrie.",
      lic_title: "Licence",
      lic_desc: "Distribution binaire uniquement sous la licence propriétaire Evaluation & Binary Distribution License.",
      footer_legal: "Distribution binaire uniquement sous la licence propriétaire Evaluation & Binary Distribution License.<br>Copyright © 2026 Kintaro ATLAS. Tous droits réservés."
    }
  };

  let currentLang = "en";

  const applyLanguage = (lang) => {
    if (!TRANSLATIONS[lang]) return;
    currentLang = lang;
    document.documentElement.lang = lang;
    const dict = TRANSLATIONS[lang];

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (!(key in dict)) return;
      if (dict[key].includes("<br>")) {
        el.innerHTML = dict[key];
      } else {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll(".lang-btn").forEach((btn) => {
      const active = btn.dataset.lang === lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    const mobileLabel = document.getElementById("lang-mobile-label");
    if (mobileLabel) mobileLabel.textContent = lang.toUpperCase();
  };

  // Language switchers (desktop segmented + mobile button)
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
  });

  const mobileLangBtn = document.getElementById("lang-mobile-btn");
  mobileLangBtn?.addEventListener("click", () => {
    applyLanguage(currentLang === "en" ? "fr" : "en");
  });

  // Copy-to-clipboard buttons (install command, SHA-256 hashes, verification & Gatekeeper commands)
  const copyText = async (text) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copy);
      if (!target) return;
      const label = btn.querySelector(".copy-label");
      try {
        await copyText(target.textContent.trim());
        btn.classList.add("copied");
        if (label) label.textContent = TRANSLATIONS[currentLang].copied;
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (label) label.textContent = TRANSLATIONS[currentLang].copy;
        }, 1800);
      } catch {
        // Clipboard unavailable in restricted context
      }
    });
  });

  // Mobile navigation drawer
  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.getElementById("nav-links");

  const closeMenu = () => {
    if (!menuToggle || !navLinks) return;
    menuToggle.setAttribute("aria-expanded", "false");
    navLinks.classList.remove("open");
  };

  menuToggle?.addEventListener("click", () => {
    const willOpen = menuToggle.getAttribute("aria-expanded") !== "true";
    menuToggle.setAttribute("aria-expanded", String(willOpen));
    navLinks?.classList.toggle("open", willOpen);
  });

  // Mobile accordions
  const accordions = [...document.querySelectorAll(".mobile-accordion")];

  const setAccordionState = (accordion, isOpen) => {
    const trigger = accordion.querySelector(".accordion-trigger");
    accordion.classList.toggle("is-open", isOpen);
    trigger?.setAttribute("aria-expanded", String(isOpen));
  };

  accordions.forEach((accordion) => {
    const trigger = accordion.querySelector(".accordion-trigger");
    trigger?.addEventListener("click", () => {
      const willOpen = !accordion.classList.contains("is-open");
      setAccordionState(accordion, willOpen);
    });
  });

  // Open target mobile accordion when navigating via anchor links
  const openAccordionForHash = (hash) => {
    if (!hash || hash === "#top") return;
    const target = document.querySelector(hash);
    if (!target) return;
    const acc = target.closest(".mobile-accordion");
    if (acc) setAccordionState(acc, true);
  };

  navLinks?.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      closeMenu();
      const href = link.getAttribute("href") || "";
      if (href.startsWith("#")) openAccordionForHash(href);
    });
  });

  document.querySelectorAll("[data-open-accordion]").forEach((el) => {
    el.addEventListener("click", () => {
      const name = el.getAttribute("data-open-accordion");
      const acc = document.querySelector(`[data-accordion="${name}"]`);
      if (acc) setAccordionState(acc, true);
    });
  });

  // Demo media progressive enhancement:
  // Plays ./assets/kintaro_demo.mp4 when present, else falls back to ./assets/kintaro_demo.gif,
  // else keeps the crisp built-in terminal preview visible (never an empty black box).
  const video = document.getElementById("demo-video");
  const gifFallback = document.getElementById("demo-gif-fallback");
  const terminalFallback = document.getElementById("demo-terminal-fallback");

  const showVideo = () => {
    video?.classList.remove("hidden");
    gifFallback?.classList.add("hidden");
    terminalFallback?.classList.add("hidden");
  };

  const tryGifFallback = () => {
    if (!gifFallback) return;
    gifFallback.addEventListener("load", () => {
      if (gifFallback.naturalWidth > 0) {
        video?.classList.add("hidden");
        terminalFallback?.classList.add("hidden");
        gifFallback.classList.remove("hidden");
      }
    }, { once: true });
    gifFallback.src = "./assets/kintaro_demo.gif";
  };

  if (video) {
    if (video.readyState >= 2) {
      showVideo();
    } else {
      video.addEventListener("loadeddata", showVideo, { once: true });
      const source = video.querySelector("source");
      source?.addEventListener("error", tryGifFallback, { once: true });
      video.addEventListener("error", tryGifFallback, { once: true });
      if (video.networkState === HTMLMediaElement.NETWORK_NO_SOURCE) {
        tryGifFallback();
      } else {
        video.load();
      }
    }
  }
})();
