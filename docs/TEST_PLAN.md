# TEST_PLAN.md — Core Web Vitals, SEO & Security Verification Gates

---

## 1. Core Web Vitals & Asset Budget Gates (Every Route)
Run Lighthouse (Mobile & Desktop, Simulated Throttling) and inspect `out/` asset sizes before launch:
- [ ] **Total Page Transfer Size:** `≤ 1.5 MB` (`1,536 KB`) max across HTML, CSS, JS, fonts, and images.
- [ ] **Hero Landscape Image (`/images/hero-landscape.webp`):** `1920×1080` (`16:9`), file size `< 180 KB`, preloaded with `fetchPriority="high"`.
- [ ] **Largest Contentful Paint (LCP):** `< 2.5s` on Mobile and `< 1.2s` on Desktop.
- [ ] **Total Blocking Time (TBT):** `< 200ms` (target `< 80ms`).
- [ ] **Cumulative Layout Shift (CLS):** `< 0.1` (target `0.00` — verify zero shift when fonts and hero image load).

---

## 2. Static HTML & Technical SEO Gates
Inspect compiled HTML files in `out/` directly (`view-source` / `curl`) with JavaScript disabled:
- [ ] **Non-Empty Body HTML:** `out/index.html` and every `out/services/*/index.html` contain full rendered `<h1>`, `<h2>`, `<p>`, and `<a href>` elements in raw HTML.
- [ ] **Single `<h1>` Rule:** Every route has exactly one `<h1>` matching its primary keyword intent.
- [ ] **Unique Meta & Canonical Tags:** Every route has a unique `<title>` (`50–60` chars), `<meta name="description">` (`140–155` chars), OpenGraph tags, and `<link rel="canonical" href="https://aurexon.tech/...">`.
- [ ] **JSON-LD Validation:** `Organization`, `Service`, and `FAQPage` structured data blocks parse cleanly with zero syntax errors.
- [ ] **Internal Link Integrity:** Zero broken `404` internal links; every `/services/*` route is reachable within 1 click from `/`.
- [ ] **Sitemap & Robots:** `out/sitemap.xml` lists all 14+ static routes; `out/robots.txt` references `https://aurexon.tech/sitemap.xml`.

---

## 3. Form Security & Input Hygiene (`QuoteForm.tsx` & `leadService.ts`)
- [ ] **Client-Side Validation:** Strict validation for required fields (Name, Work Email regex, Phone/WhatsApp format, Selected Services, Project Brief length cap `2,000` chars).
- [ ] **Bot & Spam Protection:** Include a hidden honeypot field (`website_url` / `company_fax`) that silently drops automated bot submissions without triggering external CAPTCHA scripts that hurt TBT.
- [ ] **Environment Variable Hygiene:** Webhook endpoint read exclusively from `process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL` (never hardcode secrets or API keys in client bundles).
- [ ] **Graceful Failure Handling:** If the webhook is unset or returns a network error, display a clear fallback confirmation with direct email/WhatsApp contact details so no lead is lost.
