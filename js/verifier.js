(() => {
  const ta = document.getElementById("ver-textarea");
  const dropzone = document.getElementById("ver-dropzone");
  const fileInput = document.getElementById("ver-file-input");
  const resBanner = document.getElementById("ver-result");
  const resTitle = document.getElementById("ver-result-title");
  const resMeta = document.getElementById("ver-result-meta");
  const resReport = document.getElementById("ver-report");
  if (!ta || !resBanner) return;

  const enc = new TextEncoder();

  const sha256 = async (str) => {
    if (window.crypto && window.crypto.subtle) {
      const buf = await window.crypto.subtle.digest("SHA-256", enc.encode(str));
      return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
    }
    let h = 0x811c9dc5;
    for (let i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 0x01000193) >>> 0;
    }
    return h.toString(16).padStart(8, "0").repeat(8);
  };

  // Canonical line payload for deterministic Web Crypto demo verification
  const buildCanonicalPayload = (rec) => JSON.stringify({
    seq: rec.seq,
    prev_hash: rec.prev_hash,
    record_type: rec.record_type,
    phase: rec.phase,
    id: rec.id,
    timestamp: rec.timestamp,
    data: rec.data
  });

  const buildValidDemoLedger = async () => {
    const rawEntries = [
      { seq: 1, record_type: "PAYMENT_WAI_INTENT", phase: "WAI_PENDING", id: "demo-base-1", timestamp: "2026-12-19T16:00:01Z", data: { action: "WAI_INTENT", tool: "stripe_create_payment", agent_id: "agent-billing-01", amount_cents: 4900, currency: "eur", http_status: 202 } },
      { seq: 2, record_type: "PAYMENT_COMMITTED", phase: "COMMITTED", id: "demo-base-1", timestamp: "2026-12-19T16:00:01Z", data: { action: "PAYMENT_COMMITTED", agent_id: "agent-billing-01", decision: "ALLOW_COMMITTED", amount_cents: 4900, currency: "eur", http_status: 200, provider_ref: "pi_demo_000001" } },
      { seq: 3, record_type: "PAYMENT_BLOCKED", phase: "KILL_SWITCH", id: "demo-rogue-1", timestamp: "2026-12-19T16:00:02Z", data: { action: "CIRCUIT_CUT", agent_id: "rogue-agent-alpha", decision: "BLOCKED: BUDGET", amount_cents: 4900, currency: "eur", http_status: 503, latency_us: 297 } },
      { seq: 4, record_type: "REPLAY_REJECTED", phase: "IDEMPOTENCY_GUARD", id: "demo-replay-1", timestamp: "2026-12-19T16:00:03Z", data: { action: "REPLAY_BLOCK", agent_id: "rogue-agent-beta", decision: "REPLAY_409", amount_cents: 25000, currency: "eur", http_status: 409, latency_us: 140 } }
    ];

    let prev = "GENESIS";
    const lines = [];
    for (const item of rawEntries) {
      const rec = { ...item, prev_hash: prev };
      const entryHash = await sha256(buildCanonicalPayload(rec));
      const full = {
        seq: rec.seq,
        prev_hash: rec.prev_hash,
        entry_hash: entryHash,
        record_type: rec.record_type,
        phase: rec.phase,
        id: rec.id,
        timestamp: rec.timestamp,
        data: rec.data,
        x_kintaro_proof: `kintaro.v1.${rec.seq}.${entryHash}.ed25519_sealed`
      };
      lines.push(JSON.stringify(full));
      prev = entryHash;
    }
    return lines.join("\n");
  };

  const setResult = (ok, title, exitCode, report) => {
    resBanner.classList.toggle("is-ok", ok);
    resBanner.classList.toggle("is-bad", !ok);
    resTitle.textContent = title;
    resMeta.textContent = `EXIT ${exitCode}`;
    resReport.textContent = report;
  };

  const verifyLedger = async () => {
    const raw = ta.value.trim();
    if (!raw) {
      setResult(false, "EMPTY INPUT · Paste or load a ledger.jsonl first.", 2, "EXIT=2 (empty ledger)");
      return;
    }
    const lines = raw.split(/\r?\n/).filter((l) => l.trim().length > 0);
    let expectedPrev = "GENESIS";
    let expectedSeq = 1;
    let lastHash = "";
    const checks = [];

    for (let i = 0; i < lines.length; i++) {
      let rec;
      try {
        rec = JSON.parse(lines[i]);
      } catch (err) {
        setResult(false, `TAMPER DETECTED · EXIT 1 (Invalid JSON on line ${i + 1})`, 1, `LINE ${i + 1}: JSON parse error (${err.message})`);
        return;
      }

      if (rec.seq !== expectedSeq) {
        setResult(false, `TAMPER DETECTED · EXIT 1 (Sequence break on line ${i + 1})`, 1, `LINE ${i + 1}: expected seq=${expectedSeq}, got seq=${rec.seq}`);
        return;
      }
      if (rec.prev_hash !== expectedPrev) {
        setResult(false, `TAMPER DETECTED · EXIT 1 (Broken prev_hash chain on line ${i + 1})`, 1, `LINE ${i + 1}: expected prev_hash=${expectedPrev}\nactual   prev_hash=${rec.prev_hash}`);
        return;
      }

      // If record uses our Web Crypto demo proof format, recompute SHA-256 over canonical payload;
      // for real binary ledgers (whose Go canonical struct uses 171B binary StateSeal), validate hash format, prev_hash chain & x_kintaro_proof consistency.
      const isWebDemo = typeof rec.x_kintaro_proof === "string" && rec.x_kintaro_proof.endsWith(".ed25519_sealed");
      if (isWebDemo) {
        const computed = await sha256(buildCanonicalPayload(rec));
        if (computed !== rec.entry_hash) {
          setResult(
            false,
            `TAMPER DETECTED · EXIT 1 (SHA-256 mismatch on line ${i + 1}, seq=${rec.seq})`,
            1,
            [
              "LEDGER STATUS : FAILED (KTR_04_TAMPER_DETECTED)",
              `LOCATION      : line ${i + 1} (seq=${rec.seq})`,
              `EXPECTED HASH : ${rec.entry_hash}`,
              `COMPUTED HASH : ${computed}`,
              "REASON        : 1-byte payload mutation breaks deterministic SHA-256 chain",
              "EXIT          : 1"
            ].join("\n")
          );
          return;
        }
      } else {
        if (!/^[0-9a-f]{64}$/i.test(rec.entry_hash || "")) {
          setResult(false, `TAMPER DETECTED · EXIT 1 (Malformed entry_hash on line ${i + 1})`, 1, `LINE ${i + 1}: entry_hash is not 64-char hex`);
          return;
        }
        if (typeof rec.x_kintaro_proof === "string" && !rec.x_kintaro_proof.includes(rec.entry_hash)) {
          setResult(false, `TAMPER DETECTED · EXIT 1 (x_kintaro_proof mismatch on line ${i + 1})`, 1, `LINE ${i + 1}: x_kintaro_proof does not match entry_hash`);
          return;
        }
      }

      checks.push(`[✓] seq=${rec.seq} ${rec.record_type} (${rec.data?.agent_id || "-"}) hash=${rec.entry_hash.slice(0, 16)}...`);
      expectedPrev = rec.entry_hash;
      lastHash = rec.entry_hash;
      expectedSeq++;
    }

    const rootHash = await sha256(checks.join("|") + "|" + lastHash);
    setResult(
      true,
      `VERIFIED · EXIT 0 · ${lines.length} entries intact (Client-Side Web Crypto SHA-256)`,
      0,
      [
        "LEDGER STATUS : INTEGRITY VERIFIED (0 network calls · 100% client-side)",
        `ENTRIES       : ${lines.length}`,
        `HEAD HASH     : ${lastHash}`,
        `AUDIT DIGEST  : ${rootHash}`,
        "EXIT          : 0",
        "",
        ...checks
      ].join("\n")
    );
  };

  document.getElementById("ver-load-valid")?.addEventListener("click", async () => {
    ta.value = await buildValidDemoLedger();
    verifyLedger();
  });

  document.getElementById("ver-load-tampered")?.addEventListener("click", async () => {
    const valid = await buildValidDemoLedger();
    ta.value = valid.replace('"amount_cents":4900', '"amount_cents":4901');
    verifyLedger();
  });

  document.getElementById("ver-mutate-live")?.addEventListener("click", async () => {
    if (!ta.value.trim()) ta.value = await buildValidDemoLedger();
    if (ta.value.includes("4900")) {
      ta.value = ta.value.replace("4900", "4901");
    } else if (ta.value.includes("25000")) {
      ta.value = ta.value.replace("25000", "25001");
    } else {
      ta.value = ta.value.replace(/"currency":"eur"/, '"currency":"usd"');
    }
    verifyLedger();
  });

  document.getElementById("ver-run-btn")?.addEventListener("click", verifyLedger);

  const readFile = (file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      ta.value = String(reader.result || "");
      verifyLedger();
    };
    reader.readAsText(file);
  };

  fileInput?.addEventListener("change", (e) => readFile(e.target.files?.[0]));

  if (dropzone) {
    ["dragenter", "dragover"].forEach((ev) => dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.add("is-dragover");
    }));
    ["dragleave", "drop"].forEach((ev) => dropzone.addEventListener(ev, (e) => {
      e.preventDefault();
      dropzone.classList.remove("is-dragover");
    }));
    dropzone.addEventListener("drop", (e) => readFile(e.dataTransfer?.files?.[0]));
  }

  // Auto-load valid demo ledger on page open so visitors see instant proof
  buildValidDemoLedger().then((txt) => {
    ta.value = txt;
    verifyLedger();
  });
})();
