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
- **Active Phase:** Phase 0 (Documentation & Spec Lock)
- **Completed Phases:** None (Fresh empty repository)
- **Next Action:** User confirms Phase 0 `.md` files → Agent begins Phase 1.

---

## 3. Session Handoff Notes
- Ensure `public/images/hero-landscape.webp` (`1920×1080`, `< 180 KB`) is placed in `public/images/` (Phase 1 includes a clean obsidian/gold SVG fallback so the build succeeds immediately even before the final raster asset is dropped in).
