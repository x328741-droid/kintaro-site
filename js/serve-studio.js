(() => {
  const form = document.getElementById("studio-form");
  if (!form) return;

  const elMode = document.getElementById("st-mode");
  const elBudget = document.getElementById("st-budget");
  const elBudgetHuman = document.getElementById("st-budget-human");
  const elTransport = document.getElementById("st-transport");
  const elMcpAddr = document.getElementById("st-mcp-addr");
  const elStripeUrl = document.getElementById("st-stripe-url");
  const elDataDir = document.getElementById("st-datadir");
  const elWebhooks = document.getElementById("st-webhooks");
  const elToken = document.getElementById("st-token");

  const outServe = document.getElementById("studio-serve-cmd");
  const outOps = document.getElementById("studio-ops-cmd");
  const p8080 = document.getElementById("p-8080");
  const p8081 = document.getElementById("p-8081");

  const update = () => {
    const mode = elMode.value;
    const budget = Math.max(100, parseInt(elBudget.value || "100000", 10));
    const transport = elTransport.value;
    const mcpAddr = elMcpAddr.value.trim() || "127.0.0.1:8080";
    const stripeUrl = elStripeUrl.value.trim() || "https://api.stripe.com";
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
      if (p8080) p8080.textContent = mcpAddr;
    } else if (p8080) {
      p8080.textContent = "stdio (local pipe)";
    }

    parts.push(`-data-dir ${dataDir}`);
    parts.push(`-stripe-base-url ${stripeUrl}`);
    parts.push("-stripe-key-file ./stripe.key");

    if (elWebhooks.checked) {
      parts.push("-webhook-addr 127.0.0.1:8081");
      parts.push("-stripe-webhook-file ./stripe_whsec.key");
      if (p8081) p8081.textContent = "127.0.0.1:8081 (active)";
    } else if (p8081) {
      p8081.textContent = "127.0.0.1:8081 (default)";
    }

    parts.push("-telemetry-addr 127.0.0.1:9090");
    if (elToken.checked) {
      parts.push("-telemetry-token-file ./telemetry.token");
    }

    outServe.textContent = parts.join(" \\\n  ");

    outOps.textContent = [
      "# Live loopback cockpit (127.0.0.1:9091)",
      "kintaro radar --web --web-addr 127.0.0.1:9091",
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
        elMcpAddr.value = "127.0.0.1:8080";
        elWebhooks.checked = true;
        elToken.checked = true;
      } else if (p === "enforce") {
        elMode.value = "ENFORCE";
        elBudget.value = "100000";
        elTransport.value = "http";
        elMcpAddr.value = "127.0.0.1:8080";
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
