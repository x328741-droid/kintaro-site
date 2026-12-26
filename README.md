# KINTARO ATLAS — Official Static Website (`kintaro-site`)

Pure static HTML/CSS/Vanilla JS website for **KINTARO (`v1.1.0-pure-go`)** with strict CSP (cookieless Cloudflare Web Analytics on informational pages; strict `connect-src 'none'` on `verify.html`), zero cookies, zero `localStorage`, zero external CDNs, 10 full LTR UI locales, and 5 client-side interactive demos.

## Pages (5 Surfaces)
- `index.html` — Product overview, interactive architecture, `$49/tx` simulator, 4 video proofs, `kintaro serve` studio, 171 B StateSeal tamper lab, Two Implementations (Go official vs Rust parallel mirror), 4-tier licensing grid, Ko-fi, and canonical Dec 21 download checksums.
- `community.html` — `#KintaroChallenge` (5 categories including limit-hunting), `#KintaroRust` (`0.1.0-rs-mirror`), `KINTARO 40` opt-in registry (`0/40`), `Built With Limited Resources`, and voluntary Ko-fi support.
- `docs.html` — Exhaustive CLI & operator documentation (`kintaro serve` flags, 4-port loopback matrix, 13 CLI commands, OS hardening).
- `system-card.html` — Empirical Go latency physics (`113 µs P50 / 248 µs P99`, `8,306 ops/s`), IEEE 754 `float64` proof, threat model, and technical controls matrix.
- `verify.html` — 100% client-side zero-upload `ledger.jsonl` forensic verifier using Web Crypto API.

## Links & Analytics
- Voluntary support: Ko-fi (https://ko-fi.com/kintaroatlas).
- Pro/Business licenses and B2B pilots/OEM: temporarily via the Early Access form (https://forms.gle/Lso5FoEBmQksfhp48) pending final Paddle activation.
- The website uses Cloudflare Web Analytics (cookieless, aggregated statistics). The KINTARO binary stays 100% loopback with zero telemetry.

See `.github/RELEASE_CHECKLIST.md` for release asset sync (`replace 3 v1.1.0 assets`) and `verify 0 404s`.
