# DESIGN.md — Visual Identity, Color Tokens & Typography System
**Benchmark:** Luxury Editorial Architectural Dark UI (Inspired by official Aurexon Logo)

---

## 1. Brand Logo Specification (`BrandMark.tsx`)
Render a crisp, resolution-independent inline SVG matching the official **Aurexon** identity:
- **Symbol:** Geometric crossbar-free **`A`** pierced diagonally from lower-left to upper-right by a sweeping **orbital arc** terminating in a **4-point starlight flare** (`#FFF8EE`).
- **Gradient:** Brushed metallic champagne-gold linear gradient (`#B8895A` → `#E5C39C` → `#FFF8EE`).
- **Wordmark:** Wide-tracked uppercase **`Λ U R E X O N`** (`#F5F2ED` warm pearl, with the **`E`** formed by three horizontal metallic gold bars) above the sub-tagline **`BUILD  ·  INNOVATE  ·  GROW`**.

---

## 2. Color System (`src/app/globals.css`)
```css
:root {
  --bg-canvas: #050506;              /* Deep Obsidian Void (blends seamlessly with hero image) */
  --bg-fold: #0E0C0A;                /* Subtle Dark Volumetric Silk Fold */
  --bg-elevated: #14110E;            /* Warm Charcoal Hover Surface */
  --gold-primary: #E5C39C;           /* Champagne Gold (Primary Accent) */
  --gold-bronze: #B8895A;            /* Burnished Bronze (Secondary Gradient) */
  --starlight: #FFF8EE;              /* Specular Glint / Active Indicator */
  --text-primary: #F5F2ED;           /* Warm Pearl (Headings & Primary Copy) */
  --text-secondary: #9E9890;         /* Muted Warm Stone (Descriptions) */
  --text-muted: #635E58;             /* Subtle Taupe (Indices & Metadata) */
  --hairline: rgba(229, 195, 156, 0.14);
  --hairline-active: rgba(229, 195, 156, 0.45);
}
```

---

## 3. Exact Typography Rules (Mandatory CSS Hierarchy)
Load `Plus Jakarta Sans` (`600`, `700`, `800`) and `Inter` (`400`, `500`, `600`) via `next/font/google` with `display: 'swap'`. Apply these exact typographic specifications:

```css
/* Main Hero Headings (48–64px, Bold geometric sans-serif) */
h1 {
  font-family: var(--font-display), sans-serif;
  font-size: clamp(44px, 4.5vw, 56px);
  font-weight: 800;
  line-height: 1.05;
  letter-spacing: -1.8px;
  color: var(--text-primary);
}

/* Section Headings (28–36px, Modern sans-serif) */
h2 {
  font-family: var(--font-display), sans-serif;
  font-size: clamp(28px, 2.8vw, 32px);
  font-weight: 700;
  line-height: 1.2;
  letter-spacing: -0.5px;
  color: var(--text-primary);
}

/* Body & Descriptions (14–16px, Neutral sans-serif) */
p {
  font-family: var(--font-sans), sans-serif;
  font-size: 15px;
  font-weight: 400;
  line-height: 1.6;
  color: var(--text-secondary);
}

/* Buttons (12–14px, Bold sans-serif) */
button, .btn-primary, .btn-secondary {
  font-family: var(--font-sans), sans-serif;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.3px;
}

/* Granular UI Elements */
.announcement-bar { font-size: 12px; font-weight: 500; letter-spacing: 0.08em; } /* 11–13px */
.nav-link         { font-size: 13px; font-weight: 500; }                         /* 12–14px */
.service-title    { font-size: 14px; font-weight: 600; }                         /* 13–15px */
.metric-figure    { font-size: 15px; font-weight: 600; }                         /* 14–16px */
```

---

## 4. Anti-Box Layout Principles (Zero Generic Card Grids)
1. **No Enclosed Card Grids:** Never wrap services, metrics, or case studies in `2×2` or `3×2` rounded rectangular boxes.
2. **Hairline Ledger Architecture:** Separate sections and rows strictly with `1px` champagne-gold hairlines (`border-b border-[#E5C39C]/[0.14]`).
3. **Interactive Full-Width Rows:** In the 7-Pillar Capability Ledger (`01`–`07`), hovering or focusing a row sweeps a subtle `#14110E` background tint and `#E5C39C` bottom border glow while revealing deliverables inline.
4. **Single Landscape Hero Section:**
   - Uses **one** `16:9` (`1920×1080`) obsidian & champagne-gold landscape visual (`/images/hero-landscape.webp`, `< 180 KB`) inside a locked `aspect-[16/9]` / `min-h-[82svh]` container so `CLS = 0.00`.
   - Blended into `#050506` via top/bottom/side CSS radial & linear vignette gradients (`from-[#050506] via-transparent to-[#050506]`).
   - Editorial parallax overlay text (`z-10`) moves subtly on scroll via GPU `translate3d` without blocking the main thread.
