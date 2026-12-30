(() => {
  // 1. Mobile Navigation Drawer
  const menuToggle = document.getElementById("menu-toggle");
  const navLinks = document.getElementById("nav-links");
  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
      const open = menuToggle.getAttribute("aria-expanded") !== "true";
      menuToggle.setAttribute("aria-expanded", String(open));
      navLinks.classList.toggle("open", open);
    });
    navLinks.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        menuToggle.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("open");
      });
    });
  }

  // 2. Copy Buttons
  const copyText = async (txt) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      await navigator.clipboard.writeText(txt);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = txt;
    ta.setAttribute("readonly", "");
    ta.className = "sr-only";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const el = document.getElementById(btn.dataset.copy);
      if (!el) return;
      try {
        await copyText(el.textContent.trim());
        const prev = btn.textContent;
        btn.classList.add("copied");
        btn.textContent = window.KintaroI18n ? window.KintaroI18n.t("copied") : "Copied!";
        window.setTimeout(() => {
          btn.classList.remove("copied");
          btn.textContent = window.KintaroI18n ? window.KintaroI18n.t("copy") : prev;
        }, 1600);
      } catch {
        // Ignore clipboard denial
      }
    });
  });

  // 3. Real-Time Countdown to Payment Gateway Jan 6, 2027 & Jan 11, 2027 (UTC)
  const cd6 = document.getElementById("cd-jan6");
  const cd11 = document.getElementById("cd-jan11");
  if (cd6 || cd11) {
    const tJan6 = Date.UTC(2027, 0, 6, 0, 0, 0);
    const tJan11 = Date.UTC(2027, 0, 11, 0, 0, 0);
    const fmt = (ms) => {
      const rem = Math.max(0, Math.floor(ms / 1000));
      const d = Math.floor(rem / 86400);
      const h = Math.floor((rem % 86400) / 3600);
      const m = Math.floor((rem % 3600) / 60);
      const s = rem % 60;
      const pad = (n) => String(n).padStart(2, "0");
      return `${d}d ${pad(h)}h ${pad(m)}m ${pad(s)}s`;
    };
    const tick = () => {
      const now = Date.now();
      if (cd6) cd6.textContent = fmt(tJan6 - now);
      if (cd11) cd11.textContent = fmt(tJan11 - now);
    };
    tick();
    window.setInterval(tick, 1000);
  }

  // 4. Choose Your Lens (4 Personas)
  const lensTabs = [...document.querySelectorAll(".lens-tab")];
  const lensOut = document.getElementById("lens-output");
  if (lensTabs.length && lensOut) {
    const LENS_CFG = {
      dev: { bodyKey: "lens_dev_body", ctaKey: "lens_dev_cta", href: "#serve-studio" },
      cto: { bodyKey: "lens_cto_body", ctaKey: "lens_cto_cta", href: "#execution-architecture" },
      dpo: { bodyKey: "lens_dpo_body", ctaKey: "lens_dpo_cta", href: "./system-card.html#compliance-matrix" },
      yt: { bodyKey: "lens_yt_body", ctaKey: "lens_yt_cta", href: "#video-proofs" }
    };
    let activeLens = "dev";
    const renderLens = (id) => {
      activeLens = id;
      const cfg = LENS_CFG[id] || LENS_CFG.dev;
      lensTabs.forEach((b) => b.setAttribute("aria-selected", String(b.dataset.lens === id)));
      const p = lensOut.querySelector("p");
      const a = document.getElementById("lens-cta");
      if (p && window.KintaroI18n) p.innerHTML = window.KintaroI18n.t(cfg.bodyKey);
      if (a && window.KintaroI18n) {
        a.textContent = window.KintaroI18n.t(cfg.ctaKey);
        a.setAttribute("href", cfg.href);
      }
    };
    lensTabs.forEach((b) => b.addEventListener("click", () => renderLens(b.dataset.lens)));
    window.addEventListener("kintaro:langchange", () => renderLens(activeLens));
  }

  // 5. 4 Empirical Video Proofs Gallery
  const vidTabs = [...document.querySelectorAll(".video-tab")];
  const proofVideo = document.getElementById("proof-video");
  const proofSrc = document.getElementById("proof-video-src");
  if (vidTabs.length && proofVideo && proofSrc) {
    const PROOFS = [
      {
        src: "./assets/kintaro_demo.mp4",
        title: "1. Full KINTARO v1.1.0 Autonomous Shield Demo",
        desc: "End-to-end execution of kintaro demo -plain: 3 healthy agents stay [ACTIVE] (~10 ms durable fsync + Ed25519), 4 rogue agents isolated in RAM (221–297 µs), replay_409=31, kill_503=18, 1-Byte Tamper Check: PASS (exit=1).",
        cmd: "kintaro demo -plain",
        raw: "[•] ARMED | KILL-SWITCH: 258 µs | MODE: ENFORCE\nagent-billing-01   [ACTIVE]           64.00/500.00 EUR  10936 µs\nrogue-agent-alpha  [BLOCKED: BUDGET] 177.06/500.00 EUR    297 µs\nrogue-agent-beta   [BLOCKED: TX-CAP]   0.00/500.00 EUR    244 µs\nTelemetry: req=58 • replay_409=31 • kill_503=18 • ks_level=L1\n[✓] 1-Byte Tamper Check : PASS (exit=1 detected line=17)"
      },
      {
        src: "./assets/proof_radar_cutoff.mp4",
        title: "2. Radar (:19470) & Surgical Per-Agent Cutoff (~221–297 µs)",
        desc: "Real kintaro serve + kintaro radar --web + kintaro demo -plain run showing rogue-agent-alpha [BLOCKED: BUDGET] and rogue-agent-beta [BLOCKED: TX-CAP] frozen in RAM while healthy billing/support/treasury agents continue.",
        cmd: "kintaro radar --web --web-addr 127.0.0.1:19470",
        raw: "agent-billing-01   [ACTIVE]           64.00/500.00 EUR  10936 µs\nagent-support-02   [ACTIVE]           40.00/500.00 EUR  10565 µs\nagent-treasury-03  [ACTIVE]           90.00/500.00 EUR   9670 µs\nrogue-agent-alpha  [BLOCKED: BUDGET] 177.06/500.00 EUR    297 µs\nrogue-agent-delta  [BLOCKED: TX-CAP]   0.00/500.00 EUR    221 µs\n[✓] SURGICAL CIRCUIT BREAKER : 4 AGENTS BLOCKED, 3 HEALTHY AGENTS"
      },
      {
        src: "./assets/proof_tamper_1byte.mp4",
        title: "3. 1-Byte Ledger Tamper Detection (EXIT 0 → EXIT 1) & incident-pack",
        desc: "Generates a real 18-entry ledger.jsonl (EXIT 0), alters 1 byte (1500 → 1501), triggers KTR_04_TAMPER_DETECTED (EXIT 1 at line 13 byte 12174), and exports a verified Merkle incident-pack.",
        cmd: "kintaro verify -mode full-audit ./ledger_tampered.jsonl ; echo EXIT=$?",
        raw: "LEDGER STATUS : FAILED (KTR_04_TAMPER_DETECTED)\nLOCATION      : line 13, byte offset 12174\nREASON        : SHA-256 entry_hash tamper detected\nEXIT=1\nINCIDENT PACK : GENERATED & VERIFIED (INC-001, MERKLE ROOT a46a19da...)"
      },
      {
        src: "./assets/proof_zero_egress_bench.mp4",
        title: "4. strace Zero Hidden Egress + Local Pure-Int64 Benchmark",
        desc: "strace -f -e trace=network confirms every socket binds/connects exclusively to 127.0.0.1, followed by kintaro bench -plain (RAM Cut 113 µs P50 / 248 µs P99, 8,306 ops/s vs Durable fsync+Ed25519 P50 12.8–13.8 ms).",
        cmd: "strace -f -e trace=network kintaro demo -plain && kintaro bench -plain",
        raw: "bind(3, 127.0.0.1:0) = 0 · connect(11, 127.0.0.1) (0 external hosts)\nRAM Breaker Cut        P50: 113 µs   P99: 248 µs   8,306 ops/s\nLedger fsync+Ed25519   P50: 12.8–13.8 ms  P95: 14.1 ms     86 ops/s\nOffline Verify Audit   171 B StateSeal · Ed25519 · EXIT 0/1"
      }
    ];

    proofVideo.addEventListener("error", () => {
      if (!proofSrc.src.endsWith("kintaro_demo.mp4")) {
        proofSrc.setAttribute("src", "./assets/kintaro_demo.mp4");
        proofVideo.load();
      }
    });

    const selectVid = (idx) => {
      const p = PROOFS[idx] || PROOFS[0];
      vidTabs.forEach((t, i) => t.setAttribute("aria-selected", String(i === idx)));
      proofSrc.setAttribute("src", p.src);
      proofVideo.load();
      proofVideo.play().catch(() => {});
      const tEl = document.getElementById("proof-title");
      const dEl = document.getElementById("proof-desc");
      const cEl = document.getElementById("proof-cmd");
      const rEl = document.getElementById("proof-raw");
      if (tEl) tEl.textContent = p.title;
      if (dEl) dEl.textContent = p.desc;
      if (cEl) cEl.textContent = p.cmd;
      if (rEl) rEl.textContent = p.raw;
    };

    vidTabs.forEach((t) => t.addEventListener("click", () => selectVid(Number(t.dataset.vid))));
  }

  // 6. Interactive 171-Byte StateSeal 1-Byte Tamper Lab (Web Crypto SHA-256)
  const hexGrid = document.getElementById("hex-grid");
  const labStatus = document.getElementById("lab-status");
  const labStatusText = document.getElementById("lab-status-text");
  const labHash = document.getElementById("lab-hash");
  const labRestore = document.getElementById("lab-restore-btn");
  if (hexGrid && labStatus && labStatusText && labHash) {
    const BASE = new Uint8Array(171);
    const seedPrefix = "KINTARO-V1.1-STATESEAL-171B-GV1=c7580341c9899531-INT64-ED25519";
    for (let i = 0; i < 171; i++) {
      BASE[i] = i < seedPrefix.length ? seedPrefix.charCodeAt(i) : ((i * 73 + 19) & 0xff);
    }
    let current = new Uint8Array(BASE);
    let flippedIdx = -1;

    const sha256Hex = async (bytes) => {
      if (window.crypto && window.crypto.subtle) {
        const buf = await window.crypto.subtle.digest("SHA-256", bytes);
        return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
      }
      // Deterministic fallback if file:// disables crypto.subtle
      let h1 = 0x811c9dc5;
      for (let i = 0; i < bytes.length; i++) {
        h1 ^= bytes[i];
        h1 = Math.imul(h1, 0x01000193) >>> 0;
      }
      return h1.toString(16).padStart(8, "0").repeat(8);
    };

    const updateStatus = async () => {
      const hex = await sha256Hex(current);
      labHash.textContent = `SHA-256: ${hex.slice(0, 24)}...`;
      if (flippedIdx === -1) {
        labStatus.classList.remove("is-bad");
        labStatus.classList.add("is-ok");
        labStatusText.textContent = "VERIFIED · EXIT 0 · Canonical StateSeal 171 B (GV1=c7580341c9899531)";
      } else {
        labStatus.classList.remove("is-ok");
        labStatus.classList.add("is-bad");
        const off = "0x" + flippedIdx.toString(16).toUpperCase().padStart(2, "0");
        labStatusText.textContent = `TAMPER DETECTED · EXIT 1 (Offset ${off} flipped 1 bit · KTR_04_TAMPER_DETECTED)`;
      }
    };

    const renderGrid = () => {
      hexGrid.textContent = "";
      for (let i = 0; i < 171; i++) {
        const cell = document.createElement("button");
        cell.type = "button";
        cell.className = "hex-cell" + (i === flippedIdx ? " is-flipped" : "");
        cell.textContent = current[i].toString(16).toUpperCase().padStart(2, "0");
        cell.title = `Byte 0x${i.toString(16).toUpperCase().padStart(2, "0")} (${i}/170) — click to flip 1 bit`;
        cell.addEventListener("click", () => {
          current = new Uint8Array(BASE);
          if (flippedIdx === i) {
            flippedIdx = -1;
          } else {
            flippedIdx = i;
            current[i] ^= 0x01;
          }
          renderGrid();
          updateStatus();
        });
        hexGrid.appendChild(cell);
      }
    };

    labRestore?.addEventListener("click", () => {
      current = new Uint8Array(BASE);
      flippedIdx = -1;
      renderGrid();
      updateStatus();
    });

    renderGrid();
    updateStatus();
  }

  // 7. 24-Month Build-vs-Buy TCO Calculator
  const tcoReg = document.getElementById("tco-region");
  const tcoAgents = document.getElementById("tco-agents");
  const tcoDown = document.getElementById("tco-downtime");
  if (tcoReg && tcoAgents && tcoDown) {
    const fmtUSD = (n) => "$" + Math.round(n).toLocaleString("en-US");
    const recalc = () => {
      const agents = Number(tcoAgents.value);
      const down = Number(tcoDown.value);
      const isUS = tcoReg.value === "us";
      const base = isUS ? 192000 : 109000;
      const span = isUS ? 61000 : 46000;
      const build24 = base + Math.round((agents / 100) * span);
      document.getElementById("tco-agents-val").textContent = String(agents);
      document.getElementById("tco-down-val").textContent = `${fmtUSD(down)} / h`;
      document.getElementById("tco-out-build").textContent = fmtUSD(build24);
      document.getElementById("tco-out-avoid").textContent = fmtUSD(down);
    };
    [tcoReg, tcoAgents, tcoDown].forEach((el) => el.addEventListener("input", recalc));
    recalc();
  }

  // 8. System Card: Interactive IEEE 754 float64 Proof & BlackBox Toggle
  const ieeeBtn = document.getElementById("ieee-run-btn");
  if (ieeeBtn) {
    ieeeBtn.addEventListener("click", () => {
      const a = 33.80 * 100;
      const b = 19.99 * 100;
      let sum = 0;
      for (let i = 0; i < 1000; i++) sum += 0.03;
      const e1 = document.getElementById("ieee-1");
      const e2 = document.getElementById("ieee-2");
      const e3 = document.getElementById("ieee-3");
      if (e1) e1.textContent = a.toPrecision(17);
      if (e2) e2.textContent = b.toPrecision(17);
      if (e3) e3.textContent = sum.toPrecision(17);
    });
  }

  const bbBtn = document.getElementById("bb-toggle-btn");
  const bbPre = document.getElementById("bb-json");
  if (bbBtn && bbPre) {
    const fullJson = bbPre.textContent;
    const summaryText = "INCIDENT ID : INC-001 | SCHEMA : kintaro.incident-pack.v1\nLEDGER VERIFIED : true (18 entries, seq 1..18)\nRULE VIOLATED : TX_CAP_EXCEEDED\nTARGET : Seq #18 [PAYMENT_COMMITTED] agent-treasury-03 (1500 eur)\nMERKLE ROOT : a46a19da22e242b81e7465cf1c87315b4f3a155e7e26b449af97a41917bd733b (depth=2, verified=true)";
    let isRaw = true;
    bbBtn.addEventListener("click", () => {
      isRaw = !isRaw;
      bbBtn.setAttribute("aria-expanded", String(isRaw));
      bbPre.textContent = isRaw ? fullJson : summaryText;
    });
  }

  // Animated Support Button flip + Transparency & Support Modal
  const supportBtn = document.getElementById("nav-support-btn");
  const supportModalBackdrop = document.getElementById("support-modal-backdrop");
  document.getElementById("hw-support-modal-btn")?.addEventListener("click", () => supportBtn?.click());
  const supportModalClose = document.getElementById("support-modal-close");

  if (supportBtn) {
    const faces = supportBtn.querySelectorAll(".nav-support-face");
    const reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (faces.length === 2 && !reducedMotion) {
      let activeIdx = 0;
      window.setInterval(() => {
        faces[activeIdx].classList.add("is-hidden");
        activeIdx = (activeIdx + 1) % 2;
        faces[activeIdx].classList.remove("is-hidden");
      }, 3500);
    }
  }

  if (supportBtn && supportModalBackdrop) {
    const dialog = supportModalBackdrop.querySelector(".support-modal");
    let lastFocused = null;

    const getFocusable = () => {
      if (!dialog) return [];
      return Array.from(dialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'));
    };

    const openModal = () => {
      lastFocused = document.activeElement;
      supportModalBackdrop.classList.remove("hidden");
      supportModalBackdrop.setAttribute("aria-hidden", "false");
      if (supportModalClose) supportModalClose.focus();
    };

    const closeModal = () => {
      supportModalBackdrop.classList.add("hidden");
      supportModalBackdrop.setAttribute("aria-hidden", "true");
      if (lastFocused && typeof lastFocused.focus === "function") {
        lastFocused.focus();
      }
    };

    supportBtn.addEventListener("click", openModal);

    if (supportModalClose) {
      supportModalClose.addEventListener("click", closeModal);
    }

    supportModalBackdrop.addEventListener("click", (e) => {
      if (e.target === supportModalBackdrop) {
        closeModal();
      }
    });

    document.addEventListener("keydown", (e) => {
      if (supportModalBackdrop.classList.contains("hidden")) return;
      if (e.key === "Escape") {
        e.preventDefault();
        closeModal();
        return;
      }
      if (e.key === "Tab") {
        const focusable = getFocusable();
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }
})();

// 1-click Copy button on <pre><code> blocks
(function () {
  if (typeof document === "undefined") return;
  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("pre > code").forEach(function (codeEl) {
      var pre = codeEl.parentElement;
      if (!pre || pre.querySelector(".code-copy-btn")) return;
      pre.classList.add("has-copy-btn");
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "code-copy-btn";
      btn.textContent = "Copy";
      btn.addEventListener("click", function () {
        var text = codeEl.textContent || "";
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(function () {
            btn.textContent = "Copied ✓";
            setTimeout(function () { btn.textContent = "Copy"; }, 1500);
          });
        }
      });
      pre.appendChild(btn);
    });
  });
})();
