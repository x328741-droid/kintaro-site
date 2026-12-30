(() => {
  const form = document.getElementById("studio-form");
  if (!form) return;

  const elMode = document.getElementById("st-mode");
  const elBudget = document.getElementById("st-budget");
  const elBudgetHuman = document.getElementById("st-budget-human");
  const elTransport = document.getElementById("st-transport");
  const elMcpAddr = document.getElementById("st-mcp-addr");
  const elUpstreamUrl = document.getElementById("st-upstream-url");
  const elDataDir = document.getElementById("st-datadir");
  const elWebhooks = document.getElementById("st-webhooks");
  const elToken = document.getElementById("st-token");

  const outServe = document.getElementById("studio-serve-cmd");
  const outOps = document.getElementById("studio-ops-cmd");
  const pMcp = document.getElementById("p-mcp");
  const pWebhook = document.getElementById("p-webhook");

  const update = () => {
    const mode = elMode.value;
    const budget = Math.max(100, parseInt(elBudget.value || "100000", 10));
    const transport = elTransport.value;
    const mcpAddr = elMcpAddr.value.trim() || "127.0.0.1:19472";
    const upstreamUrl = (elUpstreamUrl && elUpstreamUrl.value.trim()) || "https://api.provider.example";
    const dataDir = elDataDir.value.trim() || "./kintaro_data";

    elBudgetHuman.textContent = "$" + (budget / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    elMcpAddr.disabled = transport === "stdio";

    const parts = [
      "kintaro serve",
      `-mode ${mode}`,
      `-budget-minor ${budget}`,
      `-transport ${transport}`
    ];

    if (transport === "http") {
      parts.push(`-mcp-addr ${mcpAddr}`);
      if (pMcp) pMcp.textContent = mcpAddr;
    } else if (pMcp) {
      pMcp.textContent = "stdio (local pipe)";
    }

    parts.push(`-data-dir ${dataDir}`);
    parts.push(`-upstream-base-url ${upstreamUrl}`);
    parts.push("-provider-key-file ./provider.key");

    if (elWebhooks.checked) {
      parts.push("-webhook-addr 127.0.0.1:19473");
      parts.push("-webhook-secret-file ./webhook_secret.key");
      if (pWebhook) pWebhook.textContent = "127.0.0.1:19473 (active)";
    } else if (pWebhook) {
      pWebhook.textContent = "127.0.0.1:19473 (default)";
    }

    parts.push("-telemetry-addr 127.0.0.1:19470");
    if (elToken.checked) {
      parts.push("-telemetry-token-file ./telemetry.token");
    }

    outServe.textContent = parts.join(" \\\n  ");

    outOps.textContent = [
      "# Live loopback cockpit (127.0.0.1:19470)",
      "kintaro radar --web --web-addr 127.0.0.1:19470",
      "",
      "# Emergency L2 Kill-Switch & L0 Resume",
      'KINTARO_ADMIN_TOKEN="<16+char-secret>" kintaro kill -reason "budget-anomaly"',
      'KINTARO_ADMIN_TOKEN="<16+char-secret>" kintaro resume',
      "",
      "# Offline CI verification & Merkle forensic BlackBox",
      `kintaro verify -mode full-audit ${dataDir}/ledger.jsonl`,
      `kintaro incident-pack -incident-id INC-001 -rule "TX_CAP_EXCEEDED" -out-html report.html -out-json report.json ${dataDir}/ledger.jsonl`
    ].join("\n");
  };

  document.querySelectorAll("[data-preset]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const p = btn.dataset.preset;
      document.querySelectorAll("[data-preset]").forEach((b) => {
        b.classList.toggle("btn-amber", b === btn);
        b.classList.toggle("btn-dark-ghost", b !== btn);
      });
      if (p === "shadow") {
        elMode.value = "SHADOW_AUDIT";
        elBudget.value = "100000";
        elTransport.value = "http";
        elMcpAddr.value = "127.0.0.1:19472";
        elWebhooks.checked = true;
        elToken.checked = true;
      } else if (p === "enforce") {
        elMode.value = "ENFORCE";
        elBudget.value = "100000";
        elTransport.value = "http";
        elMcpAddr.value = "127.0.0.1:19472";
        elWebhooks.checked = true;
        elToken.checked = true;
      } else if (p === "stdio") {
        elMode.value = "ENFORCE";
        elBudget.value = "50000";
        elTransport.value = "stdio";
        elWebhooks.checked = false;
        elToken.checked = false;
      }
      update();
    });
  });

  form.addEventListener("input", update);
  form.addEventListener("change", update);
  update();
})();
