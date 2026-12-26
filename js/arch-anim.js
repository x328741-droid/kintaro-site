(() => {
  const stage = document.getElementById("arch-stage");
  if (!stage) return;

  const transportBtns = [...document.querySelectorAll("[data-arch-transport]")];
  const modeBtns = [...document.querySelectorAll("[data-arch-mode]")];
  const pauseBtn = document.getElementById("arch-pause-btn");

  const coreTransport = document.getElementById("arch-core-transport");
  const coreMode = document.getElementById("arch-core-mode");
  const rogueTag = document.getElementById("arch-rogue-tag");
  const rogueSub = document.getElementById("arch-rogue-sub");

  let transport = "http";
  let mode = "enforce";
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const sync = () => {
    transportBtns.forEach((b) => b.classList.toggle("active", b.dataset.archTransport === transport));
    modeBtns.forEach((b) => b.classList.toggle("active", b.dataset.archMode === mode));
    stage.classList.toggle("mode-shadow", mode === "shadow");
    stage.classList.toggle("is-paused", paused);

    if (coreTransport) {
      coreTransport.textContent = transport === "http" ? "127.0.0.1:19472/mcp" : "Local MCP stdio pipe";
    }
    if (coreMode) {
      coreMode.textContent = mode === "enforce" ? "MODE: ENFORCE · L0→L1" : "MODE: SHADOW_AUDIT · OBSERVE";
    }
    if (rogueTag) {
      rogueTag.textContent = mode === "enforce"
        ? "⛔ BLOCKED IN RAM (~250 µs)"
        : "⚠ LOGGED IN SHADOW_AUDIT";
    }
    if (rogueSub) {
      rogueSub.textContent = mode === "enforce"
        ? "$49/tx loop → HTTP 503 / 409"
        : "Would block (503) — dry-run only";
    }
    if (pauseBtn) {
      pauseBtn.setAttribute("aria-pressed", String(paused));
      pauseBtn.textContent = paused
        ? (window.KintaroI18n ? window.KintaroI18n.t("arch_play") : "▶ Play")
        : (window.KintaroI18n ? window.KintaroI18n.t("arch_pause") : "⏸ Pause");
    }
  };

  transportBtns.forEach((b) => b.addEventListener("click", () => {
    transport = b.dataset.archTransport;
    sync();
  }));

  modeBtns.forEach((b) => b.addEventListener("click", () => {
    mode = b.dataset.archMode;
    sync();
  }));

  pauseBtn?.addEventListener("click", () => {
    paused = !paused;
    sync();
  });

  window.addEventListener("kintaro:langchange", sync);
  sync();
})();
