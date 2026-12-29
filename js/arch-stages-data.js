(function () {
  "use strict";

  window.KINTARO_ARCH_STAGES = [
    {
      id: "arch-stage-a",
      ariaLabel: "Execution Pipeline and Loopback Trust Boundary",
      viewBox: "0 0 640 276",
      boundary: { x: 8, y: 8, w: 468, h: 260, label: "TRUST BOUNDARY · LOOPBACK 127.0.0.1" },
      wires: [
        { cls: "arch-wire arch-wire-allow", d: "M 156 63 C 178 63, 180 84, 200 84" },
        { cls: "arch-wire arch-wire-allow", d: "M 156 113 C 178 113, 180 105, 200 105" },
        { cls: "arch-wire arch-wire-block", d: "M 156 177 L 184 177 L 184 122 L 200 122" },
        { cls: "arch-wire", d: "M 272 134 L 272 196" },
        { cls: "arch-wire arch-wire-loop", d: "M 342 98 L 370 98" },
        { cls: "arch-wire arch-wire-loop", d: "M 464 98 L 500 98" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok1",
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-red pkt-path-rogue",
        "pkt pkt-amber pkt-path-radar"
      ],
      nodes: [
        { cls: "arch-node-box", x: 20, y: 44, w: 136, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 61, text: "agent-billing-ok" }, { cls: "arch-txt-green", y: 77, text: "ACTIVE · int64" }] },
        { cls: "arch-node-box", x: 20, y: 96, w: 136, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 113, text: "agent-support-ok" }, { cls: "arch-txt-green", y: 129, text: "ACTIVE · int64" }] },
        { cls: "arch-node-block", x: 20, y: 156, w: 136, h: 46, rx: 10, lines: [{ cls: "arch-txt-title", y: 175, text: "rogue-agent-alpha" }, { cls: "arch-txt-red", y: 192, text: "FAIL-CLOSED DROP" }] },
        { cls: "arch-node-core", x: 202, y: 62, w: 140, h: 72, rx: 10, lines: [{ cls: "arch-txt-amber", y: 81, text: "KINTARO SHIELD" }, { cls: "arch-txt-title", y: 99, text: "127.0.0.1:19472/mcp" }, { cls: "arch-txt-sub", y: 115, text: "RAM int64 · 113 µs P50" }, { cls: "arch-txt-sub", y: 128, text: "Zero TLS MITM" }] },
        { cls: "arch-node-box", x: 196, y: 198, w: 152, h: 50, rx: 10, lines: [{ cls: "arch-txt-title", y: 216, text: "ledger.jsonl" }, { cls: "arch-txt-sub", y: 231, text: "Ed25519 + fsync" }, { cls: "arch-txt-sub", y: 243, text: "12.8–13.8 ms SATA" }] },
        { cls: "arch-node-box", x: 372, y: 77, w: 92, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 95, text: "Configured Egress" }, { cls: "arch-txt-amber", y: 110, text: ":19473" }] },
        { cls: "arch-node-block", x: 502, y: 72, w: 128, h: 52, rx: 10, lines: [{ cls: "arch-txt-red", y: 94, text: "UNTRUSTED WAN" }, { cls: "arch-txt-sub", y: 110, text: "Upstream HTTPS" }] }
      ],
      notes: [
        { cls: "arch-txt-red", x: 172, y: 214, anchor: "middle", text: "HTTP 409/503" },
        { cls: "arch-txt-sub", x: 314, y: 168, anchor: "start", text: "append + fsync" }
      ]
    },
    {
      id: "arch-stage-b",
      ariaLabel: "Provider-Agnostic Gateway Topology",
      viewBox: "0 0 640 210",
      wires: [
        { cls: "arch-wire", d: "M 192 41 L 240 84" },
        { cls: "arch-wire", d: "M 192 101 L 240 101" },
        { cls: "arch-wire", d: "M 192 161 L 240 118" },
        { cls: "arch-wire arch-wire-loop", d: "M 414 101 L 474 101" }
      ],
      packets: [
        "pkt pkt-green pkt-path-ok2",
        "pkt pkt-amber pkt-path-ledger"
      ],
      nodes: [
        { cls: "arch-node-box", x: 16, y: 20, w: 176, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 45, text: "General HTTP / API" }] },
        { cls: "arch-node-box", x: 16, y: 80, w: 176, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 105, text: "Any Provider-Agnostic Gateway" }] },
        { cls: "arch-node-box", x: 16, y: 140, w: 176, h: 42, rx: 10, lines: [{ cls: "arch-txt-title", y: 165, text: "AI Agents / MCP Tools" }] },
        { cls: "arch-node-core", x: 242, y: 64, w: 172, h: 74, rx: 10, lines: [{ cls: "arch-txt-amber", y: 94, text: "KINTARO :19472" }, { cls: "arch-txt-sub", y: 114, text: "Radar :19470 · Events :19473" }] },
        { cls: "arch-node-box", x: 476, y: 78, w: 146, h: 46, rx: 10, lines: [{ cls: "arch-txt-title", y: 105, text: "Explicit Egress" }] }
      ],
      notes: [
        { cls: "arch-txt-amber", x: 444, y: 92, anchor: "middle", text: "allowlist" }
      ]
    }
  ];
})();
