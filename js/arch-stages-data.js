(function () {
  "use strict";

  window.KINTARO_ARCH_STAGES = [
    {
      id: "arch-stage-a",
      ariaLabel: "Execution Pipeline and Loopback Trust Boundary",
      viewBox: "0 0 760 280",
      boundary: { x: 8, y: 8, w: 586, h: 264, label: "TRUST BOUNDARY · LOOPBACK 127.0.0.1" },
      wires: [
        { cls: "arch-wire arch-wire-allow", d: "M 184 65 C 206 65, 208 84, 230 84" },
        { cls: "arch-wire arch-wire-allow", d: "M 184 117 C 206 117, 208 105, 230 105" },
        { cls: "arch-wire arch-wire-block", d: "M 184 179 L 208 179 L 208 122 L 230 122" },
        { cls: "arch-wire", d: "M 318 134 L 318 198" },
        { cls: "arch-wire arch-wire-loop", d: "M 406 98 L 444 98" },
        { cls: "arch-wire arch-wire-loop", d: "M 580 98 L 616 98" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok1",
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-red pkt-path-rogue",
        "pkt pkt-amber pkt-path-radar"
      ],
      nodes: [
        { cls: "arch-node-box", x: 20, y: 44, w: 164, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 61, text: "agent-billing-ok" }, { cls: "arch-txt-green", y: 77, text: "ACTIVE · int64" }] },
        { cls: "arch-node-box", x: 20, y: 96, w: 164, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 113, text: "agent-support-ok" }, { cls: "arch-txt-green", y: 129, text: "ACTIVE · int64" }] },
        { cls: "arch-node-block", x: 20, y: 156, w: 164, h: 46, rx: 10, lines: [{ cls: "arch-txt-title", y: 175, text: "rogue-agent-alpha" }, { cls: "arch-txt-red", y: 192, text: "FAIL-CLOSED DROP" }] },
        { cls: "arch-node-core", x: 230, y: 62, w: 176, h: 72, rx: 10, lines: [{ cls: "arch-txt-amber", y: 81, text: "KINTARO SHIELD" }, { cls: "arch-txt-title", y: 99, text: "127.0.0.1:19472/mcp" }, { cls: "arch-txt-sub", y: 115, text: "RAM int64 · 113 µs P50" }, { cls: "arch-txt-sub", y: 128, text: "Zero TLS MITM" }] },
        { cls: "arch-node-box", x: 224, y: 198, w: 188, h: 50, rx: 10, lines: [{ cls: "arch-txt-title", y: 216, text: "ledger.jsonl" }, { cls: "arch-txt-sub", y: 231, text: "Ed25519 + fsync" }, { cls: "arch-txt-sub", y: 243, text: "12.8–13.8 ms SATA" }] },
        { cls: "arch-node-box", x: 444, y: 77, w: 136, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 95, text: "Configured Egress" }, { cls: "arch-txt-amber", y: 110, text: ":19473" }] },
        { cls: "arch-node-block", x: 616, y: 72, w: 132, h: 52, rx: 10, lines: [{ cls: "arch-txt-red", y: 94, text: "UNTRUSTED WAN" }, { cls: "arch-txt-sub", y: 110, text: "Upstream HTTPS" }] }
      ],
      notes: [
        { cls: "arch-txt-red", x: 102, y: 224, anchor: "middle", text: "HTTP 409/503" },
        { cls: "arch-txt-sub", x: 330, y: 168, anchor: "start", text: "append + fsync" }
      ]
    },
    {
      id: "arch-stage-b",
      ariaLabel: "Provider-Agnostic Gateway Topology",
      viewBox: "0 0 760 220",
      wires: [
        { cls: "arch-wire", d: "M 244 43 L 296 88" },
        { cls: "arch-wire", d: "M 244 105 L 296 105" },
        { cls: "arch-wire", d: "M 244 167 L 296 122" },
        { cls: "arch-wire arch-wire-loop", d: "M 506 105 L 584 105" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-amber pkt-path-ledger"
      ],
      nodes: [
        { cls: "arch-node-box", x: 20, y: 22, w: 224, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 47, text: "General HTTP / API" }] },
        { cls: "arch-node-box", x: 20, y: 84, w: 224, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 109, text: "Any Provider-Agnostic Gateway" }] },
        { cls: "arch-node-box", x: 20, y: 146, w: 224, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 171, text: "AI Agents / MCP Tools" }] },
        { cls: "arch-node-core", x: 296, y: 68, w: 210, h: 74, rx: 10, lines: [{ cls: "arch-txt-amber", y: 98, text: "KINTARO :19472" }, { cls: "arch-txt-sub", y: 118, text: "Radar :19470 · Events :19473" }] },
        { cls: "arch-node-box", x: 584, y: 82, w: 156, h: 46, rx: 10, lines: [{ cls: "arch-txt-title", y: 109, text: "Explicit Egress" }] }
      ],
      notes: [
        { cls: "arch-txt-amber", x: 545, y: 94, anchor: "middle", text: "allowlist" }
      ]
    }
  ];
})();
