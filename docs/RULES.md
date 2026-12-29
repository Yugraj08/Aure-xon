
---

### 4. `RULES.md` (Agent Execution Protocol, Coding Standards & Hard Limits)

```markdown
# RULES.md - Agent Execution Protocol & Engineering Guardrails

---

## 1. Mandatory Agent Workflow (GSD Phased Execution)
1. **Plan-First & Stop-Gate Discipline:** Never build multiple phases in a single turn. Execute **only the active phase** specified in `PHASES.md`.
2. **Verification Before Stopping:** At the end of every phase, you MUST run:
   - `npx tsc --noEmit` (must exit with `0` errors)
   - `npm run build` (Next.js static export into `out/` must succeed cleanly)
3. **State Sync & Atomic Git Commit:** After build verification passes, update `MEMORY.md` with completed files and decisions, create a clean atomic git commit (`feat(phase-X): ...`), and **STOP** to present a concise Phase Report for user confirmation before starting the next phase.
4. **Scope Boundary:** Never install unapproved third-party packages, never modify unrelated files, and never delete existing documentation files.

---

## 2. Coding Conventions & Hygiene
- **Strict TypeScript:** No `any`, no `@ts-ignore`, explicit interfaces for all props and data collections.
- **Zero Code Noise:** Do NOT write redundant inline comments explaining obvious JSX (`// Header component`, `// render button`). Only document non-obvious SEO schema logic or scroll math.
- **No Duplicated Markup:** All repeating lists (7 services, deliverables, FAQs, case studies, blog articles, footer hubs) must map cleanly from typed arrays in `src/data/`.
- **Semantic HTML5:** Use `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, and `<footer>` properly. Every page must have **exactly one `<h1>`**.

---

## 3. Libraries: Allowed vs. Banned
- **ALLOWED:** `next` (v14), `react` (v18), `typescript`, `tailwindcss`, `lucide-react` (tree-shaken icons only), `three` (`ssr: false` dynamic import + `IntersectionObserver` pause + pixelRatio `<= 1.5` + full WebGL disposal), `gsap` (`ScrollTrigger` GPU-only `transform`/`opacity`/`scale` choreography), `lenis` (`lerp: 0.08`, `syncTouch: false`, `prefers-reduced-motion` guarded).
- **BANNED:** `@react-three/fiber`, `locomotive-scroll`, `aos`, `lottie-web`, multi-frame scroll image sequences, or unguarded continuous `requestAnimationFrame` loops that violate `TBT < 200ms` or `≤ 1.5 MB` page weight.

---

## 4. Non-Negotiable Performance & SEO Rules
- **Total Page Weight:** `≤ 1.5 MB` per route.
- **LCP:** `< 2.5s` (Hero image must use `priority`, `fetchPriority="high"`, `loading="eager"`, and `< 180 KB` WebP/AVIF; 3D Three.js canvas mounts asynchronously via `next/dynamic` with `ssr: false` at `z-0` behind LCP content).
- **TBT:** `< 200ms` (Pause WebGL `requestAnimationFrame` via `IntersectionObserver` when hero is off-screen; respect `prefers-reduced-motion`).
- **CLS:** `< 0.1` (Every `<img>` or `<svg>` must declare explicit `width` and `height`).
- **Crawlable Links:** Always use Next.js `<Link href="...">` (`<a href>`) for navigation; never `onClick={() => router.push(...)}` for site links.

## 5. Anti-Box Layout Principles (Zero Generic Card Grids)
- 1. No Enclosed Card Grids: Never wrap services, metrics, or case studies in 2×2 or 3×2 rounded rectangular boxes.
- 2. Hairline Ledger Architecture: Separate sections and rows strictly with 1px champagne-gold hairlines (border-b border-[#E5C39C]/[0.14]).
- 3. Interactive Full-Width Rows: In the 7-Pillar Capability Ledger (01–07), hovering or focusing a row sweeps a subtle #14110E background tint and #E5C39C bottom border glow while revealing deliverables inline.
- 4. Single Landscape Hero Section:
- Uses one 16:9 (1920×1080) obsidian & champagne-gold landscape visual (/images/hero-landscape.webp, < 180 KB) inside a locked aspect-[16/9] / min-h-[82svh] container so CLS = 0.00.
- Blended into #050506 via top/bottom/side CSS radial & linear vignette gradients (from-[#050506] via-transparent to-[#050506]).
- Editorial parallax overlay text (z-10) moves subtly on scroll via GPU translate3d without blocking the main thread.

