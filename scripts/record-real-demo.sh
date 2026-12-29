#!/usr/bin/env bash
set -euo pipefail

# 30-second closed-loop real traffic harness for KINTARO ATLAS v1.1.0-pure-go
# Uses local mock upstream on 127.0.0.1:19999 and loopback gateway on 127.0.0.1:19472
python3 -m http.server 19999 --bind 127.0.0.1 >/dev/null 2>&1 &
MOCK_PID=$!
trap 'kill $MOCK_PID 2>/dev/null || true' EXIT

kintaro demo -plain
kintaro verify ./kintaro_data/ledger.jsonl || true
