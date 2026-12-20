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
      nav_contact: "Contact",
      hero_subtitle: "Autonomous Financial Shield & Local Circuit-Breaker for AI Agents.",
      hero_intro: "Stop runaway AI agents locally in under one millisecond. A single static binary under 10 MB, no cloud, no telemetry, with offline cryptographic audit.",
      copy: "Copy",
      copied: "Copied!",
      btn_download: "Download v1.1.0",
      btn_github: "View on GitHub",
      acc_features: "Key Features",
      acc_commands: "Commands",
      acc_download: "Downloads & Verification",
      acc_security: "Security, License & Contact",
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
      contact_title: "Contact",
      contact_desc: "Licensing, commercial inquiries & security disclosures:",
      footer_legal: "Binary-only distribution under the proprietary Evaluation & Binary Distribution License.<br>Copyright © 2026 Kintaro ATLAS. All rights reserved.",
      footer_issues: "Issues"
    },
    fr: {
      skip: "Aller au contenu",
      nav_product: "Produit",
      nav_architecture: "Architecture",
      nav_commands: "Commandes",
      nav_download: "Télécharger",
      nav_security: "Sécurité",
      nav_license: "Licence",
      nav_contact: "Contact",
      hero_subtitle: "Bouclier Financier Autonome & Coupe-Circuit Local pour Agents IA.",
      hero_intro: "Arrêtez les agents IA hors de contrôle localement en moins d'une milliseconde. Un binaire statique unique de moins de 10 Mo, sans cloud, sans télémétrie, avec audit cryptographique hors ligne.",
      copy: "Copier",
      copied: "Copié !",
      btn_download: "Télécharger v1.1.0",
      btn_github: "Voir sur GitHub",
      acc_features: "Fonctionnalités clés",
      acc_commands: "Commandes",
      acc_download: "Téléchargements & Vérification",
      acc_security: "Sécurité, Licence & Contact",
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
      contact_title: "Contact",
      contact_desc: "Licences, demandes commerciales et signalements sécurité :",
      footer_legal: "Distribution binaire uniquement sous la licence propriétaire Evaluation & Binary Distribution License.<br>Copyright © 2026 Kintaro ATLAS. Tous droits réservés.",
      footer_issues: "Issues"
    },
    ja: {
      skip: "コンテンツへ移動",
      nav_product: "製品",
      nav_architecture: "アーキテクチャ",
      nav_commands: "コマンド",
      nav_download: "ダウンロード",
      nav_security: "セキュリティ",
      nav_license: "ライセンス",
      nav_contact: "連絡先",
      hero_subtitle: "AIエージェント向け自律型ファイナンシャル・シールド＆ローカル・サーキットブレーカー。",
      hero_intro: "暴走するAIエージェントをローカル環境で1ミリ秒未満に遮断。10 MB未満の単一静的バイナリ、クラウド不要、テレメトリ無し、オフライン暗号監査を搭載。",
      copy: "コピー",
      copied: "コピー完了",
      btn_download: "v1.1.0 をダウンロード",
      btn_github: "GitHub で見る",
      acc_features: "主な特徴",
      acc_commands: "コマンド",
      acc_download: "ダウンロードと検証",
      acc_security: "セキュリティ・ライセンス・連絡先",
      feat1_title: "単一静的バイナリ",
      feat1_desc: "10 MB未満、Pure Go（CGO_ENABLED=0）、外部依存ゼロで即座に実行可能。",
      feat2_title: "ゼロクラウド / エアギャップ",
      feat2_desc: "テレメトリ無し、外部通信ゼロ。制御プレーンはループバック（127.0.0.1 / ::1）に厳格固定。",
      feat3_title: "暗号監査ログ",
      feat3_desc: "正規化 StateSeal（171B）、オフライン署名ログ、改ざん検知、フォレンジック出力（incident-pack）。",
      feat4_title: "多言語 CLI",
      feat4_desc: "en・fr・ja・zh の4言語を内蔵。追加ダウンロード不要。",
      demo_bar: "kintaro demo — ローカル・サーキットブレーカー実行例",
      commands_heading: "コマンドと機能",
      core_commands: "コアコマンド",
      ops_control: "運用・制御",
      cmd_demo: "サーキットブレーカーの動作をシミュレーション",
      cmd_serve: "ローカルデーモンを起動（ループバック）",
      cmd_radar: "ローカル監視ダッシュボードを表示",
      cmd_verify: "暗号整合性をオフライン検証",
      cmd_incident: "フォレンジック用インシデントパックを出力",
      cmd_kill: "緊急停止（即時遮断）",
      cmd_resume: "制御付きで再開",
      cmd_doctor: "ローカル環境診断を実行",
      cmd_status: "システム状態を表示",
      cmd_bench: "性能ベンチマークを実行",
      cmd_lang: "表示言語の切替（en/fr/ja/zh）",
      cmd_version: "バージョンとビルド情報を表示",
      cmd_help: "ヘルプとコマンド一覧を表示",
      download_heading: "ダウンロード・SHA-256・検証",
      release_link: "リリース v1.1.0 ↗",
      th_platform: "プラットフォーム",
      th_file: "ファイル",
      th_size: "正確なサイズ",
      size_linux: "9,412,760 バイト<br>(8.98 MB)",
      size_macos: "9,276,690 バイト<br>(8.85 MB)",
      verify_heading: "検証コマンド",
      gk_title: "macOS Gatekeeper に関する注意",
      gk_desc: "macOS向け v1.1.0 バイナリは Apple Developer 署名されていません。SHA-256 検証後、次を実行してください：",
      arch_title: "アーキテクチャ",
      arch_desc: "決定論的制御、オフライン監査、本番運用に対応した最小構成のローカル・サーキットブレーカー。",
      sec_title: "セキュリティ",
      sec_desc: "署名付き整合性保証、改ざん検知、フォレンジック出力（incident-pack）、テレメトリ完全排除。",
      lic_title: "ライセンス",
      lic_desc: "独自の Evaluation & Binary Distribution License に基づくバイナリ専用配布。",
      contact_title: "お問い合わせ",
      contact_desc: "ライセンス・商用利用・セキュリティ報告のお問い合わせ：",
      footer_legal: "独自の Evaluation & Binary Distribution License に基づくバイナリ専用配布。<br>Copyright © 2026 Kintaro ATLAS. All rights reserved.",
      footer_issues: "Issues"
    },
    zh: {
      skip: "跳至正文",
      nav_product: "产品",
      nav_architecture: "架构",
      nav_commands: "命令",
      nav_download: "下载",
      nav_security: "安全",
      nav_license: "许可",
      nav_contact: "联系",
      hero_subtitle: "面向 AI 智能体的自主财务护盾与本地熔断器。",
      hero_intro: "在本地于 1 毫秒内阻断失控的 AI 智能体。小于 10 MB 的单一静态二进制文件，无云端依赖、无遥测，支持离线加密审计。",
      copy: "复制",
      copied: "已复制",
      btn_download: "下载 v1.1.0",
      btn_github: "在 GitHub 查看",
      acc_features: "核心特性",
      acc_commands: "命令列表",
      acc_download: "下载与校验",
      acc_security: "安全、许可与联系",
      feat1_title: "单一静态二进制",
      feat1_desc: "体积 < 10 MB，纯 Go 构建（CGO_ENABLED=0），零外部依赖，开箱即用。",
      feat2_title: "零云端 / 气隙隔离",
      feat2_desc: "无遥测、无外发网络请求。控制平面严格锁定在本地回环地址（127.0.0.1 / ::1）。",
      feat3_title: "加密审计",
      feat3_desc: "规范化 StateSeal（171B）、离线签名审计日志、篡改检测与取证导出（incident-pack）。",
      feat4_title: "多语言 CLI",
      feat4_desc: "内置 en、fr、ja、zh 四种语言，无需额外下载语言包。",
      demo_bar: "kintaro demo — 本地熔断器实时演示",
      commands_heading: "命令与能力",
      core_commands: "核心命令",
      ops_control: "运维与控制",
      cmd_demo: "模拟熔断器触发流程",
      cmd_serve: "启动本地守护进程（回环地址）",
      cmd_radar: "打开本地监控面板",
      cmd_verify: "离线校验加密完整性",
      cmd_incident: "导出取证事件包",
      cmd_kill: "紧急停止（立即阻断）",
      cmd_resume: "受控恢复运行",
      cmd_doctor: "运行本地诊断",
      cmd_status: "查看系统状态",
      cmd_bench: "运行性能基准测试",
      cmd_lang: "语言切换管理（en/fr/ja/zh）",
      cmd_version: "查看版本与构建信息",
      cmd_help: "查看帮助与命令列表",
      download_heading: "下载、SHA-256 与校验",
      release_link: "发布页 v1.1.0 ↗",
      th_platform: "平台",
      th_file: "文件",
      th_size: "精确大小",
      size_linux: "9,412,760 字节<br>(8.98 MB)",
      size_macos: "9,276,690 字节<br>(8.85 MB)",
      verify_heading: "校验命令",
      gk_title: "macOS Gatekeeper 说明",
      gk_desc: "macOS 版 v1.1.0 二进制未经过 Apple Developer 签名。完成 SHA-256 校验后，请运行：",
      arch_title: "架构",
      arch_desc: "具备确定性控制、离线审计与极简生产级二进制形态的本地熔断器。",
      sec_title: "安全",
      sec_desc: "签名完整性保护、篡改检测、取证导出（incident-pack）与零遥测设计。",
      lic_title: "许可",
      lic_desc: "仅以二进制形式依据专有《Evaluation & Binary Distribution License》分发。",
      contact_title: "联系我们",
      contact_desc: "许可授权、商务合作与安全漏洞披露：",
      footer_legal: "仅以二进制形式依据专有《Evaluation & Binary Distribution License》分发。<br>Copyright © 2026 Kintaro ATLAS. 保留所有权利。",
      footer_issues: "Issues"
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
  };

  // 4-language switcher (EN | FR | JA | ZH) — in-memory only, zero cookies/storage
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => applyLanguage(btn.dataset.lang));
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

  const CHECK_ICON = '<svg class="icon-sm" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>';

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    const originalSvg = btn.querySelector("svg")?.outerHTML || "";
    btn.addEventListener("click", async () => {
      const target = document.getElementById(btn.dataset.copy);
      if (!target) return;
      const label = btn.querySelector(".copy-label");
      try {
        await copyText(target.textContent.trim());
        btn.classList.add("copied");
        if (label) {
          label.textContent = TRANSLATIONS[currentLang].copied;
        } else if (originalSvg) {
          btn.innerHTML = CHECK_ICON;
        }
        window.setTimeout(() => {
          btn.classList.remove("copied");
          if (label) {
            label.textContent = TRANSLATIONS[currentLang].copy;
          } else if (originalSvg) {
            btn.innerHTML = originalSvg;
          }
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
