# ARCHITECTURE.md — Technical Architecture & Data Flow
**Framework:** Next.js 14 (App Router) with `output: 'export'` (100% Pre-Rendered Static HTML)  
**Language:** TypeScript (Strict Mode)  
**Styling:** Tailwind CSS + Custom CSS Design Tokens

---

## 1. Core Architectural Decisions
1. **Static Site Generation (`output: 'export'`):** Every page compiles at build time into pure `.html` files. Search crawlers (Googlebot, Bingbot, AI engines) receive full semantic HTML (`<h1>`, `<h2>`, `<p>`, `<nav>`, `<a href>`, and `<script type="application/ld+json">`) on the initial HTTP response with zero client-side rendering delay.
2. **Controlled Motion & 3D Engine (ADR-006):** Combines **Lenis** smooth scrolling (`lerp: 0.08`), **GSAP ScrollTrigger** (GPU-composited `transform`, `opacity`, `scaleY` choreography via `useGsapContext`), and a dynamically loaded (`ssr: false`) procedural **Three.js** orbital hero (`HeroOrbitalScene.tsx`) paused off-screen via `IntersectionObserver` with `pixelRatio <= 1.5` and full WebGL resource disposal, preserving **LCP < 2.5s**, **TBT < 200ms**, and **≤ 1.5 MB** page weight.
3. **Single-Source Typed Data Layer (`src/data/`):** All 7 services, case studies, blog articles, FAQs, and navigation links live in strongly typed TypeScript modules so internal cross-links are verified at compile time.
4. **Internal Linking & Crawl Graph:** Every page reinforces domain authority through bidirectional semantic `<Link>` pathways:
• Header & Footer: Link directly to all 7 `/services/*` pages, `/case-studies`, `/blog`, and `/contact`.
• Homepage (`/`): Links to each `/services/*` page from the 7-Pillar Capability Ledger, plus featured Case Studies and Blog posts.
• Service Pages (`/services/*`): Each service page links to 2 complementary services (e.g., Performance Marketing → links to Website Development and Branding & Creative; WhatsApp Bot → links to ERP Management and Custom Dashboards), 1 relevant Case Study, and `/contact?service=<slug>`.
• Blog Posts (`/blog/[slug]`): Every article contains contextual inline links to 2 target `/services/*` landing pages.
---

## 2. Repository Directory Structure
```text
aurexon/
├── PRD.md
├── ARCHITECTURE.md
├── DESIGN.md
├── RULES.md
├── PHASES.md
├── MEMORY.md
├── TEST_PLAN.md
├── next.config.mjs                  # output: 'export', trailingSlash: true, transpilePackages: ['three'], images: { unoptimized: true }
├── package.json
├── tsconfig.json                    # strict: true, noImplicitAny: true
├── tailwind.config.ts
├── public/
│   ├── favicon.svg                  # Geometric Aurexon A + star-arc favicon
│   ├── robots.txt                   # Allow all crawlers + Sitemap pointer
│   └── images/
│       └── hero-landscape.webp      # Single 1920x1080 landscape hero (< 180 KB)
└── src/
    ├── app/
    │   ├── layout.tsx               # Root HTML, fonts, AnnouncementBar, Header, Footer, Org JSON-LD
    │   ├── globals.css              # Color variables, exact typography rules, 1px hairline utilities
    │   ├── page.tsx                 # Home (/) — Landscape Hero, KPI Strip, 7-Pillar Ledger, Cases, FAQs
    │   ├── sitemap.ts               # Static XML sitemap generator for all 11+ routes
    │   ├── services/
    │   │   ├── performance-marketing/page.tsx
    │   │   ├── social-media-marketing/page.tsx
    │   │   ├── branding-creative/page.tsx
    │   │   ├── website-development/page.tsx
    │   │   ├── whatsapp-bot-for-business/page.tsx
    │   │   ├── erp-management/page.tsx
    │   │   └── custom-dashboards/page.tsx
    │   ├── case-studies/
    │   │   └── page.tsx             # Indexable transformation blueprints with internal service links
    │   ├── blog/
    │   │   ├── page.tsx             # SEO insights index
    │   │   └── [slug]/page.tsx      # generateStaticParams() for all 4 SEO articles
    │   └── contact/
    │       └── page.tsx             # Dedicated "Get a quote" & system audit flow
    ├── data/
    │   ├── services.ts              # Complete typed dataset for all 7 service routes
    │   ├── caseStudies.ts           # Transformation blueprints linked to service slugs
    │   ├── blogPosts.ts             # Full Markdown/structured SEO articles + relatedServiceSlugs
    │   └── navigation.ts            # Header, Footer, Global Hubs (Vadodara, Dubai, London, NY)
    ├── hooks/
    │   └── useGsapContext.ts        # Reusable gsap.context() wrapper with automatic ctx.revert()
    ├── components/
    │   ├── providers/
    │   │   └── SmoothScrollProvider.tsx # Lenis + GSAP ScrollTrigger unified ticker & reduced-motion guard
    │   ├── three/
    │   │   └── HeroOrbitalScene.tsx # Procedural Three.js obsidian core, gold orbital arc & starlight glint
    │   ├── layout/
    │   │   ├── AnnouncementBar.tsx  # 12px top announcement strip
    │   │   ├── Header.tsx           # Sticky backdrop-blur nav with direct <Link> service menu
    │   │   └── Footer.tsx           # Multi-timezone live clocks + full crawlable site directory
    │   ├── home/
    │   │   ├── HeroSection.tsx      # Single 16:9 landscape image (priority) + parallax overlay
    │   │   ├── KpiLedger.tsx        # Open horizontal metrics divided by 1px gold hairlines
    │   │   └── CapabilityLedger.tsx # Interactive 01-07 full-width rows (zero boxes)
    │   ├── sections/
    │   │   ├── ServicePageTemplate.tsx # Reusable high-craft editorial template for /services/*
    │   │   ├── FaqAccordion.tsx     # Lightweight GPU-accelerated height/opacity FAQ + FAQPage JSON-LD
    │   │   └── QuoteForm.tsx        # Interactive multi-select "Get a quote" form
    │   └── ui/
    │       ├── BrandMark.tsx        # Custom SVG: crossbar-free A + orbital star arc + triple-bar E
    │       ├── JsonLd.tsx           # Type-safe <script type="application/ld+json"> injector
    │       └── LiveClocks.tsx       # Client-only 1000ms Intl.DateTimeFormat ticker
    └── lib/
        └── leadService.ts           # Async webhook/form submission handler with fallback state
