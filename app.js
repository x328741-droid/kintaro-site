(() => {
  const TRANSLATIONS = {
    en: {
      skip: "Skip to content",
      nav_architecture: "Architecture",
      nav_demo: "Demo",
      nav_workflow: "Workflow",
      nav_benchmarks: "Benchmarks",
      nav_security: "Threat Model",
      nav_download: "Download",
      nav_contact: "Contact",
      hero_subtitle: "Local MCP Proxy & Stripe Spend Circuit-Breaker for AI Agents.",
      hero_intro: "Place KINTARO locally in front of agent payment calls (POST /mcp on 127.0.0.1:8080 or stdio) and Stripe API/webhooks (-stripe-base-url, 127.0.0.1:8081). Enforce per-agent integer budgets (0 float64) with surgical RAM cuts (~117–306 µs, HTTP 409/503), durable fsync + Ed25519 JSONL audit (~11.8 ms), and dry-run SHADOW_AUDIT before ENFORCE.",
      tab_inspect: "Inspect & Demo (Recommended)",
      tab_quick: "Quick Install",
      copy: "Copy",
      copied: "Copied!",
      btn_download: "Download v1.1.0",
      btn_workflow: "4-Step Runbook",
      acc_features: "Engineering Guarantees",
      feat1_title: "MCP Proxy & Stripe Guard",
      feat1_desc: "POST /mcp (127.0.0.1:8080) or stdio, Stripe webhooks (127.0.0.1:8081), per-agent -budget-minor & TX-CAP limits, SHADOW_AUDIT vs ENFORCE, surgical agent freeze (HTTP 409/503, Kill-Switch L0→L1→L2).",
      feat2_title: "Deterministic Integer Core",
      feat2_desc: "Pure Go (CGO_ENABLED=0), static binary < 9 MB, zero float64 (int64 minor-unit arithmetic), Linux PR_SET_DUMPABLE=0 memory hardening, strict 0600 permissions on keys and ledgers.",
      feat3_title: "Zero Kintaro Cloud & Loopback Control",
      feat3_desc: "No KINTARO cloud, no telemetry. Telemetry (9090) & Radar/Kill/Resume (9091) locked to loopback (non-loopback rejected with exit 2). Only your configured Stripe URL (-stripe-base-url) leaves the host.",
      feat4_title: "Ed25519 & Merkle Forensic Audit",
      feat4_desc: "Fixed 171-byte canonical StateSeal (GV1=c7580341c9899531) chained in Ed25519-signed JSONL (X-Kintaro-Proof), Merkle proofs (-target-seq), verify exit codes 0/1/2, standalone HTML/JSON incident-pack.",
      arch_heading: "Real Data Flow & Loopback Port Matrix",
      arch_lead: "Every listener binds to loopback by default; non-loopback control binds are rejected with exit code 2.",
      flow_stdio: "or local <code>-transport stdio</code>",
      flow_engine_title: "Integer Spend & Replay Guard",
      flow_bearer: "Bearer token &gt;= 16 chars (<code>KINTARO_ADMIN_TOKEN</code>)",
      flow_allow_tag: "ALLOWED · ~11.8 ms P50",
      flow_allow_title: "Stripe API + Durable Ledger",
      flow_allow_sub: "Append-only JSONL <code>0600</code> · <code>fsync</code> + StateSeal 171B + Ed25519",
      flow_block_tag: "BLOCKED IN RAM · ~117 µs P50",
      flow_block_title: "Surgical Per-Agent Cut",
      flow_block_sub: "Rogue agent frozen; healthy agents remain <code>[ACTIVE]</code>",
      port_th_bind: "Default Bind / Target",
      port_th_flag: "CLI Flag",
      port_th_role: "Endpoint & Role",
      port_th_policy: "Exposure / Auth",
      port_mcp: "<code>POST /mcp</code> (HTTP) or <code>stdio</code> — AI agent MCP proxy",
      pol_loopback: "Loopback default",
      port_webhook: "<code>POST /api/v1/webhooks/stripe</code> — Stripe webhook ingress",
      pol_webhook: "Loopback · <code>-stripe-webhook-file</code> (0600)",
      port_telemetry: "<code>GET /api/v1/telemetry</code> — Local JSON metrics feed",
      pol_telemetry: "Loopback only · <code>-telemetry-token-file</code> (&gt;=16 chars)",
      port_radar: "<code>radar --web</code>, <code>status</code>, <code>kill</code> (L2), <code>resume</code> (L0)",
      pol_radar: "Strict loopback (exit <code>2</code> otherwise) · <code>KINTARO_ADMIN_TOKEN</code>",
      port_stripe: "Outbound HTTPS payment API forwarded for allowed calls",
      pol_stripe: "Only user-configured egress · <code>-stripe-key-file</code> (0600)",
      demo_heading: "Surgical Isolation Under Replay & Budget Attacks",
      demo_lead: "Observed output from <code>kintaro demo -plain</code> on v1.1.0-pure-go (<code>go1.22.2 linux/amd64</code>).",
      demo_bar: "kintaro demo — local replay & kill-switch recording",
      empirical_note: "Allowed transactions include durable <code>fsync</code> + Ed25519 (~10 ms); breaker cuts execute in RAM (~220–300 µs) while keeping healthy agents online.",
      acc_workflow: "4-Step Workflow & CLI Flags",
      workflow_heading: "End-to-End 4-Step Workflow & Real CLI Flags",
      workflow_lead: "Every flag below is verified directly against <code>kintaro &lt;cmd&gt; --help</code> (v1.1.0-pure-go).",
      step1_title: "Run Offline Simulation & Save Signed Ledger",
      step1_desc: "Simulate 7 agents with a 500.00 EUR budget cap (50000 centimes) and emit a real 0600 Ed25519 JSONL ledger.",
      step2_title: "Start MCP Proxy in Dry-Run (SHADOW_AUDIT → ENFORCE)",
      step2_desc: "Bind POST /mcp on 127.0.0.1:8080 (or add -transport stdio) with a 1,000.00 EUR cap; switch -mode ENFORCE once validated.",
      step3_title: "Supervise Cockpit & Trigger Local Kill-Switch",
      step3_desc: "Open the embedded loopback Radar UI (9091), trip Kill-Switch L2 with a Bearer token (>=16 chars), then re-arm to L0.",
      step4_title: "Audit Ledger Offline (CI) & Export BlackBox",
      step4_desc: "Verify every Ed25519 X-Kintaro-Proof offline (exit 0/1/2) and build a standalone HTML + JSON forensic incident pack.",
      cli_exit_title: "Deterministic CI Exit Codes (<code>verify</code> &amp; loopback):",
      exit_0: "Valid chain & Ed25519 proofs",
      exit_1: "1-byte tamper / signature failure",
      exit_2: "Non-loopback bind / CLI / I/O error",
      cli_ops_title: "Additional Ops Commands:",
      bench_heading: "Empirical Benchmarks: RAM Cuts vs Durable fsync + Ed25519",
      bench_lead: "No cherry-picked \"&lt; 1 ms\" blanket claim: breaker rejections run in RAM (µs), while allowed transactions pay real disk <code>fsync</code> + Ed25519 signing cost (ms).",
      bench_th_op: "Operation (<code>kintaro bench -plain</code>)",
      bench_th_rate: "Throughput",
      bench_th_notes: "Path & Workload",
      bench_ram_note: "In-RAM int64 budget / TX-CAP / Kill-Switch rejection",
      bench_fsync_note: "Durable append-only JSONL commit + Ed25519 StateSeal",
      bench_verify_note: "Offline hash-chain + Ed25519 signature verification",
      bench_repro: "Measured on <code>go1.22.2 linux/amd64</code> (0 external network calls, temp dir cleaned automatically). Reproduce on your own disk/CPU:",
      acc_security: "Threat Model & Network Boundaries",
      sec_heading: "Threat Model, Hardening & Closed-Source Transparency",
      tm_in_title: "Mitigated by KINTARO v1.1.0",
      tm_in_1: "<strong>Runaway spend loops &amp; TX spikes:</strong> Per-agent <code>-budget-minor</code> (<code>0 float64</code>) &amp; <code>TX-CAP</code> return <code>HTTP 503</code> in RAM while healthy agents stay active.",
      tm_in_2: "<strong>Replay storms:</strong> Duplicate bursts rejected locally with <code>HTTP 409</code>.",
      tm_in_3: "<strong>Post-incident log tampering:</strong> Append-only <code>0600</code> JSONL with 171B <code>StateSeal</code>, Ed25519 <code>X-Kintaro-Proof</code>, and Merkle proofs (<code>-target-seq</code>); 1-byte edit triggers <code>verify</code> exit <code>1</code>.",
      tm_in_4: "<strong>Accidental exposure &amp; local memory dump:</strong> Non-loopback control binds rejected (exit <code>2</code>), <code>kill</code>/<code>resume</code> require Bearer token (&gt;=16 chars), Linux <code>PR_SET_DUMPABLE=0</code> enabled by default.",
      tm_out_title: "Explicit Scope, Egress & Binary Trust Model",
      tm_out_1: "<strong>Outbound network transparency:</strong> Zero KINTARO cloud, telemetry, or auto-updates. When running <code>serve</code>, <strong>only your configured Stripe API endpoint (<code>-stripe-base-url</code>, default <code>https://api.stripe.com</code>)</strong> receives outbound HTTPS calls.",
      tm_out_2: "<strong>Closed-source binary honesty:</strong> Go core source is proprietary. Verify binaries via <code>SHA256SUMS</code>, inspect <code>install.sh</code> before running, and validate locally with <code>kintaro doctor</code> and <code>kintaro demo -plain</code>.",
      tm_out_3: "<strong>Out of scope:</strong> Compromised host root/kernel, Stripe keys leaked outside KINTARO, or agents bypassing the local MCP proxy to call Stripe directly.",
      tm_out_4: "<strong>macOS signing status:</strong> <code>kintaro-darwin-arm64</code> is not Apple Developer signed or notarized (verified via SHA-256).",
      acc_download: "Download, SHA-256, License & Contact",
      download_heading: "Download v1.1.0, SHA-256 & Verification",
      release_link: "GitHub Release v1.1.0 ↗",
      th_platform: "Platform",
      th_file: "Direct Binary Artifact",
      th_size: "Exact Size",
      size_linux: "9,412,760 bytes<br>(8.98 MB)",
      size_macos: "9,276,690 bytes<br>(8.85 MB)",
      verify_heading: "Checksum Verification Commands",
      gk_title: "macOS Gatekeeper Note",
      gk_desc: "The macOS v1.1.0 binary is not signed by an Apple Developer. After verifying the SHA-256, remove quarantine:",
      lic_title: "Evaluation & Binary Distribution License (v1.1.0)",
      lic_terms: "<strong>Permitted:</strong> evaluation, internal testing, and non-commercial demonstrations of compiled v1.1.0 binaries. <strong>Restricted:</strong> no source code license, no reverse engineering or decompilation, no redistribution, resale, or competing commercial service.",
      contact_title: "Commercial Licensing & Security Contact",
      contact_desc: "Production licensing, enterprise evaluation, or private security vulnerability disclosures:",
      footer_legal: "Copyright © 2026 Kintaro ATLAS. All rights reserved.",
      footer_issues: "Issues"
    },
    fr: {
      skip: "Aller au contenu",
      nav_architecture: "Architecture",
      nav_demo: "Démo",
      nav_workflow: "Workflow",
      nav_benchmarks: "Benchmarks",
      nav_security: "Threat Model",
      nav_download: "Télécharger",
      nav_contact: "Contact",
      hero_subtitle: "Proxy MCP local & coupe-circuit financier Stripe pour agents IA.",
      hero_intro: "Placez KINTARO en local devant les appels de paiement de vos agents (POST /mcp sur 127.0.0.1:8080 ou stdio) et Stripe (-stripe-base-url, webhooks 127.0.0.1:8081). Budgets par agent en centimes entiers (0 float64), coupure chirurgicale en RAM (~117–306 µs, HTTP 409/503), écriture durable fsync + Ed25519 (~11,8 ms), déploiement progressif SHADOW_AUDIT avant ENFORCE.",
      tab_inspect: "Inspecter & Démo (Recommandé)",
      tab_quick: "Installation rapide",
      copy: "Copier",
      copied: "Copié !",
      btn_download: "Télécharger v1.1.0",
      btn_workflow: "Runbook 4 étapes",
      acc_features: "Garanties d'ingénierie",
      feat1_title: "Proxy MCP & Garde-fou Stripe",
      feat1_desc: "POST /mcp (127.0.0.1:8080) ou stdio, webhooks Stripe (127.0.0.1:8081), plafonds par agent (-budget-minor) et par transaction (TX-CAP), SHADOW_AUDIT vs ENFORCE, gel chirurgical (HTTP 409/503, Kill-Switch L0→L1→L2).",
      feat2_title: "Moteur Entier Déterministe",
      feat2_desc: "Pure Go (CGO_ENABLED=0), binaire statique < 9 Mo, zéro float64 (arithmétique int64 en unités mineures), durcissement Linux PR_SET_DUMPABLE=0, secrets et ledgers en 0600 strict.",
      feat3_title: "Zéro Cloud KINTARO & Contrôle Loopback",
      feat3_desc: "Aucun cloud KINTARO, aucune télémétrie. Télémétrie (9090) et Radar/Kill/Resume (9091) verrouillés sur loopback (hors-loopback refusé, exit 2). Seule l'URL Stripe configurée (-stripe-base-url) sort de la machine.",
      feat4_title: "Audit Forensique Ed25519 & Merkle",
      feat4_desc: "StateSeal canonique fixe de 171 octets (GV1=c7580341c9899531) chaîné en JSONL signé Ed25519 (X-Kintaro-Proof), preuves Merkle (-target-seq), codes retour CI verify 0/1/2, incident-pack HTML/JSON autonome.",
      arch_heading: "Flux de données réel & matrice des ports loopback",
      arch_lead: "Chaque écoute est liée au loopback par défaut ; tout bind contrôle hors-loopback est rejeté avec le code retour 2.",
      flow_stdio: "ou <code>-transport stdio</code> local",
      flow_engine_title: "Moteur de contrôle entier & anti-rejeu",
      flow_bearer: "Token Bearer &gt;= 16 car. (<code>KINTARO_ADMIN_TOKEN</code>)",
      flow_allow_tag: "AUTORISÉ · ~11,8 ms P50",
      flow_allow_title: "API Stripe + Ledger durable",
      flow_allow_sub: "JSONL append-only <code>0600</code> · <code>fsync</code> + StateSeal 171B + Ed25519",
      flow_block_tag: "BLOQUÉ EN RAM · ~117 µs P50",
      flow_block_title: "Coupure chirurgicale par agent",
      flow_block_sub: "Agent fautif gelé ; agents sains maintenus <code>[ACTIVE]</code>",
      port_th_bind: "Bind / Cible par défaut",
      port_th_flag: "Flag CLI",
      port_th_role: "Endpoint & rôle",
      port_th_policy: "Exposition / Auth",
      port_mcp: "<code>POST /mcp</code> (HTTP) ou <code>stdio</code> — proxy MCP agents IA",
      pol_loopback: "Loopback par défaut",
      port_webhook: "<code>POST /api/v1/webhooks/stripe</code> — réception webhooks Stripe",
      pol_webhook: "Loopback · <code>-stripe-webhook-file</code> (0600)",
      port_telemetry: "<code>GET /api/v1/telemetry</code> — flux JSON métriques local",
      pol_telemetry: "Loopback uniquement · <code>-telemetry-token-file</code> (&gt;=16 car.)",
      port_radar: "<code>radar --web</code>, <code>status</code>, <code>kill</code> (L2), <code>resume</code> (L0)",
      pol_radar: "Loopback strict (exit <code>2</code> sinon) · <code>KINTARO_ADMIN_TOKEN</code>",
      port_stripe: "API HTTPS Stripe appelée uniquement pour les requêtes autorisées",
      pol_stripe: "Seule sortie configurée · <code>-stripe-key-file</code> (0600)",
      demo_heading: "Isolation chirurgicale face aux boucles et tempêtes de rejeu",
      demo_lead: "Sortie réelle relevée via <code>kintaro demo -plain</code> sur v1.1.0-pure-go (<code>go1.22.2 linux/amd64</code>).",
      demo_bar: "kintaro demo — enregistrement local rejeu & coupe-circuit",
      empirical_note: "Les transactions autorisées incluent <code>fsync</code> + Ed25519 (~10 ms) ; les coupures coupe-circuit s'exécutent en RAM (~220–300 µs) sans interrompre les agents sains.",
      acc_workflow: "Workflow 4 étapes & flags CLI",
      workflow_heading: "Workflow complet en 4 étapes & vrais flags CLI",
      workflow_lead: "Chaque flag ci-dessous est vérifié directement depuis <code>kintaro &lt;cmd&gt; --help</code> (v1.1.0-pure-go).",
      step1_title: "Simuler hors ligne & générer un ledger signé",
      step1_desc: "Simule 7 agents avec un plafond de 500,00 € (50000 centimes) et écrit un vrai ledger JSONL 0600 signé Ed25519.",
      step2_title: "Démarrer le proxy MCP en dry-run (SHADOW_AUDIT → ENFORCE)",
      step2_desc: "Écoute POST /mcp sur 127.0.0.1:8080 (ou -transport stdio) avec plafond 1 000,00 € ; passer en -mode ENFORCE après validation.",
      step3_title: "Superviser le cockpit & activer le Kill-Switch local",
      step3_desc: "Ouvre Radar Web (9091), déclenche le Kill-Switch L2 avec token Bearer (>=16 car.), puis réarme vers L0 via resume.",
      step4_title: "Auditer hors ligne (CI) & exporter la boîte noire",
      step4_desc: "Vérifie chaque preuve Ed25519 X-Kintaro-Proof hors ligne (exit 0/1/2) et génère un incident-pack autonome HTML + JSON.",
      cli_exit_title: "Codes de retour CI déterministes (<code>verify</code> &amp; loopback) :",
      exit_0: "Chaîne et signatures Ed25519 valides",
      exit_1: "Altération 1 octet / échec signature",
      exit_2: "Bind hors-loopback / erreur CLI ou I/O",
      cli_ops_title: "Commandes Ops complémentaires :",
      bench_heading: "Benchmarks empiriques : coupure RAM vs fsync + Ed25519 durable",
      bench_lead: "Aucune promesse marketing « &lt; 1 ms » globale : les rejets tournent en RAM (µs), tandis que les transactions autorisées paient le coût disque réel <code>fsync</code> + Ed25519 (ms).",
      bench_th_op: "Opération (<code>kintaro bench -plain</code>)",
      bench_th_rate: "Débit",
      bench_th_notes: "Chemin & charge",
      bench_ram_note: "Rejet en RAM int64 (budget / TX-CAP / Kill-Switch)",
      bench_fsync_note: "Commit JSONL append-only durable + StateSeal Ed25519",
      bench_verify_note: "Vérification hors ligne chaîne de hachage + Ed25519",
      bench_repro: "Mesuré sur <code>go1.22.2 linux/amd64</code> (0 appel réseau externe, dossier temporaire nettoyé automatiquement). Reproduisez sur votre machine :",
      acc_security: "Threat Model & frontières réseau",
      sec_heading: "Threat Model, durcissement & transparence binaire fermé",
      tm_in_title: "Couvert par KINTARO v1.1.0",
      tm_in_1: "<strong>Boucles de dépenses &amp; pics TX :</strong> <code>-budget-minor</code> par agent (<code>0 float64</code>) et <code>TX-CAP</code> renvoient <code>HTTP 503</code> en RAM sans stopper les agents sains.",
      tm_in_2: "<strong>Tempêtes de rejeu :</strong> Rafales dupliquées bloquées localement en <code>HTTP 409</code>.",
      tm_in_3: "<strong>Falsification post-incident :</strong> JSONL append-only <code>0600</code>, <code>StateSeal</code> 171B, Ed25519 <code>X-Kintaro-Proof</code> et preuves Merkle (<code>-target-seq</code>) ; 1 octet modifié déclenche <code>verify</code> exit <code>1</code>.",
      tm_in_4: "<strong>Exposition accidentelle &amp; dump mémoire :</strong> Bind contrôle hors-loopback refusé (exit <code>2</code>), <code>kill</code>/<code>resume</code> protégés par Bearer (&gt;=16 car.), Linux <code>PR_SET_DUMPABLE=0</code> actif par défaut.",
      tm_out_title: "Périmètre explicite, sorties réseau & modèle de confiance",
      tm_out_1: "<strong>Transparence réseau :</strong> Zéro cloud KINTARO, zéro télémétrie, zéro mise à jour silencieuse. En mode <code>serve</code>, <strong>seul l'endpoint Stripe configuré (<code>-stripe-base-url</code>, défaut <code>https://api.stripe.com</code>)</strong> reçoit du trafic HTTPS sortant.",
      tm_out_2: "<strong>Honnêteté sur le binaire fermé :</strong> Le cœur Go est propriétaire. Vérifiez les binaires via <code>SHA256SUMS</code>, inspectez <code>install.sh</code> avant exécution et validez hors ligne via <code>kintaro doctor</code> et <code>kintaro demo -plain</code>.",
      tm_out_3: "<strong>Hors périmètre :</strong> Hôte root/noyau compromis, clés Stripe fuitées hors KINTARO, ou agents contournant le proxy MCP pour appeler Stripe directement.",
      tm_out_4: "<strong>Signature macOS :</strong> <code>kintaro-darwin-arm64</code> n'est pas signé ni notarisé Apple Developer (vérification par SHA-256).",
      acc_download: "Téléchargement, SHA-256, Licence & Contact",
      download_heading: "Téléchargement v1.1.0, SHA-256 & vérification",
      release_link: "Release GitHub v1.1.0 ↗",
      th_platform: "Plateforme",
      th_file: "Artefact binaire direct",
      th_size: "Taille exacte",
      size_linux: "9 412 760 octets<br>(8,98 Mo)",
      size_macos: "9 276 690 octets<br>(8,85 Mo)",
      verify_heading: "Commandes de vérification SHA-256",
      gk_title: "Note macOS Gatekeeper",
      gk_desc: "Le binaire macOS v1.1.0 n'est pas signé par Apple Developer. Après vérification SHA-256, retirez la quarantaine :",
      lic_title: "Licence d'évaluation & distribution binaire (v1.1.0)",
      lic_terms: "<strong>Autorisé :</strong> évaluation, tests internes et démonstrations non commerciales des binaires compilés v1.1.0. <strong>Interdit :</strong> aucun droit sur le code source, pas de rétro-ingénierie/décompilation, pas de redistribution, revente ni service commercial concurrent.",
      contact_title: "Contact licence commerciale & sécurité",
      contact_desc: "Licence de production, évaluation entreprise ou signalement privé de vulnérabilité :",
      footer_legal: "Copyright © 2026 Kintaro ATLAS. Tous droits réservés.",
      footer_issues: "Issues"
    },
    ja: {
      skip: "コンテンツへ移動",
      nav_architecture: "アーキテクチャ",
      nav_demo: "デモ",
      nav_workflow: "ワークフロー",
      nav_benchmarks: "ベンチマーク",
      nav_security: "脅威モデル",
      nav_download: "ダウンロード",
      nav_contact: "連絡先",
      hero_subtitle: "AIエージェント向けローカル MCP プロキシ＆ Stripe 支出サーキットブレーカー。",
      hero_intro: "AIエージェントの決済呼び出し（127.0.0.1:8080 の POST /mcp または stdio）と Stripe（-stripe-base-url、127.0.0.1:8081 の Webhook）の前段にローカル配置。エージェント単位の整数セント上限（0 float64）、RAM 内での個別即時遮断（約117–306 µs、HTTP 409/503）、耐障害 fsync＋Ed25519 JSONL 監査（約11.8 ms）、ENFORCE 前の SHADOW_AUDIT 検証に対応。",
      tab_inspect: "検証してから実行（推奨）",
      tab_quick: "クイックインストール",
      copy: "コピー",
      copied: "コピー完了",
      btn_download: "v1.1.0 をダウンロード",
      btn_workflow: "4ステップ手順",
      acc_features: "エンジニアリング仕様",
      feat1_title: "MCP プロキシ＆ Stripe ガード",
      feat1_desc: "POST /mcp（127.0.0.1:8080）または stdio、Stripe Webhook（127.0.0.1:8081）、エージェント別 -budget-minor と TX-CAP 上限、SHADOW_AUDIT／ENFORCE、個別遮断（HTTP 409/503、Kill-Switch L0→L1→L2）。",
      feat2_title: "決定論的整数コア",
      feat2_desc: "Pure Go（CGO_ENABLED=0）、9 MB未満の単一静的バイナリ、float64 完全排除（int64 最小通貨単位）、Linux PR_SET_DUMPABLE=0 メモリ保護、鍵と台帳の 0600 厳格権限。",
      feat3_title: "KINTARO クラウド不要・ループバック制御",
      feat3_desc: "KINTARO クラウド通信・テレメトリはゼロ。Telemetry（9090）と Radar/Kill/Resume（9091）はループバック固定（非ループバックは exit 2 で拒否）。外部送信は明示設定した Stripe URL（-stripe-base-url）のみ。",
      feat4_title: "Ed25519＆Merkle フォレンジック監査",
      feat4_desc: "171 バイト固定の正規化 StateSeal（GV1=c7580341c9899531）を Ed25519 署名付き追記 JSONL（X-Kintaro-Proof）に連鎖。Merkle 証明（-target-seq）、verify 終了コード 0/1/2、単独 HTML/JSON incident-pack。",
      arch_heading: "実データフローとループバックポート一覧",
      arch_lead: "全リスナーは既定でループバックにバインドされ、制御面の非ループバック指定は終了コード 2 で拒否されます。",
      flow_stdio: "またはローカル <code>-transport stdio</code>",
      flow_engine_title: "整数予算＆リプレイ防御エンジン",
      flow_bearer: "Bearer トークン 16文字以上（<code>KINTARO_ADMIN_TOKEN</code>）",
      flow_allow_tag: "許可 · 約11.8 ms P50",
      flow_allow_title: "Stripe API ＋ 永続台帳",
      flow_allow_sub: "追記専用 JSONL <code>0600</code> · <code>fsync</code> ＋ StateSeal 171B ＋ Ed25519",
      flow_block_tag: "RAM 遮断 · 約117 µs P50",
      flow_block_title: "エージェント単位の外科的遮断",
      flow_block_sub: "異常エージェントのみ凍結、正常エージェントは <code>[ACTIVE]</code> 維持",
      port_th_bind: "既定バインド／宛先",
      port_th_flag: "CLI フラグ",
      port_th_role: "エンドポイントと役割",
      port_th_policy: "公開範囲／認証",
      port_mcp: "<code>POST /mcp</code>（HTTP）または <code>stdio</code> — AIエージェント MCP プロキシ",
      pol_loopback: "既定ループバック",
      port_webhook: "<code>POST /api/v1/webhooks/stripe</code> — Stripe Webhook 受信",
      pol_webhook: "ループバック · <code>-stripe-webhook-file</code> (0600)",
      port_telemetry: "<code>GET /api/v1/telemetry</code> — ローカル JSON メトリクス",
      pol_telemetry: "ループバック限定 · <code>-telemetry-token-file</code> (16文字以上)",
      port_radar: "<code>radar --web</code> / <code>status</code> / <code>kill</code> (L2) / <code>resume</code> (L0)",
      pol_radar: "厳格ループバック（違反時 exit <code>2</code>）· <code>KINTARO_ADMIN_TOKEN</code>",
      port_stripe: "許可された決済のみ転送する Stripe HTTPS API",
      pol_stripe: "明示設定した唯一の外部通信 · <code>-stripe-key-file</code> (0600)",
      demo_heading: "リプレイ攻撃・予算超過下での外科的隔離",
      demo_lead: "v1.1.0-pure-go（<code>go1.22.2 linux/amd64</code>）における <code>kintaro demo -plain</code> の実測出力。",
      demo_bar: "kintaro demo — ローカル・リプレイ＆キルスイッチ録画",
      empirical_note: "許可トランザクションは永続 <code>fsync</code>＋Ed25519（約10 ms）を実行。遮断判定は RAM 内で約220–300 µs で完了し、正常エージェントは稼働を継続します。",
      acc_workflow: "4ステップ手順と CLI フラグ",
      workflow_heading: "エンドツーエンド 4ステップ手順と実フラグ",
      workflow_lead: "以下の全フラグは <code>kintaro &lt;cmd&gt; --help</code>（v1.1.0-pure-go）で直接検証済みです。",
      step1_title: "オフライン模擬実行と署名台帳の生成",
      step1_desc: "上限 500.00 EUR（50000 セント）で7エージェントを模擬実行し、0600 の Ed25519 署名 JSONL 台帳を出力。",
      step2_title: "SHADOW_AUDIT で MCP プロキシを起動（検証後 ENFORCE へ）",
      step2_desc: "127.0.0.1:8080 で POST /mcp を待受（stdio の場合は -transport stdio）。上限 1,000.00 EUR で確認後に -mode ENFORCE へ切替。",
      step3_title: "コックピット監視と緊急キルスイッチ発動",
      step3_desc: "ループバック Radar Web（9091）を起動し、16文字以上の Bearer トークンで L2 遮断・resume で L0 復帰。",
      step4_title: "オフライン監査（CI）とフォレンジック出力",
      step4_desc: "全エントリの Ed25519 X-Kintaro-Proof を検証（exit 0/1/2）し、単独 HTML＋JSON の incident-pack を生成。",
      cli_exit_title: "決定論的 CI 終了コード（<code>verify</code>・ループバック検証）：",
      exit_0: "ハッシュ連鎖・Ed25519 署名ともに正常",
      exit_1: "1バイト改ざん／署名検証失敗",
      exit_2: "非ループバック指定／CLI・I/O エラー",
      cli_ops_title: "その他の運用コマンド：",
      bench_heading: "実測ベンチマーク：RAM 遮断 vs 永続 fsync＋Ed25519",
      bench_lead: "一律「1 ms 未満」とは誇張しません。遮断は RAM（µs）、許可取引は実際のディスク <code>fsync</code>＋Ed25519 署名（ms）を計測しています。",
      bench_th_op: "計測対象（<code>kintaro bench -plain</code>）",
      bench_th_rate: "スループット",
      bench_th_notes: "実行経路と負荷内容",
      bench_ram_note: "RAM 内 int64 予算・TX-CAP・Kill-Switch 拒否",
      bench_fsync_note: "追記 JSONL 永続コミット＋Ed25519 StateSeal 署名",
      bench_verify_note: "オフライン・ハッシュ連鎖＋Ed25519 一括検証",
      bench_repro: "計測環境：<code>go1.22.2 linux/amd64</code>（外部通信ゼロ、一時ディレクトリ自動削除）。ご自身の環境で再現可能：",
      acc_security: "脅威モデルとネットワーク境界",
      sec_heading: "脅威モデル・ハードニング・クローズドソースの透明性",
      tm_in_title: "KINTARO v1.1.0 が防御する対象",
      tm_in_1: "<strong>暴走ループ・高額スパイク：</strong>エージェント別 <code>-budget-minor</code>（<code>0 float64</code>）と <code>TX-CAP</code> が RAM 内で <code>HTTP 503</code> を返し、正常エージェントは維持。",
      tm_in_2: "<strong>リプレイ攻撃の嵐：</strong>重複バーストをローカルで <code>HTTP 409</code> 拒否。",
      tm_in_3: "<strong>事後ログ改ざん：</strong>追記専用 <code>0600</code> JSONL、171B <code>StateSeal</code>、Ed25519 <code>X-Kintaro-Proof</code>、Merkle 証明（<code>-target-seq</code>）。1バイト改変で <code>verify</code> が exit <code>1</code>。",
      tm_in_4: "<strong>誤公開・メモリダンプ：</strong>非ループバック制御バインド拒否（exit <code>2</code>）、<code>kill</code>/<code>resume</code> の Bearer 認証（16文字以上）、Linux <code>PR_SET_DUMPABLE=0</code> 標準有効。",
      tm_out_title: "適用外範囲・外部通信・バイナリ信頼モデル",
      tm_out_1: "<strong>外部通信の透明性：</strong>KINTARO クラウド通信・テレメトリ・自動更新はゼロ。<code>serve</code> 実行時に外部へ出るのは<strong>明示設定した Stripe API（<code>-stripe-base-url</code>、既定 <code>https://api.stripe.com</code>）のみ</strong>。",
      tm_out_2: "<strong>クローズドソースに関する明示：</strong>Go コアのソースは非公開です。必ず <code>SHA256SUMS</code> で検証し、<code>install.sh</code> を事前確認の上、<code>kintaro doctor</code> と <code>kintaro demo -plain</code> でローカル検証してください。",
      tm_out_3: "<strong>適用外：</strong>ホスト root／カーネル侵害、KINTARO 外での Stripe 鍵漏洩、ローカル MCP プロキシを迂回した直接通信。",
      tm_out_4: "<strong>macOS 署名状況：</strong><code>kintaro-darwin-arm64</code> は Apple Developer 署名・公証されていません（SHA-256 検証必須）。",
      acc_download: "ダウンロード・SHA-256・ライセンス・連絡先",
      download_heading: "v1.1.0 ダウンロード・SHA-256・検証",
      release_link: "GitHub リリース v1.1.0 ↗",
      th_platform: "プラットフォーム",
      th_file: "バイナリ直接リンク",
      th_size: "正確なサイズ",
      size_linux: "9,412,760 バイト<br>(8.98 MB)",
      size_macos: "9,276,690 バイト<br>(8.85 MB)",
      verify_heading: "チェックサム検証コマンド",
      gk_title: "macOS Gatekeeper に関する注意",
      gk_desc: "macOS v1.1.0 バイナリは Apple Developer 未署名です。SHA-256 検証後、検疫属性を解除してください：",
      lic_title: "評価およびバイナリ配布ライセンス（v1.1.0）",
      lic_terms: "<strong>許可：</strong>コンパイル済み v1.1.0 バイナリの評価・社内テスト・非商用デモ。<strong>禁止：</strong>ソースコードの権利付与なし、リバースエンジニアリング／逆コンパイル、再配布・転売・競合商用サービスの提供。",
      contact_title: "商用ライセンス・セキュリティ連絡先",
      contact_desc: "商用ライセンス、エンタープライズ評価、非公開の脆弱性報告：",
      footer_legal: "Copyright © 2026 Kintaro ATLAS. All rights reserved.",
      footer_issues: "Issues"
    },
    zh: {
      skip: "跳至正文",
      nav_architecture: "架构",
      nav_demo: "演示",
      nav_workflow: "工作流",
      nav_benchmarks: "基准测试",
      nav_security: "威胁模型",
      nav_download: "下载",
      nav_contact: "联系",
      hero_subtitle: "面向 AI 智能体的本地 MCP 代理与 Stripe 消费熔断器。",
      hero_intro: "将 KINTARO 部署在本地智能体支付调用（127.0.0.1:8080 的 POST /mcp 或 stdio）与 Stripe（-stripe-base-url、127.0.0.1:8081 Webhook）之前。按智能体实施整数分预算（0 float64）、内存级精准熔断（约 117–306 µs，HTTP 409/503）、持久化 fsync + Ed25519 JSONL 审计（约 11.8 ms），支持先 SHADOW_AUDIT 演练再切 ENFORCE。",
      tab_inspect: "先审查脚本并演示（推荐）",
      tab_quick: "快速安装",
      copy: "复制",
      copied: "已复制",
      btn_download: "下载 v1.1.0",
      btn_workflow: "4 步实操手册",
      acc_features: "核心工程保障",
      feat1_title: "MCP 代理与 Stripe 护栏",
      feat1_desc: "支持 POST /mcp（127.0.0.1:8080）与 stdio、Stripe Webhook（127.0.0.1:8081）、按智能体 -budget-minor 与 TX-CAP 上限、SHADOW_AUDIT / ENFORCE 模式及精准隔离（HTTP 409/503，熔断级别 L0→L1→L2）。",
      feat2_title: "确定性整数核心",
      feat2_desc: "纯 Go（CGO_ENABLED=0）、小于 9 MB 单一静态二进制、零 float64（int64 最小货币单位运算）、Linux PR_SET_DUMPABLE=0 内存防转储加固、密钥与账本严格 0600 权限。",
      feat3_title: "零 KINTARO 云与回环控制面",
      feat3_desc: "无 KINTARO 云端服务、无遥测。遥测（9090）与 Radar/Kill/Resume（9091）严格锁定回环地址（非回环绑定退出码 2）。唯一外发流量为您显式配置的 Stripe API（-stripe-base-url）。",
      feat4_title: "Ed25519 与 Merkle 取证审计",
      feat4_desc: "固定 171 字节规范化 StateSeal（GV1=c7580341c9899531）链式写入 Ed25519 签名只追加 JSONL（X-Kintaro-Proof），支持 Merkle 证明（-target-seq）、verify CI 退出码 0/1/2 及独立 HTML/JSON incident-pack。",
      arch_heading: "真实数据流与本地回环端口矩阵",
      arch_lead: "所有监听端口默认绑定回环地址；控制面非回环绑定将以退出码 2 拒绝启动。",
      flow_stdio: "或本地 <code>-transport stdio</code>",
      flow_engine_title: "整数预算与防重放引擎",
      flow_bearer: "Bearer 令牌 &gt;= 16 字符（<code>KINTARO_ADMIN_TOKEN</code>）",
      flow_allow_tag: "放行 · 约 11.8 ms P50",
      flow_allow_title: "Stripe API + 持久化账本",
      flow_allow_sub: "只追加 JSONL <code>0600</code> · <code>fsync</code> + StateSeal 171B + Ed25519",
      flow_block_tag: "内存拦截 · 约 117 µs P50",
      flow_block_title: "按智能体精准阻断",
      flow_block_sub: "异常智能体立即冻结，健康智能体保持 <code>[ACTIVE]</code>",
      port_th_bind: "默认绑定 / 目标",
      port_th_flag: "CLI 参数",
      port_th_role: "端点与职责",
      port_th_policy: "暴露策略 / 鉴权",
      port_mcp: "<code>POST /mcp</code>（HTTP）或 <code>stdio</code> — AI 智能体 MCP 代理",
      pol_loopback: "默认回环地址",
      port_webhook: "<code>POST /api/v1/webhooks/stripe</code> — Stripe Webhook 接入",
      pol_webhook: "回环 · <code>-stripe-webhook-file</code> (0600)",
      port_telemetry: "<code>GET /api/v1/telemetry</code> — 本地 JSON 指标流",
      pol_telemetry: "仅限回环 · <code>-telemetry-token-file</code> (&gt;=16 字符)",
      port_radar: "<code>radar --web</code>、<code>status</code>、<code>kill</code> (L2)、<code>resume</code> (L0)",
      pol_radar: "严格回环（否则退出码 <code>2</code>）· <code>KINTARO_ADMIN_TOKEN</code>",
      port_stripe: "仅在交易放行时转发的 Stripe HTTPS API",
      pol_stripe: "唯一显式外发出口 · <code>-stripe-key-file</code> (0600)",
      demo_heading: "重放风暴与超预算攻击下的精准隔离",
      demo_lead: "在 v1.1.0-pure-go（<code>go1.22.2 linux/amd64</code>）上执行 <code>kintaro demo -plain</code> 的实测输出。",
      demo_bar: "kintaro demo — 本地重放与熔断实录",
      empirical_note: "放行交易包含磁盘 <code>fsync</code> + Ed25519 签名（约 10 ms）；熔断拦截在内存中完成（约 220–300 µs），同时保持正常智能体在线。",
      acc_workflow: "4 步工作流与 CLI 参数",
      workflow_heading: "端到端 4 步工作流与真实 CLI 参数",
      workflow_lead: "以下每个参数均直接核对于 <code>kintaro &lt;cmd&gt; --help</code>（v1.1.0-pure-go）。",
      step1_title: "运行离线模拟并生成签名账本",
      step1_desc: "按 500.00 EUR（50000 分）预算模拟 7 个智能体，并输出真实 0600 权限的 Ed25519 JSONL 账本。",
      step2_title: "以 SHADOW_AUDIT 演练启动 MCP 代理（验证后切 ENFORCE）",
      step2_desc: "在 127.0.0.1:8080 监听 POST /mcp（或加 -transport stdio），设定 1,000.00 EUR 上限；验证无误后改为 -mode ENFORCE。",
      step3_title: "打开监控面板并触发本地熔断开关",
      step3_desc: "启动内置回环 Radar Web（9091），使用 >=16 字符 Bearer 令牌触发 L2 紧急熔断，再通过 resume 恢复至 L0。",
      step4_title: "CI 离线审计与导出取证黑盒包",
      step4_desc: "离线校验全部 Ed25519 X-Kintaro-Proof（退出码 0/1/2），并生成独立 HTML + JSON 取证报告。",
      cli_exit_title: "确定性 CI 退出码（<code>verify</code> 与回环校验）：",
      exit_0: "哈希链与 Ed25519 签名全部有效",
      exit_1: "检测到 1 字节篡改 / 签名校验失败",
      exit_2: "非回环绑定 / CLI 或 I/O 错误",
      cli_ops_title: "其他运维命令：",
      bench_heading: "实测基准：内存熔断 vs 持久化 fsync + Ed25519",
      bench_lead: "拒绝笼统的“&lt; 1 ms”宣传：熔断拒绝在内存完成（µs），放行交易则承担真实磁盘 <code>fsync</code> + Ed25519 签名耗时（ms）。",
      bench_th_op: "测试项（<code>kintaro bench -plain</code>）",
      bench_th_rate: "吞吐量",
      bench_th_notes: "执行路径与负载说明",
      bench_ram_note: "纯内存 int64 预算 / TX-CAP / 熔断拦截",
      bench_fsync_note: "持久化只追加 JSONL 落盘 + Ed25519 StateSeal",
      bench_verify_note: "离线哈希链与 Ed25519 批量校验",
      bench_repro: "实测环境：<code>go1.22.2 linux/amd64</code>（0 外部网络调用，临时目录自动清理）。可在本地磁盘与 CPU 复现：",
      acc_security: "威胁模型与网络边界",
      sec_heading: "威胁模型、系统加固与闭源透明度",
      tm_in_title: "KINTARO v1.1.0 明确防御的威胁",
      tm_in_1: "<strong>失控消费循环与单笔尖峰：</strong>按智能体 <code>-budget-minor</code>（<code>0 float64</code>）与 <code>TX-CAP</code> 在内存中返回 <code>HTTP 503</code>，健康智能体不受影响。",
      tm_in_2: "<strong>重放风暴：</strong>重复突发行请求在本地以 <code>HTTP 409</code> 拒绝。",
      tm_in_3: "<strong>事后日志篡改：</strong><code>0600</code> 只追加 JSONL、171B <code>StateSeal</code>、Ed25519 <code>X-Kintaro-Proof</code> 与 Merkle 证明（<code>-target-seq</code>）；任意 1 字节改动触发 <code>verify</code> 退出码 <code>1</code>。",
      tm_in_4: "<strong>误暴露与本地内存转储：</strong>拒绝非回环控制面绑定（退出码 <code>2</code>），<code>kill</code>/<code>resume</code> 强制 Bearer 令牌（&gt;=16 字符），默认启用 Linux <code>PR_SET_DUMPABLE=0</code>。",
      tm_out_title: "明确边界、外发流量与闭源信任模型",
      tm_out_1: "<strong>外发网络透明度：</strong>零 KINTARO 云端、遥测或静默更新。运行 <code>serve</code> 时，<strong>仅您配置的 Stripe API（<code>-stripe-base-url</code>，默认 <code>https://api.stripe.com</code>）</strong>会产生外发 HTTPS 请求。",
      tm_out_2: "<strong>闭源二进制说明：</strong>Go 核心源码为专有代码。请始终通过 <code>SHA256SUMS</code> 校验二进制、执行前审查 <code>install.sh</code>，并用 <code>kintaro doctor</code> 和 <code>kintaro demo -plain</code> 本地验证。",
      tm_out_3: "<strong>不在防御范围内：</strong>宿主机 root/内核沦陷、KINTARO 外部泄露的 Stripe 密钥，或绕过本地 MCP 代理直连 Stripe 的智能体。",
      tm_out_4: "<strong>macOS 签名状态：</strong><code>kintaro-darwin-arm64</code> 未经 Apple Developer 签名与公证（请通过 SHA-256 校验）。",
      acc_download: "下载、SHA-256、许可与联系",
      download_heading: "v1.1.0 下载、SHA-256 与校验",
      release_link: "GitHub Release v1.1.0 ↗",
      th_platform: "平台",
      th_file: "二进制直链",
      th_size: "精确大小",
      size_linux: "9,412,760 字节<br>(8.98 MB)",
      size_macos: "9,276,690 字节<br>(8.85 MB)",
      verify_heading: "校验和验证命令",
      gk_title: "macOS Gatekeeper 说明",
      gk_desc: "macOS v1.1.0 二进制未经 Apple Developer 签名。完成 SHA-256 校验后请移除隔离属性：",
      lic_title: "评估与二进制分发许可（v1.1.0）",
      lic_terms: "<strong>允许：</strong>对已编译的 v1.1.0 二进制进行评估、内部测试与非商业演示。<strong>禁止：</strong>不授予源码权利，禁止逆向工程或反编译，禁止再分发、转售或提供竞争性商业服务。",
      contact_title: "商业许可与安全联系",
      contact_desc: "生产环境授权、企业评估或私密安全漏洞披露：",
      footer_legal: "Copyright © 2026 Kintaro ATLAS. 保留所有权利。",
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
      if (/<(?:br|code|strong)\b/.test(dict[key])) {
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

  // Hero install method tabs (Inspect & Demo vs Quick Install)
  const installTabs = [...document.querySelectorAll("[data-install-tab]")];
  installTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      const mode = tab.dataset.installTab;
      installTabs.forEach((item) => {
        const active = item === tab;
        item.classList.toggle("active", active);
        item.setAttribute("aria-selected", String(active));
      });
      document.getElementById("install-inspect")?.classList.toggle("hidden", mode !== "inspect");
      document.getElementById("install-quick")?.classList.toggle("hidden", mode !== "quick");
    });
  });

  // Copy-to-clipboard with checkmark feedback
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

  // Mobile/tablet navigation drawer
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

  // Demo media progressive enhancement: mp4 -> gif -> empirical terminal fallback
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
