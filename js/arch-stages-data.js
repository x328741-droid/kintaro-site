(function () {
  "use strict";

  window.KINTARO_ARCH_STAGES = [
    {
      id: "arch-stage-a",
      ariaLabel: "Execution Pipeline and Loopback Trust Boundary",
      viewBox: "0 0 1120 445",
      boundary: { x: 12, y: 18, w: 828, h: 416, label: "TRUST BOUNDARY · LOOPBACK 127.0.0.1" },
      wires: [
        { cls: "arch-wire arch-wire-allow", d: "M 215 95 C 320 95, 360 175, 455 185" },
        { cls: "arch-wire arch-wire-allow", d: "M 215 195 C 310 195, 360 195, 455 195" },
        { cls: "arch-wire arch-wire-block", d: "M 215 295 C 320 295, 370 230, 455 218" },
        { cls: "arch-wire arch-wire-block", d: "M 455 228 C 375 265, 330 330, 215 330" },
        { cls: "arch-wire arch-wire-allow", d: "M 665 165 C 745 155, 780 95, 860 95" },
        { cls: "arch-wire arch-wire-allow", d: "M 665 205 C 745 205, 780 205, 860 205" },
        { cls: "arch-wire arch-wire-loop", d: "M 560 278 L 560 368" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok1",
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-red pkt-path-rogue",
        "pkt pkt-red pkt-path-bounce",
        "pkt pkt-green pkt-path-ledger",
        "pkt pkt-amber pkt-path-radar"
      ],
      nodes: [
        { cls: "arch-node-box", x: 18, y: 58, w: 197, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 84, text: "agent-billing-ok" }, { cls: "arch-txt-green", y: 108, text: "ACTIVE · int64" }] },
        { cls: "arch-node-box", x: 18, y: 158, w: 197, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 184, text: "agent-support-ok" }, { cls: "arch-txt-green", y: 208, text: "ACTIVE · int64" }] },
        { cls: "arch-node-block", x: 18, y: 268, w: 197, h: 76, rx: 10, lines: [{ cls: "arch-txt-title", y: 294, text: "rogue-agent-alpha" }, { cls: "arch-txt-red", y: 318, text: "FAIL-CLOSED DROP" }] },
        { cls: "arch-node-core", x: 455, y: 112, w: 210, h: 166, rx: 14, lines: [{ cls: "arch-txt-amber", y: 158, text: "KINTARO SHIELD" }, { cls: "arch-txt-title", y: 186, text: "127.0.0.1:19472/mcp" }, { cls: "arch-txt-sub", y: 212, text: "RAM int64 · 113 µs P50" }, { cls: "arch-txt-sub", y: 236, text: "Zero TLS MITM" }] },
        { cls: "arch-node-box", x: 455, y: 368, w: 210, h: 62, rx: 10, lines: [{ cls: "arch-txt-title", y: 392, text: "ledger.jsonl" }, { cls: "arch-txt-sub", y: 410, text: "Ed25519 + fsync" }, { cls: "arch-txt-sub", y: 424, text: "12.8–13.8 ms SATA" }] },
        { cls: "arch-node-box", x: 860, y: 58, w: 240, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 86, text: "Configured Egress" }, { cls: "arch-txt-amber", y: 110, text: ":19473" }] },
        { cls: "arch-node-block", x: 860, y: 168, w: 240, h: 72, rx: 10, lines: [{ cls: "arch-txt-red", y: 196, text: "UNTRUSTED WAN" }, { cls: "arch-txt-sub", y: 218, text: "Upstream HTTPS" }] }
      ],
      notes: [
        { cls: "arch-txt-red", x: 335, y: 344, anchor: "middle", text: "HTTP 409/503" },
        { cls: "arch-txt-sub", x: 576, y: 326, anchor: "start", text: "append + fsync" }
      ]
    },
    {
      id: "arch-stage-b",
      ariaLabel: "Provider-Agnostic Gateway Topology",
      viewBox: "0 0 1120 445",
      wires: [
        { cls: "arch-wire arch-wire-allow", d: "M 215 95 C 320 95, 360 175, 455 185" },
        { cls: "arch-wire arch-wire-allow", d: "M 215 195 C 310 195, 360 195, 455 195" },
        { cls: "arch-wire arch-wire-allow", d: "M 215 295 C 320 295, 370 230, 455 218" },
        { cls: "arch-wire arch-wire-loop", d: "M 665 205 C 745 205, 780 205, 860 205" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok1",
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-amber pkt-path-ledger"
      ],
      nodes: [
        { cls: "arch-node-box", x: 18, y: 58, w: 197, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 98, text: "General HTTP / API" }] },
        { cls: "arch-node-box", x: 18, y: 158, w: 197, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 198, text: "Provider-Agnostic API" }] },
        { cls: "arch-node-box", x: 18, y: 268, w: 197, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 308, text: "AI Agents / MCP Tools" }] },
        { cls: "arch-node-core", x: 455, y: 112, w: 210, h: 166, rx: 14, lines: [{ cls: "arch-txt-amber", y: 162, text: "KINTARO SHIELD" }, { cls: "arch-txt-title", y: 190, text: "KINTARO :19472" }, { cls: "arch-txt-sub", y: 216, text: "Radar :19470" }, { cls: "arch-txt-sub", y: 234, text: "Events :19473" }] },
        { cls: "arch-node-box", x: 860, y: 168, w: 240, h: 72, rx: 10, lines: [{ cls: "arch-txt-title", y: 208, text: "Explicit Egress" }] }
      ],
      notes: [
        { cls: "arch-txt-amber", x: 762, y: 192, anchor: "middle", text: "allowlist" }
      ]
    }
  ];
})();
