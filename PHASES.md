# PHASES.md — Phased Implementation Roadmap

---

## Phase 0: Repository Documentation & Git Initialization (Current Step)
- **Acceptance Criteria:** All 7 `.md` files exist in root; initial commit `docs(phase-0): initialize project specifications and architecture` created.
- **Gate:** STOP and await user confirmation to begin Phase 1.

---

## Phase 1: Next.js 14 Static Shell, Design System & Homepage (`/`)
- **Tasks:**
  - Scaffold Next.js 14 App Router + TypeScript + Tailwind CSS with `output: 'export'` and `trailingSlash: true` in `next.config.mjs`.
  - Implement `src/app/globals.css` with exact Obsidian & Champagne-Gold color tokens and exact CSS typography rules (`h1` 56px, `h2` 32px, `p` 15px, `button` 13px).
  - Build `BrandMark.tsx` (custom SVG logo), `AnnouncementBar.tsx`, `Header.tsx`, `Footer.tsx` (with `LiveClocks.tsx`), and `JsonLd.tsx` (`Organization` schema).
  - Create typed `src/data/services.ts` and `src/data/navigation.ts`.
  - Build Homepage (`src/app/page.tsx`) with `HeroSection.tsx` (single `16:9` landscape hero image slot + graceful SVG fallback + GPU parallax text), `KpiLedger.tsx`, `CapabilityLedger.tsx` (all 7 services), and `FaqAccordion.tsx`.
- **Acceptance Criteria:** `npx tsc --noEmit` passes; `npm run build` generates `out/index.html` containing full body text and internal `<a href>` links; homepage total weight `< 500 KB`.
- **Gate:** Update `MEMORY.md`, commit `feat(phase-1): core shell, design tokens, and static homepage`, and **STOP**.

---

## Phase 2: All 7 Dedicated Service Landing Pages (`/services/*`)
- **Tasks:**
  - Build reusable `ServicePageTemplate.tsx` adhering strictly to the anti-box hairline editorial layout.
  - Create all 7 static routes using the exact deliverables, copy, keywords, and `Get a quote` CTAs from `PRD.md`:
    1. `/services/performance-marketing`
    2. `/services/social-media-marketing`
    3. `/services/branding-creative`
    4. `/services/website-development`
    5. `/services/whatsapp-bot-for-business`
    6. `/services/erp-management`
    7. `/services/custom-dashboards`
  - Inject route-specific `<title>`, `<meta name="description">`, canonical tag, `Service` JSON-LD, `FAQPage` JSON-LD, and internal cross-links to related services.
- **Acceptance Criteria:** All 7 HTML files generated in `out/services/*/index.html` with unique metadata and zero TypeScript errors.
- **Gate:** Update `MEMORY.md`, commit `feat(phase-2): seven SEO-optimized service landing pages`, and **STOP**.

---

## Phase 3: Case Studies, SEO Blog & "Get a Quote" Page
- **Tasks:**
  - Create `src/data/caseStudies.ts` and `/case-studies/page.tsx` with metric-driven blueprints linking back to each `/services/*` route used.
  - Create `src/data/blogPosts.ts`, `/blog/page.tsx`, and `/blog/[slug]/page.tsx` (`generateStaticParams`) for all 4 SEO buyer articles with contextual internal links to service pages.
  - Create `src/lib/leadService.ts` and `/contact/page.tsx` (`QuoteForm.tsx`) supporting `?service=` pre-selection, validation, honeypot spam protection, and instant confirmation feedback.
- **Acceptance Criteria:** All static blog and case study routes compile cleanly into `out/`; internal links verified.
- **Gate:** Update `MEMORY.md`, commit `feat(phase-3): case studies, SEO blog, and interactive quote flow`, and **STOP**.

---

## Phase 4: Sitemap, Robots, Static HTML & Core Web Vitals Verification
- **Tasks:**
  - Implement `src/app/sitemap.ts` (generating `out/sitemap.xml` for all 14+ URLs) and `public/robots.txt`.
  - Verify `public/images/hero-landscape.webp` optimization (`< 180 KB`, `1920×1080`).
  - Execute full `TEST_PLAN.md` verification across `out/` static HTML files and bundle sizes.
- **Acceptance Criteria:** Every page passes `≤ 1.5 MB`, `LCP < 2.5s`, `TBT < 200ms`, `CLS < 0.1`, and raw HTML source crawlability checks.
- **Gate:** Update `MEMORY.md`, commit `chore(phase-4): sitemap, robots, and Core Web Vitals QA`, and conclude build.
