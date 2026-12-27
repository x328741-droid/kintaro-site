# KINTARO ATLAS — Official Static Website (`kintaro-site`)

Pure static HTML/CSS/Vanilla JS website for **KINTARO (`v1.1.0-pure-go`)** hosted on Cloudflare (`https://kintaro-site.pages.dev`) with strict CSP (cookieless Cloudflare Web Analytics on 5 informational pages; strict `connect-src 'none'` with zero external requests on `verify.html`), zero cookies, zero `localStorage`, zero external CDNs, 10 full LTR UI locales (`en`, `fr`, `es`, `de`, `pt`, `it`, `ja`, `zh`, `ko`, `hi`), and 5 client-side interactive demos.

## Note éditoriale
> Ligne éditoriale KINTARO ATLAS (26 déc. 2026 — Pré-lancement PRIVATE) : socle de marque et moteur communautaire (#KintaroChallenge, #KintaroRust, registre KINTARO 40) croisés avec les preuves et ports réels de la release v1.1.0-pure-go. Arbitrages verrouillés : 10 langues LTR (sans arabe/RTL), Ko-fi (https://ko-fi.com/kintaroatlas) + formulaire B2B / Plan B Paddle (https://forms.gle/Lso5FoEBmQksfhp48), Cloudflare Web Analytics sans cookie sur 5 pages, isolation hors-ligne stricte (connect-src 'none') sur verify.html. Les liens et hashtags sociaux restent en réserve jusqu'à l'ouverture groupée.

## Pages (6 Surfaces)
- `index.html` — Product overview, interactive architecture, `$49/tx` simulator, 4 video proofs, `kintaro serve` studio (ports `19470`, `19472`, `19473`), 171 B StateSeal tamper lab, Two Implementations (Go official vs Rust parallel mirror), 4-tier licensing grid, Ko-fi, and canonical Dec 21 download checksums.
- `community.html` — `#KintaroChallenge` (5 categories including limit-hunting), `#KintaroRust` (`0.1.0-rs-mirror`), `KINTARO 40` opt-in registry (`0/40`), `Built With Limited Resources`, and voluntary Ko-fi support.
- `docs.html` — Exhaustive CLI & operator documentation (`kintaro serve` flags, 3-port loopback matrix `19470`/`19472`/`19473`, 13 CLI commands, OS hardening, Rust mirror).
- `system-card.html` — Empirical Go Golden Baseline (`11 µs P50 / 27 µs P99` MCP, `113 µs P50 / 248 µs P99` RAM breaker, `12.8–13.8 ms P50` SSD SATA `fsync` + Ed25519, `1,141,088` fuzz iterations / `0` crash, `-race` `11/11`, `12.84–12.95 MB` RSS, `1.8%` CPU, `0 B` WAN, `0` CVE), IEEE 754 `float64` proof, threat model, and technical controls matrix.
- `verify.html` — 100% client-side zero-upload `ledger.jsonl` forensic verifier using Web Crypto API (strict `connect-src 'none'`, 0 analytics, 0 outbound network requests).
- `legal.html` — Terms of Service, 14-day Paddle Refund Policy, Early Access Plan B disclosure, Business Rust parity rights, and Privacy Notice.

## Links & Analytics
- Voluntary support: Ko-fi (https://ko-fi.com/kintaroatlas) — 100% voluntary, 0 paywall, 0 privileges.
- Pro/Business licenses and B2B pilots/OEM: temporarily via the Early Access form (https://forms.gle/Lso5FoEBmQksfhp48) pending final Paddle activation.
- Direct contact: `mailto:kintaro.atlas@proton.me`.
- The 5 informational pages use Cloudflare Web Analytics (cookieless, aggregated statistics); `verify.html` runs strictly offline (`connect-src 'none'`, 0 third-party scripts). The KINTARO binary stays 100% loopback with zero telemetry.

See `.github/RELEASE_CHECKLIST.md` for release asset sync (`replace 3 v1.1.0 assets`) and `verify 0 404s`.
