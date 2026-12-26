(() => {
  const btnSmurf = document.getElementById("sim-btn-smurf");
  const btnReplay = document.getElementById("sim-btn-replay");
  const btnKill = document.getElementById("sim-btn-kill");
  const btnReset = document.getElementById("sim-btn-reset");
  const btnEnforce = document.getElementById("sim-mode-enforce");
  const btnShadow = document.getElementById("sim-mode-shadow");
  if (!btnSmurf) return;

  const elBadSpend = document.getElementById("sim-unprotected-spend");
  const elBadRate = document.getElementById("sim-unprotected-rate");
  const elSaved = document.getElementById("sim-saved-capital");
  const elKsBadge = document.getElementById("sim-ks-badge");
  const elBlocked = document.getElementById("sim-blocked-count");
  const elRogueRow = document.getElementById("radar-rogue");
  const elRogueState = document.getElementById("radar-rogue-state");
  const logBad = document.getElementById("sim-log-bad");
  const logGood = document.getElementById("sim-log-good");

  let timer = null;
  let mode = "ENFORCE";
  let ksLevel = 0;
  let unprotectedCents = 0;
  let kintaroSpentCents = 0;
  const capCents = 100000; // $1,000.00
  let count409 = 0;
  let count503 = 0;
  let ticks = 0;

  const fmtCents = (c) => "$" + (c / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

  const appendLog = (box, line) => {
    box.textContent = (line + "\n" + box.textContent).slice(0, 1400);
  };

  const render = () => {
    const savedCents = Math.max(0, unprotectedCents - kintaroSpentCents);
    elBadSpend.textContent = fmtCents(unprotectedCents);
    elSaved.textContent = `${fmtCents(savedCents)} saved`;
    elKsBadge.textContent = `KS: L${ksLevel} · ${mode}`;
    elBlocked.textContent = `${count409} / ${count503}`;

    if (ksLevel >= 1 && mode === "ENFORCE") {
      elRogueRow.classList.add("is-blocked");
      elRogueState.className = "val-red";
      elRogueState.textContent = `⛔ BLOCKED: BUDGET 503 · 297 µs · L${ksLevel} (${kintaroSpentCents}/100000 ¢)`;
    } else if (ksLevel >= 1 && mode === "SHADOW_AUDIT") {
      elRogueRow.classList.remove("is-blocked");
      elRogueState.className = "val-amber";
      elRogueState.textContent = `⚠ SHADOW_AUDIT WOULD BLOCK (${kintaroSpentCents}/100000 ¢)`;
    } else {
      elRogueRow.classList.remove("is-blocked");
      elRogueState.className = "val-amber";
      elRogueState.textContent = `● ARMED · ${kintaroSpentCents}/100000 ¢`;
    }
  };

  const stopTimer = () => {
    if (timer) {
      window.clearInterval(timer);
      timer = null;
    }
  };

  const runSmurf = () => {
    stopTimer();
    elBadRate.textContent = "$29,400/min";
    appendLog(logBad, "[!] rogue-agent-alpha firing $49.00/tx × 10 req/s directly to Stripe...");
    appendLog(logGood, `[•] kintaro serve (${mode}) monitoring rogue-agent-alpha (cap=100000 ¢)`);
    timer = window.setInterval(() => {
      ticks++;
      // Each tick represents 20 requests = $980 (compressed 2s step to reach $294k quickly in UI)
      const batchTx = 20;
      const txCents = 4900;
      unprotectedCents += batchTx * txCents;

      for (let i = 0; i < batchTx; i++) {
        if (ksLevel === 2 && mode === "ENFORCE") {
          count503++;
        } else if (kintaroSpentCents + txCents > capCents) {
          if (ksLevel < 1) ksLevel = 1;
          if (mode === "ENFORCE") {
            count503++;
          } else {
            kintaroSpentCents += txCents;
          }
        } else {
          kintaroSpentCents += txCents;
        }
      }

      appendLog(logBad, `[200 OK] Stripe charged ${batchTx}×$49.00 → total drained ${fmtCents(unprotectedCents)}`);
      if (ksLevel >= 1 && mode === "ENFORCE") {
        appendLog(logGood, `[503 BLOCKED] rogue-agent-alpha frozen in 297 µs (L${ksLevel}) · healthy agents [ACTIVE]`);
      } else if (mode === "SHADOW_AUDIT" && kintaroSpentCents > capCents) {
        appendLog(logGood, `[SHADOW_AUDIT] cap exceeded (${kintaroSpentCents} ¢) — logged without blocking`);
      } else {
        appendLog(logGood, `[200 ALLOWED] committed fsync+Ed25519 (10.9 ms) · spent ${kintaroSpentCents}/100000 ¢`);
      }

      render();
      if (unprotectedCents >= 29400000) {
        stopTimer();
        appendLog(logBad, "[FATAL] 10-minute mark: $294,000.00 drained on unprotected Stripe key.");
        appendLog(logGood, "[✓] KINTARO saved $293,020.00 (0 healthy agents interrupted).");
      }
    }, 180);
  };

  btnSmurf.addEventListener("click", runSmurf);

  btnReplay.addEventListener("click", () => {
    const burst = 50;
    const txCents = 25000; // $250
    unprotectedCents += burst * txCents;
    if (mode === "ENFORCE") {
      count409 += burst - 1;
      if (kintaroSpentCents + txCents <= capCents && ksLevel < 2) kintaroSpentCents += txCents;
      appendLog(logBad, `[200 OK] Replay storm: 50 × $250.00 = $12,500.00 charged!`);
      appendLog(logGood, `[409 REPLAY] 49 duplicate idempotency requests rejected in 140 µs (RAM)`);
    } else {
      kintaroSpentCents += burst * txCents;
      appendLog(logGood, `[SHADOW_AUDIT] 49 duplicate replays flagged (not blocked in dry-run)`);
    }
    render();
  });

  btnKill.addEventListener("click", () => {
    ksLevel = ksLevel < 2 ? ksLevel + 1 : 2;
    appendLog(logGood, `[KILL-SWITCH] Local operator escalated Kill-Switch to L${ksLevel} via 127.0.0.1:19470`);
    render();
  });

  btnReset.addEventListener("click", () => {
    stopTimer();
    ksLevel = 0;
    unprotectedCents = 0;
    kintaroSpentCents = 0;
    count409 = 0;
    count503 = 0;
    ticks = 0;
    elBadRate.textContent = "$0/min";
    logBad.textContent = "Reset complete. Ready for next attack simulation.";
    logGood.textContent = "kintaro resume → Kill-Switch re-armed to L0. Loopback 127.0.0.1:19470 ready.";
    render();
  });

  const setMode = (m) => {
    mode = m;
    btnEnforce.classList.toggle("active", m === "ENFORCE");
    btnShadow.classList.toggle("active", m === "SHADOW_AUDIT");
    render();
  };

  btnEnforce.addEventListener("click", () => setMode("ENFORCE"));
  btnShadow.addEventListener("click", () => setMode("SHADOW_AUDIT"));

  // Allow Hero CTA to scroll and immediately fire the attack
  document.getElementById("cta-trigger-attack")?.addEventListener("click", () => {
    window.setTimeout(runSmurf, 450);
  });

  render();
})();
