# MEMORY.md — Project Decisions & Progress Log

---

## 1. Locked Architectural Decisions (Do Not Re-Litigate)
- **ADR-001 (Static HTML Export):** Selected Next.js 14 `output: 'export'` because `aurexon.tech` previously served an empty `<div id="root">` shell with zero crawlable body content.
- **ADR-002 (Single Landscape Hero vs. Canvas Sequence):** Rejected 89-frame scroll canvas sequences and continuous WebGL shaders because they violate `≤ 1.5 MB` page weight and `TBT < 200ms`. Adopted a single `< 180 KB` `16:9` landscape hero image with CSS/GPU parallax typography.
- **ADR-003 (Obsidian & Champagne-Gold Theme):** Aligned color palette (`#050506`, `#E5C39C`, `#B8895A`, `#F5F2ED`) and SVG logo mark (`Λ U R E X O N` / `BUILD · INNOVATE · GROW`) with official brand assets.
- **ADR-004 (Anti-Box Layout):** Prohibited `2×2` and `3×2` card grids; enforced `1px` champagne-gold hairlines and interactive full-width ledger rows.
- **ADR-005 (7 Dedicated Service URLs):** Split services into 7 standalone SEO routes (`/services/performance-marketing`, `/services/social-media-marketing`, `/services/branding-creative`, `/services/website-development`, `/services/whatsapp-bot-for-business`, `/services/erp-management`, `/services/custom-dashboards`) for targeted search ranking.
- **ADR-006 (Controlled Three.js + GSAP ScrollTrigger + Lenis Upgrade):** Authorized `three`, `gsap`, and `lenis` in Phase 1.5 under strict Core Web Vitals guardrails: `HeroOrbitalScene` loads via `next/dynamic(..., { ssr: false })` behind static LCP text/hero image, clamps pixelRatio `<= 1.5`, pauses `rAF` off-screen via `IntersectionObserver`, disposes all WebGL resources on unmount, and respects `prefers-reduced-motion`.

---

## 2. Current Build Status
- **Active Phase:** Phase 4 Complete (Production Static Export Ready)
- **Completed Phases:**
  - Phase 1 — Next.js 14 Static Shell, Design System & Homepage (`/`)
  - Phase 1.5 — Three.js Orbital Hero (`HeroOrbitalScene.tsx`), GSAP ScrollTrigger Choreography (`useGsapContext.ts`), and Lenis Smooth Scroll (`SmoothScrollProvider.tsx`)
  - Phase 2 — Seven Dedicated SEO Service Landing Pages (`/services/*`)
  - Phase 3 — Case Studies (`/case-studies`), 4 SEO Blog Articles (`/blog`, `/blog/[slug]`), and Interactive Quote Flow (`/contact`)
  - Phase 4 — Sitemap (`src/app/sitemap.ts`), Robots (`public/robots.txt`), and Full `TEST_PLAN.md` Static HTML & Asset Budget QA
- **Next Action:** Ready for deployment of `out/` to production hosting (`https://aurexon.tech`).

---

## 3. Session Handoff Notes
- `public/images/hero-landscape.webp` (`1376×768`, `16,176 bytes` / `~15.8 KB`) is preloaded via `next/image` (`priority`, `unoptimized`, `fetchPriority="high"`).
- Git author & committer identity configured in local repo as `Yugraj08 <yugrajmewara08@gmail.com>` across all commits on `main`.
- Phase 4 QA verified (`19/19` static build outputs):
  - `npx tsc --noEmit`: `0` errors; `npm run build`: `0` warnings / `0` errors.
  - `out/sitemap.xml` lists all `15` canonical URLs; `out/robots.txt` points to `https://aurexon.tech/sitemap.xml`.
  - All `15` HTML routes verified: `1` `<h1>` each, `15/15` unique `<title>` (`52–59` chars), `15/15` unique `<meta name="description">` (`140–153` chars), `15/15` matching canonicals & OpenGraph tags, valid JSON-LD schemas, `0` broken internal links, and `206–248 KB` gzipped initial transfer (`690–801 KB` uncompressed).
