# Release Checklist — `kintaro-site` + `kintaro` v1.1.0 Sync

- [x] Placeholder purchase, B2B and support URLs replaced (Ko-fi: https://ko-fi.com/kintaroatlas; Pro/Business and B2B via the Early Access form https://forms.gle/Lso5FoEBmQksfhp48 until final Paddle activation).
- [x] Cloudflare Web Analytics (cookieless, aggregated) injected on all 6 pages; CSP widened only for static.cloudflareinsights.com and cloudflareinsights.com.
- [ ] On `x328741-droid/kintaro`, replace the 3 `v1.1.0` release assets with the canonical 21 Dec 2026 build (`kintaro` `9,416,856 B` SHA-256 `c4f9d6b1754e84d682759bd33875fa6cc3ac00b1c723dd9735b62e0030950be5`, `kintaro-darwin-arm64` SHA-256 `5910f16807eebbf80936b6dfa7d38e4173b6718e7d8209a9e4737122f21b39a5`, and `SHA256SUMS`).
- [ ] Run local verification (internal links, CSP `connect-src 'none'`, 11-locale i18n parity, JS syntax, forbidden phrases = 0).
- [ ] Merge preview branches to `main`, publish both repos + Cloudflare (kintaro-site.pages.dev), and verify **0 404s** across all pages, assets, `install.sh`, and release downloads.
