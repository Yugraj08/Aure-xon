# MEMORY.md — Project Decisions & Progress Log

---

## 1. Locked Architectural Decisions (Do Not Re-Litigate)
- **ADR-001 (Static HTML Export):** Selected Next.js 14 `output: 'export'` because `aurexon.tech` previously served an empty `<div id="root">` shell with zero crawlable body content.
- **ADR-002 (Single Landscape Hero vs. Canvas Sequence):** Rejected 89-frame scroll canvas sequences and continuous WebGL shaders because they violate `≤ 1.5 MB` page weight and `TBT < 200ms`. Adopted a single `< 180 KB` `16:9` landscape hero image with CSS/GPU parallax typography.
- **ADR-003 (Obsidian & Champagne-Gold Theme):** Aligned color palette (`#050506`, `#E5C39C`, `#B8895A`, `#F5F2ED`) and SVG logo mark (`Λ U R E X O N` / `BUILD · INNOVATE · GROW`) with official brand assets.
- **ADR-004 (Anti-Box Layout):** Prohibited `2×2` and `3×2` card grids; enforced `1px` champagne-gold hairlines and interactive full-width ledger rows.
- **ADR-005 (7 Dedicated Service URLs):** Split services into 7 standalone SEO routes (`/services/performance-marketing`, `/services/social-media-marketing`, `/services/branding-creative`, `/services/website-development`, `/services/whatsapp-bot-for-business`, `/services/erp-management`, `/services/custom-dashboards`) for targeted search ranking.

---

## 2. Current Build Status
- **Active Phase:** Phase 1 Complete (Awaiting confirmation for Phase 2)
- **Completed Phases:** Phase 1 — Next.js 14 Static Shell, Design System & Homepage (`/`)
- **Next Action:** User confirms Phase 1 Report → Agent begins Phase 2 (`/services/*`).

---

## 3. Session Handoff Notes
- `public/images/hero-landscape.webp` (`1376×768`, `16 KB`) is installed from root `hero-landscape.webp` alongside an inline obsidian/gold SVG fallback in `HeroSection.tsx`.
- Phase 1 verified: `npx tsc --noEmit` passed (0 errors), `npm run build` generated `out/index.html` (`192 KB` uncompressed, `First Load JS: 99.1 kB`) with full rendered `<h1>`, `Organization` + `FAQPage` JSON-LD, and `<a href>` links to all 7 `/services/*` routes.
