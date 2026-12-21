export type ServiceSlug =
  | 'performance-marketing'
  | 'social-media-marketing'
  | 'branding-creative'
  | 'website-development'
  | 'whatsapp-bot-for-business'
  | 'erp-management'
  | 'custom-dashboards';

export interface ServiceFaqItem {
  question: string;
  answer: string;
}

export interface ServiceDeliverable {
  title: string;
  detail: string;
}

export interface ServiceProcessStep {
  step: string;
  title: string;
  summary: string;
}

export interface ServiceMetric {
  label: string;
  value: string;
}

export interface ServiceDefinition {
  index: string;
  slug: ServiceSlug;
  href: `/services/${ServiceSlug}`;
  name: string;
  shortTitle: string;
  eyebrow: string;
  headline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  keywords: readonly string[];
  deliverables: readonly ServiceDeliverable[];
  process: readonly ServiceProcessStep[];
  outcomes: readonly ServiceMetric[];
  faqs: readonly ServiceFaqItem[];
  complementarySlugs: readonly [ServiceSlug, ServiceSlug];
  featuredCaseStudySlug: string;
}

export interface KpiItem {
  index: string;
  figure: string;
  label: string;
  detail: string;
}

export interface FeaturedCasePreview {
  index: string;
  sector: string;
  title: string;
  outcome: string;
  serviceSlugs: readonly ServiceSlug[];
}

export interface FeaturedBlogPreview {
  slug: string;
  category: string;
  title: string;
  readTime: string;
  targetServiceHref: `/services/${ServiceSlug}`;
  targetServiceLabel: string;
}

export const SERVICES: readonly ServiceDefinition[] = [
  {
    index: '01',
    slug: 'performance-marketing',
    href: '/services/performance-marketing',
    name: 'Performance Marketing',
    shortTitle: 'Performance Ads',
    eyebrow: '01 · ACQUISITION ENGINE',
    headline: 'Performance marketing & paid acquisition built for measurable margin.',
    summary:
      'Meta Ads, Google Search, Shopping, YouTube, and Google My Business campaigns wired to server-side CAPI tracking and instant lead capture.',
    seoTitle: 'Performance Marketing Agency: Meta, Google Ads | Aurexon',
    seoDescription:
      'Scale qualified leads and D2C ROAS with Meta CAPI, Google Search, Shopping, YouTube & GMB local campaigns built for lower CPA and fast conversion.',
    keywords: [
      'performance marketing agency',
      'Meta ads and Google ads management',
      'Google My Business local lead generation',
      'Facebook and Instagram ads agency India',
      'Google Shopping and YouTube ads',
    ],
    deliverables: [
      {
        title: 'Meta Ads (Facebook & Instagram)',
        detail: 'Full-funnel prospect, retargeting, and dynamic catalog campaigns with Conversions API (CAPI) deduplication.',
      },
      {
        title: 'Google Search, Shopping & YouTube',
        detail: 'High-intent exact-match search capture, Merchant Center feed sculpting, and YouTube demand generation.',
      },
      {
        title: 'Google My Business (GMB) Local Leads',
        detail: 'Map-pack ranking, citation hygiene, call-tracking, and hyperlocal radius bidding for regional dominance.',
      },
      {
        title: 'Server-Side Conversion Tracking & Retargeting',
        detail: 'First-party event pipelines, UTM attribution governance, and cross-channel creative testing sprints.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Signal & Funnel Audit',
        summary: 'Audit historical ad spend, pixel loss, landing speed, and CRM close rates to isolate wasted budget.',
      },
      {
        step: '02',
        title: 'Server-Side Attribution Setup',
        summary: 'Deploy Meta CAPI, Google Enhanced Conversions, and WhatsApp webhook events before scaling spend.',
      },
      {
        step: '03',
        title: 'Weekly Creative & Bid Sprints',
        summary: 'Pair fresh UGC hooks with granular audience bidding and daily ROAS/CPL threshold guardrails.',
      },
    ],
    outcomes: [
      { label: 'Event Match Quality', value: '9.1 / 10' },
      { label: 'Target CPA Reduction', value: '28% – 42%' },
      { label: 'Attribution Window', value: 'Real-Time' },
    ],
    faqs: [
      {
        question: 'How do Meta CAPI and server-side tracking reduce cost per lead?',
        answer:
          'Browser pixels lose 20% to 35% of conversion signals due to iOS privacy limits and ad blockers. Server-side Meta Conversions API sends verified CRM and WhatsApp lead events directly back to Meta, allowing the bidding algorithm to optimize for buyers rather than low-intent clicks.',
      },
      {
        question: 'When should a business combine Google Search Ads with Meta Ads?',
        answer:
          'Google Search captures existing high-intent buyers actively searching for your service, while Meta creates demand and retargets visitors visually. Running both shares intent data so cold Meta traffic is captured on branded search and search visitors convert via social proof retargeting.',
      },
      {
        question: 'How do you optimize Google My Business for high-intent local enquiries?',
        answer:
          'We align primary and secondary GMB categories, structure localized service catalogs, enforce weekly geo-tagged updates and review velocity workflows, and connect GMB click-to-call and messaging directly to tracked lead pipelines.',
      },
      {
        question: 'How do you test ad creatives without wasting budget?',
        answer:
          'We isolate opening 3-second hooks, core offers, and CTA formats in structured testing batches—scaling winners strictly against verified CRM/WhatsApp lead quality rather than vanity clicks.',
      },
      {
        question: 'Can you integrate paid lead forms directly into WhatsApp or our CRM?',
        answer:
          'Yes. Every Meta Lead Form, Google Search call/form, and landing page submission triggers instant WhatsApp qualification and syncs UTM attribution into your CRM or ERP.',
      },
      {
        question: 'What reporting cadence do clients receive for Meta and Google Ads?',
        answer:
          'Beyond weekly optimization notes, you get live access to blended ROAS, CPA, and pipeline conversion telemetry rather than static end-of-month PDFs.',
      },
      {
        question: 'What minimum monthly ad budget works best with Aurexon?',
        answer:
          'We structure campaigns efficiently for growth-stage SMEs and scaling D2C brands alike, ensuring tracking hygiene and landing conversion speed are fixed before scaling daily spend.',
      },
    ],
    complementarySlugs: ['website-development', 'branding-creative'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
  },
  {
    index: '02',
    slug: 'social-media-marketing',
    href: '/services/social-media-marketing',
    name: 'Social Media Marketing',
    shortTitle: 'Social & Demand',
    eyebrow: '02 · ORGANIC AUTHORITY',
    headline: 'Social media marketing for LinkedIn, Instagram Reels & brand demand.',
    summary:
      'End-to-end monthly social management, executive LinkedIn B2B positioning, Instagram Reels production systems, and creator partnerships.',
    seoTitle: 'Social Media Marketing: Reels & LinkedIn B2B | Aurexon',
    seoDescription:
      'End-to-end social media management, B2B LinkedIn authority, Instagram Reels strategy, content calendars, and creator collabs for inbound sales.',
    keywords: [
      'social media marketing agency',
      'Instagram Reels marketing strategy',
      'B2B LinkedIn content management',
      'social media management and content calendar',
      'influencer marketing agency',
    ],
    deliverables: [
      {
        title: 'LinkedIn B2B Executive Marketing',
        detail: 'Founder ghostwriting, carousel playbooks, and decision-maker outreach sequences built for enterprise trust.',
      },
      {
        title: 'Instagram & Facebook Growth Systems',
        detail: 'Editorial grid direction, Reels hooks, story conversion sequences, and DM keyword triggers.',
      },
      {
        title: 'Short-Form Reels Strategy & Calendars',
        detail: 'Monthly scripting, retention pacing, motion typography templates, and batch shooting briefs.',
      },
      {
        title: 'Community & Influencer Collaborations',
        detail: 'Creator vetting, whitelisting rights negotiation, and measurable promo-code or UTM attribution.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Voice & Pillar Architecture',
        summary: 'Define 4 core content pillars aligned with buyer objections, product proof, and category authority.',
      },
      {
        step: '02',
        title: '30-Day Production Calendar',
        summary: 'Batch script hooks, design carousels, and approve monthly publishing queues in one review cycle.',
      },
      {
        step: '03',
        title: 'DM & Inbound Pipeline Routing',
        summary: 'Convert engagement spikes into qualified profile visits, WhatsApp conversations, and discovery calls.',
      },
    ],
    outcomes: [
      { label: 'Publishing Cadence', value: '16–24 / mo' },
      { label: 'Hook Retention Target', value: '> 38% 3s' },
      { label: 'Inbound Channel Focus', value: 'LI + IG' },
    ],
    faqs: [
      {
        question: 'How do short-form Reels and LinkedIn content drive inbound sales?',
        answer:
          'Reels expand top-of-funnel discovery among problem-aware audiences, while LinkedIn builds authority with founders and procurement leads. Each post funnels attention into clear DM triggers, case-study links, or WhatsApp consultation flows.',
      },
      {
        question: 'What is included in end-to-end monthly social media management?',
        answer:
          'Every retainer covers strategy, monthly content calendars, copywriting, carousel and static design, Reels editing guidelines, scheduled publishing, community response playbooks, and monthly attribution reporting.',
      },
      {
        question: 'How do you measure ROI from organic social and influencer collabs?',
        answer:
          'Beyond reach and saves, we track profile-to-site UTM clicks, branded search lift, DM-to-lead conversion rates, creator discount usage, and top-performing organic hooks promoted directly into paid Meta ads.',
      },
      {
        question: 'Do you handle founder ghostwriting on LinkedIn?',
        answer:
          'Yes. We interview founders briefly each month and transform operational insights, client wins, and industry breakdowns into high-authority LinkedIn posts and carousels.',
      },
      {
        question: 'How many Reels and posts are typically shipped per month?',
        answer:
          'Most retainers ship 16 to 24 coordinated assets per month across LinkedIn, Instagram Reels, carousels, and story conversion sequences.',
      },
      {
        question: 'Can top-performing organic Reels be boosted into paid Meta campaigns?',
        answer:
          'Yes. Organic Reels with strong 3-second retention and save rates are promoted directly into Meta Ads Manager as proven top-of-funnel winners.',
      },
      {
        question: 'Do we review and approve the content calendar before publishing?',
        answer:
          'Yes. Every 30-day calendar, script batch, and visual carousel is reviewed and approved in one streamlined cycle ahead of scheduled publishing.',
      },
    ],
    complementarySlugs: ['branding-creative', 'performance-marketing'],
    featuredCaseStudySlug: 'b2b-linkedin-and-whatsapp-pipeline',
  },
  {
    index: '03',
    slug: 'branding-creative',
    href: '/services/branding-creative',
    name: 'Branding & Creative',
    shortTitle: 'Brand & UGC',
    eyebrow: '03 · VISUAL POSITIONING',
    headline: 'Branding & creative systems engineered for identity and lower CPA.',
    summary:
      'Category-defining visual guidelines, conversion copy frameworks, high-converting static ads, and UGC video creative built for performance.',
    seoTitle: 'Branding & Creative Studio | UGC Ad Creatives | Aurexon',
    seoDescription:
      'Complete brand identity systems, UGC ad creative production, static and video ad testing, and conversion messaging frameworks that lift ROAS and trust.',
    keywords: [
      'branding and creative agency',
      'UGC ad creative production',
      'high-converting static and video ad creatives',
      'brand identity and messaging framework',
      'visual brand guidelines studio',
    ],
    deliverables: [
      {
        title: 'Brand Identity & Positioning',
        detail: 'Logomarks, typography hierarchy, color systems, and architectural visual guidelines built for digital scale.',
      },
      {
        title: 'Static & UGC Ad Creatives',
        detail: 'Modular 3-second visual hooks, native creator scripts, comparison statics, and offer-led motion variations.',
      },
      {
        title: 'Copy & Messaging Frameworks',
        detail: 'Value proposition matrices, objection-busting headlines, and landing page wireframes grounded in buyer research.',
      },
      {
        title: 'Design System & Packaging Guidelines',
        detail: 'Reusable Figma tokens, social templates, pitch decks, and print/digital brand books.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Market & Competitor Teardown',
        summary: 'Map category visual clichés so your brand occupies distinct, high-trust territory.',
      },
      {
        step: '02',
        title: 'Identity & Messaging Build',
        summary: 'Craft the core visual mark, typographic voice, and conversion narrative across web and ads.',
      },
      {
        step: '03',
        title: 'Creative Testing Matrix',
        summary: 'Ship multi-angle ad packs with modular hooks, bodies, and CTAs ready for live media testing.',
      },
    ],
    outcomes: [
      { label: 'Creative Hook Variants', value: '12+ / batch' },
      { label: 'CTR Lift Benchmark', value: '1.8x – 2.4x' },
      { label: 'Design Handoff', value: 'Figma + SVG' },
    ],
    faqs: [
      {
        question: 'Why do custom UGC and hook-tested creatives lower Meta/Google CPA?',
        answer:
          'Modern ad algorithms target buyers primarily through creative engagement signals. Testing 3 distinct opening hooks against clear product proof raises thumb-stop ratio and click-through rate, lowering CPMs and cost per acquisition.',
      },
      {
        question: 'What deliverables are included in a complete brand identity system?',
        answer:
          'You receive vector logo lockups, color and contrast tokens, primary and display typography pairings, brand voice rules, social and ad templates, and a comprehensive digital brand guideline book.',
      },
      {
        question: 'How do messaging frameworks improve landing page conversion rates?',
        answer:
          'Instead of vague slogans, structured messaging puts the buyer problem, architectural proof, deliverables, and risk reversal above the fold—matching the exact promise made in your ads.',
      },
      {
        question: 'Do you design static ad packs as well as short-form video creatives?',
        answer:
          'Yes. Every creative sprint can combine comparison statics, offer-led carousel graphics, and UGC/founder video hooks formatted for Meta, LinkedIn, and YouTube.',
      },
      {
        question: 'Will we receive editable Figma files and vector brand assets?',
        answer:
          'Yes. You receive full ownership of SVG logos, Figma component tokens, typography rules, social templates, and ad creative source files.',
      },
      {
        question: 'Can Aurexon refresh an existing brand without losing customer recognition?',
        answer:
          'Yes. We evolve typography, color contrast, visual hierarchy, and messaging clarity while preserving recognizable equity from your existing mark.',
      },
      {
        question: 'How fast can a creative testing batch go live for paid ads?',
        answer:
          'Once positioning is locked, a 12-variant creative hook batch typically moves from brief to ad-ready export within 7 to 10 business days.',
      },
    ],
    complementarySlugs: ['performance-marketing', 'website-development'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
  },
  {
    index: '04',
    slug: 'website-development',
    href: '/services/website-development',
    name: 'Website Development',
    shortTitle: 'Web Engineering',
    eyebrow: '04 · DIGITAL FLAGSHIP',
    headline: 'Website development for businesses and e-commerce',
    summary:
      'Custom Next.js business platforms, high-converting landing pages, and Shopify or WooCommerce stores engineered for SEO, AEO, Core Web Vitals, and conversion.',
    seoTitle: 'Custom Website Development & Shopify Agency | Aurexon',
    seoDescription:
      'Fast SEO-optimized custom websites, Next.js static builds, Shopify & WooCommerce stores, and high-converting landing pages built in Vadodara, India.',
    keywords: [
      'custom website development agency',
      'Shopify and WooCommerce store development',
      'high-converting landing page design',
      'fast SEO-optimized web development',
      'web development company in Vadodara India',
    ],
    deliverables: [
      {
        title: 'Custom Business Websites (Next.js)',
        detail: 'Pre-rendered static HTML architecture, zero layout shift, structured JSON-LD schema, and bespoke dark/light UI.',
      },
      {
        title: 'High-Converting Landing Pages',
        detail: 'Message-matched paid traffic destinations engineered for sub-second mobile LCP and frictionless lead capture.',
      },
      {
        title: 'Shopify & WooCommerce Stores',
        detail: 'Custom storefront themes, bundle upsells, COD/UPI checkout optimization, and WhatsApp cart triggers.',
      },
      {
        title: 'Speed, Mobile SEO, AEO & GEO',
        detail: 'Technical crawl hygiene, FAQ/Service schema, AI Answer Engine readability, and local regional SEO landing pages.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Information Architecture & SEO Map',
        summary: 'Structure every URL, heading hierarchy, internal link pathway, and schema block before coding.',
      },
      {
        step: '02',
        title: 'Performance-First Engineering',
        summary: 'Build with strict TypeScript, static HTML rendering, compressed WebP imagery, and zero render-blocking scripts.',
      },
      {
        step: '03',
        title: 'CWV Audit & CRM Integration',
        summary: 'Verify LCP, TBT, CLS, analytics tags, and direct form/WhatsApp webhook sync before launch.',
      },
    ],
    outcomes: [
      { label: 'Target LCP', value: '< 1.8 sec' },
      { label: 'Layout Shift (CLS)', value: '0.00' },
      { label: 'HTML Crawlability', value: '100% SSR/SSG' },
    ],
    faqs: [
      {
        question: 'Why do Core Web Vitals (LCP, TBT, CLS) directly impact Google rankings and ad ROAS?',
        answer:
          'Google uses Core Web Vitals as an organic ranking signal and factors landing page experience into Quality Score. Every second of mobile delay drops conversion rate sharply, meaning faster pages directly reduce both CPC and wasted ad clicks.',
      },
      {
        question: 'When should a business choose a custom-coded website vs. Shopify or WooCommerce?',
        answer:
          'Choose custom Next.js engineering for B2B authority sites, lead-gen funnels, and bespoke web portals requiring top speed and SEO control. Choose Shopify or WooCommerce when managing multi-SKU D2C catalogs, shipping rules, and native payment gateways.',
      },
      {
        question: 'How long does it take to build and launch an SEO-ready website?',
        answer:
          'Focused high-converting landing pages ship in 10 to 14 days, while complete multi-route corporate architectures or custom e-commerce storefronts typically launch within 3 to 5 weeks.',
      },
      {
        question: 'Are Aurexon websites optimized for AI search and Answer Engine Optimization (AEO)?',
        answer:
          'Yes. We ship pre-rendered HTML, structured JSON-LD schema (Service, FAQPage, Organization, BreadcrumbList), llms.txt, and clean semantic headings so both Google and AI engines parse every page accurately.',
      },
      {
        question: 'Can you integrate WhatsApp widgets, CRMs, and ERP webhooks into our site?',
        answer:
          'Yes. Every form, checkout event, and Click-to-WhatsApp trigger connects straight into your CRM, WhatsApp Cloud API bot, and ERP backend.',
      },
      {
        question: 'Do you support Shopify and WooCommerce speed optimization as well?',
        answer:
          'Yes. We strip render-blocking apps, optimize Liquid/theme assets, compress media, and streamline COD/UPI checkouts to lift mobile conversion rates.',
      },
      {
        question: 'Who owns the source code and hosting after launch?',
        answer:
          'Your company retains 100% ownership of the Git repository, domain, Vercel/cloud hosting, and all design assets.',
      },
    ],
    complementarySlugs: ['performance-marketing', 'whatsapp-bot-for-business'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
  },
  {
    index: '05',
    slug: 'whatsapp-bot-for-business',
    href: '/services/whatsapp-bot-for-business',
    name: 'WhatsApp Bot for Business',
    shortTitle: 'WhatsApp API',
    eyebrow: '05 · CONVERSATIONAL AUTOMATION',
    headline: 'Official WhatsApp Business API bots that qualify, book & sync 24/7.',
    summary:
      'Eliminate slow manual follow-ups with automated lead qualification, instant appointment booking, cart recovery, and ERP webhook sync.',
    seoTitle: 'WhatsApp Bot for Business & API Integration | Aurexon',
    seoDescription:
      'Automate lead qualification, appointment booking, abandoned cart recovery, and CRM/ERP webhook sync with official WhatsApp Business API bot engineering.',
    keywords: [
      'WhatsApp bot for business',
      'WhatsApp Business API integration',
      'custom WhatsApp chatbot development',
      'automated WhatsApp lead generation',
      'WhatsApp CRM and ERP automation',
    ],
    deliverables: [
      {
        title: 'Official WhatsApp Business API Setup',
        detail: 'Meta Business verification, green-tick readiness, approved template workflows, and compliant opt-in governance.',
      },
      {
        title: 'Automated Lead Qualification Flows',
        detail: 'Instant Click-to-WhatsApp ad responses capturing budget, service scope, location, and timeline in under 60 seconds.',
      },
      {
        title: 'Appointment Booking & Cart Recovery',
        detail: 'Calendar slot confirmations, automated reminders, and multi-step Shopify/WooCommerce abandoned cart nudges.',
      },
      {
        title: 'CRM & ERP Webhook Sync',
        detail: 'Two-way API integration pushing qualified transcripts, order updates, and invoices directly into your ERP.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Conversation & Routing Blueprint',
        summary: 'Map buyer decision trees, escalation triggers to human sales reps, and multilingual prompt logic.',
      },
      {
        step: '02',
        title: 'API & Template Engineering',
        summary: 'Connect Meta Cloud API webhooks, interactive list/button payloads, and verified utility templates.',
      },
      {
        step: '03',
        title: 'CRM / ERP Sync & Live QA',
        summary: 'Test edge-case inputs, fallback handoffs, and real-time record creation inside your backend systems.',
      },
    ],
    outcomes: [
      { label: 'First Response Speed', value: '< 3 sec' },
      { label: 'Cart Recovery Lift', value: '18% – 27%' },
      { label: 'Lead Sync Accuracy', value: '100% API' },
    ],
    faqs: [
      {
        question: 'How does an official WhatsApp Business API bot differ from the free WhatsApp Business app?',
        answer:
          'The free app is tied to one phone, allows only basic away messages, and risks bans during high-volume broadcasts. The official WhatsApp Business API runs on cloud servers with multi-agent inboxes, interactive buttons, webhook integrations, and Meta-compliant automation.',
      },
      {
        question: 'Can a WhatsApp bot qualify leads, book calls, and sync directly into our ERP?',
        answer:
          'Yes. Our API workflows ask structured qualification questions, check live calendar availability or product stock, and immediately create a tagged lead, quotation, or ticket inside your CRM or custom ERP via webhooks.',
      },
      {
        question: 'How does WhatsApp automation recover abandoned e-commerce carts?',
        answer:
          'When a shopper drops off at checkout, your store webhook triggers a timed WhatsApp reminder containing their cart summary, COD/UPI quick-checkout link, and instant FAQ support—typically recovering 18% to 27% of lost carts.',
      },
      {
        question: 'Can human sales reps jump into a WhatsApp conversation anytime?',
        answer:
          'Yes. Once the bot qualifies budget, location, and intent, it routes the thread with full context into a shared multi-agent inbox for seamless human handoff.',
      },
      {
        question: 'Do you handle Meta Business verification and green-tick readiness?',
        answer:
          'Yes. We guide Meta Business Manager verification, Cloud API phone provisioning, and utility/marketing template approvals end-to-end.',
      },
      {
        question: 'Can the WhatsApp bot send automated order confirmations and GST invoices?',
        answer:
          'Yes. Connected to your store or ERP webhook, the bot automatically dispatches order confirmations, tracking links, and PDF invoices on WhatsApp.',
      },
      {
        question: 'How fast does the WhatsApp bot respond to incoming leads?',
        answer:
          'Cloud API webhooks respond in under 3 seconds 24/7, ensuring zero lead decay from late-night or weekend ad clicks.',
      },
    ],
    complementarySlugs: ['erp-management', 'custom-dashboards'],
    featuredCaseStudySlug: 'b2b-linkedin-and-whatsapp-pipeline',
  },
  {
    index: '06',
    slug: 'erp-management',
    href: '/services/erp-management',
    name: 'ERP Management',
    shortTitle: 'ERP Systems',
    eyebrow: '06 · OPERATIONS BACKBONE',
    headline: 'Replace fragmented spreadsheets with unified ERP operations.',
    summary:
      'Custom ERP setup and management uniting inventory, GST/tax billing, HR workflows, website orders, and WhatsApp leads under strict role access.',
    seoTitle: 'Custom ERP Development & Management Services | Aurexon',
    seoDescription:
      'Custom ERP setup and management for SMEs: inventory, billing, HR modules, website & WhatsApp lead-to-ERP sync, data migration, and staff onboarding.',
    keywords: [
      'ERP implementation and management services',
      'custom ERP development for SMEs',
      'inventory and billing ERP automation',
      'website and WhatsApp to ERP integration',
    ],
    deliverables: [
      {
        title: 'Custom ERP Setup & Architecture',
        detail: 'Tailored ERPNext/Odoo or bespoke cloud ERP modules configured around your exact operational SOPs.',
      },
      {
        title: 'Inventory, Billing & HR Modules',
        detail: 'Real-time multi-warehouse stock ledgers, automated invoicing, purchase orders, payroll, and attendance tracking.',
      },
      {
        title: 'Website & WhatsApp Lead-to-ERP Sync',
        detail: 'Zero manual re-entry: online orders, quote requests, and WhatsApp leads flow straight into sales pipelines.',
      },
      {
        title: 'Role Permissions & Team Onboarding',
        detail: 'Department-level approval gates, audit logs, clean spreadsheet migration, and hands-on staff training.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Workflow & Bottleneck Mapping',
        summary: 'Shadow finance, warehouse, and sales teams to eliminate duplicate spreadsheet entry and approval delays.',
      },
      {
        step: '02',
        title: 'Data Cleansing & Module Build',
        summary: 'Sanitize legacy SKU, vendor, and ledger sheets before configuring automated tax, stock, and CRM rules.',
      },
      {
        step: '03',
        title: 'API Sync & Staff Rollout',
        summary: 'Connect web/WhatsApp webhooks, enforce role-based access, and run department training sprints.',
      },
    ],
    outcomes: [
      { label: 'Manual Entry Saved', value: '18+ hrs/wk' },
      { label: 'Stock Visibility', value: 'Multi-Site Live' },
      { label: 'Access Governance', value: 'RBAC + Logs' },
    ],
    faqs: [
      {
        question: 'When should a growing company replace Excel spreadsheets with a custom ERP?',
        answer:
          'Once multiple teams edit disconnected sheets for stock, quotations, and invoices—causing stockouts, delayed billing, or lost leads—an ERP becomes essential to enforce a single source of truth.',
      },
      {
        question: 'Can our website orders, Shopify store, and WhatsApp leads sync automatically into our ERP?',
        answer:
          'Yes. We build bidirectional API connectors so every website enquiry, e-commerce order, and qualified WhatsApp conversation generates an ERP lead, sales order, and inventory reservation automatically.',
      },
      {
        question: 'How do you handle data migration and staff training during ERP rollout?',
        answer:
          'We clean and validate legacy CSV/Excel masters in staging first, run parallel verification before cutover, and deliver role-specific SOP videos and live onboarding sessions for your operations team.',
      },
      {
        question: 'Do you build on ERPNext/Odoo or custom cloud ERP architectures?',
        answer:
          'We recommend the best fit for your workflow complexity—deploying tailored ERPNext/Odoo stacks or bespoke Next.js + PostgreSQL operational portals when custom rules demand it.',
      },
      {
        question: 'Can department heads have strict approval gates and role permissions?',
        answer:
          'Yes. Granular RBAC ensures warehouse staff, sales reps, finance controllers, and founders only view and approve actions relevant to their role, backed by audit logs.',
      },
      {
        question: 'Does the ERP support multi-warehouse inventory and GST billing?',
        answer:
          'Yes. Stock transfers, reorder thresholds, purchase orders, vendor ledgers, and tax-compliant invoicing are tracked in real time across locations.',
      },
      {
        question: 'How long does a typical SME ERP implementation take?',
        answer:
          'Core inventory, billing, and web/WhatsApp lead sync modules typically go live in 4 to 6 weeks via phased weekly rollouts.',
      },
    ],
    complementarySlugs: ['custom-dashboards', 'whatsapp-bot-for-business'],
    featuredCaseStudySlug: 'sme-spreadsheet-to-erp-unification',
  },
  {
    index: '07',
    slug: 'custom-dashboards',
    href: '/services/custom-dashboards',
    name: 'Custom Dashboards',
    shortTitle: 'BI Dashboards',
    eyebrow: '07 · EXECUTIVE INTELLIGENCE',
    headline: 'Custom KPI dashboards & BI portals built for decisive leadership.',
    summary:
      'Consolidate Meta Ads, Google Ads, CRM pipelines, inventory velocity, and financial cashflow into one role-secured real-time portal.',
    seoTitle: 'Custom Dashboard Development & BI KPI Portals | Aurexon',
    seoDescription:
      'Real-time executive KPI dashboards, multi-channel ROAS portals, sales pipeline tracking, and ERP inventory/cashflow views with role-based access control.',
    keywords: [
      'custom dashboard development',
      'real-time business intelligence dashboard',
      'executive KPI and sales pipeline portal',
      'multi-channel marketing ROAS dashboard',
    ],
    deliverables: [
      {
        title: 'Executive KPI & Cashflow Portals',
        detail: 'Daily margin, receivables, burn, and unit-economics snapshots tailored for founders and finance leads.',
      },
      {
        title: 'Multi-Channel ROAS & Funnel Analytics',
        detail: 'Blended Meta Ads, Google Ads, GA4, and closed-won CRM revenue in one unified attribution ledger.',
      },
      {
        title: 'Sales Pipeline & Rep Velocity Views',
        detail: 'Stage aging, WhatsApp response SLAs, follow-up compliance, and deal-size forecasting.',
      },
      {
        title: 'Role-Based Access & Automated Alerts',
        detail: 'Granular department views, scheduled WhatsApp/email digest alerts, and threshold anomaly flags.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Metric & Data Source Inventory',
        summary: 'Define the exact north-star KPIs and map API connectors across ads, stores, CRMs, and ERPs.',
      },
      {
        step: '02',
        title: 'ETL Pipeline & Warehouse Modeling',
        summary: 'Normalize currencies, SKU IDs, and UTM parameters so every department reads identical numbers.',
      },
      {
        step: '03',
        title: 'Portal Build & RBAC Hardening',
        summary: 'Ship responsive, fast-loading interactive views secured by strict role permissions and audit trails.',
      },
    ],
    outcomes: [
      { label: 'Reporting Latency', value: 'Live / 15m' },
      { label: 'Connected Sources', value: 'Ads + ERP + CRM' },
      { label: 'Security Model', value: 'Scoped RBAC' },
    ],
    faqs: [
      {
        question: 'Can a custom dashboard unify live data from Meta Ads, Google Ads, CRM, and ERP?',
        answer:
          'Yes. We build automated data pipelines that pull ad spend and clicks alongside actual CRM deal stages and ERP net revenue, giving you true blended ROAS rather than inflated platform-reported numbers.',
      },
      {
        question: 'How do role-based access permissions protect sensitive financial data?',
        answer:
          'Each user authenticates into scoped views: marketing managers see campaign CPA and creative metrics, sales leads see pipeline velocity, and only founders or finance controllers access gross margins and cashflow.',
      },
      {
        question: 'Why replace manual weekly spreadsheet reports with real-time dashboards?',
        answer:
          'Manual Monday spreadsheets are outdated before the meeting starts and prone to copy-paste errors. Real-time dashboards surface ad fatigue, stockouts, or pipeline drops immediately so you act the same day.',
      },
      {
        question: 'Can dashboards trigger automated WhatsApp or email alerts on anomalies?',
        answer:
          'Yes. We configure threshold alerts—such as CPA spikes, low warehouse stock, or overdue receivables—plus daily executive morning digests.',
      },
      {
        question: 'How often does data refresh inside an Aurexon BI portal?',
        answer:
          'Depending on your source APIs, webhooks stream in real time while ad-platform and ledger syncs refresh every 15 minutes.',
      },
      {
        question: 'Can we track sales rep response SLAs and follow-up velocity?',
        answer:
          'Yes. Dashboards surface stage aging, WhatsApp first-reply times, follow-up compliance, and weighted revenue forecasts by rep.',
      },
      {
        question: 'Do we need an existing data warehouse before building a custom dashboard?',
        answer:
          'No. We design and deploy the ETL pipelines and normalized database layer alongside the frontend portal.',
      },
    ],
    complementarySlugs: ['erp-management', 'performance-marketing'],
    featuredCaseStudySlug: 'sme-spreadsheet-to-erp-unification',
  },
];

export function getServiceBySlug(slug: ServiceSlug): ServiceDefinition {
  const found = SERVICES.find((service) => service.slug === slug);
  if (!found) {
    throw new Error(`Unknown service slug: ${slug}`);
  }
  return found;
}

export const HOME_KPIS: readonly KpiItem[] = [
  {
    index: '01',
    figure: '7 Pillars',
    label: 'Unified Architecture',
    detail: 'Acquisition, Web, WhatsApp API & ERP under one engineering roof',
  },
  {
    index: '02',
    figure: '< 1.8s',
    label: 'Target Mobile LCP',
    detail: 'Pre-rendered static HTML engineered for Google & paid ad Quality Score',
  },
  {
    index: '03',
    figure: '< 3 sec',
    label: 'WhatsApp Lead Response',
    detail: 'Automated 24/7 qualification, booking & direct ERP webhook sync',
  },
  {
    index: '04',
    figure: '0.00',
    label: 'Layout Shift Standard',
    detail: 'Strict Core Web Vitals budgets verified across every route',
  },
];

export const HOME_CASE_PREVIEWS: readonly FeaturedCasePreview[] = [
  {
    index: '01',
    sector: 'D2C Lifestyle & Apparel · India',
    title: 'Sub-2s Storefront + Meta CAPI + WhatsApp Cart Recovery',
    outcome: '3.4x blended ROAS and 24% abandoned cart recovery after unifying creative testing, fast checkout, and automated WhatsApp follow-ups.',
    serviceSlugs: ['performance-marketing', 'website-development', 'whatsapp-bot-for-business'],
  },
  {
    index: '02',
    sector: 'Industrial B2B Manufacturing · Gujarat',
    title: 'Excel-to-ERP Migration + Live Executive KPI Portal',
    outcome: 'Eliminated 20+ hours/week of manual reconciliation by syncing website quotes and WhatsApp enquiries straight into inventory & billing ERP.',
    serviceSlugs: ['erp-management', 'custom-dashboards', 'whatsapp-bot-for-business'],
  },
  {
    index: '03',
    sector: 'Enterprise SaaS & Services · Global',
    title: 'LinkedIn Executive Demand + Conversion Identity Redesign',
    outcome: '2.1x qualified inbound demo volume within 90 days through founder positioning, UGC proof assets, and bespoke landing engineering.',
    serviceSlugs: ['social-media-marketing', 'branding-creative', 'website-development'],
  },
];

export const HOME_BLOG_PREVIEWS: readonly FeaturedBlogPreview[] = [
  {
    slug: 'whatsapp-business-api-vs-app-2026',
    category: 'Automation',
    title: 'WhatsApp Business App vs. Official WhatsApp API Bot: Which Does Your Business Need?',
    readTime: '6 min read',
    targetServiceHref: '/services/whatsapp-bot-for-business',
    targetServiceLabel: 'WhatsApp Bot for Business',
  },
  {
    slug: 'page-speed-core-web-vitals-ad-roas',
    category: 'Web Engineering',
    title: 'How Sub-2-Second Page Speed Lowers Meta & Google Ad Costs',
    readTime: '5 min read',
    targetServiceHref: '/services/website-development',
    targetServiceLabel: 'Website Development',
  },
  {
    slug: 'signs-business-needs-custom-erp',
    category: 'Operations',
    title: '5 Signs Your Business Has Outgrown Spreadsheets and Needs Custom ERP Management',
    readTime: '7 min read',
    targetServiceHref: '/services/erp-management',
    targetServiceLabel: 'ERP Management',
  },
  {
    slug: 'ugc-creatives-and-social-funnels',
    category: 'Creative & Growth',
    title: 'Why Scroll-Stopping UGC Creatives & Reels Outperform Generic Agency Ads',
    readTime: '5 min read',
    targetServiceHref: '/services/branding-creative',
    targetServiceLabel: 'Branding & Creative',
  },
];

export const HOME_FAQS: readonly ServiceFaqItem[] = [
  {
    question: 'Why hire one unified partner instead of separate marketing, web, and ERP agencies?',
    answer:
      'When separate vendors own your ads, website, and software, leads drop between disconnected tools and nobody owns true revenue attribution. Aurexon connects creative, landing pages, WhatsApp API automation, ERP workflows, and live KPI dashboards into one accountable revenue pipeline.',
  },
  {
    question: 'Do you work with both D2C e-commerce brands and B2B enterprises?',
    answer:
      'Yes. For D2C brands we combine UGC creative production, Meta/Google Shopping, fast Shopify or custom storefronts, and WhatsApp cart recovery. For B2B firms and growing SMEs we engineer LinkedIn demand, high-trust web portals, WhatsApp lead qualification, custom ERPs, and executive BI dashboards.',
  },
  {
    question: 'How quickly can Aurexon audit our current stack and start implementation?',
    answer:
      'Every engagement starts with a scoped technical and growth audit delivered within 72 hours of your quote request. Single-pillar deployments (such as a WhatsApp Business API bot or performance landing page) go live in 10 to 14 days, while full multi-system builds ship in phased weekly sprints.',
  },
  {
    question: 'Can we start with just one service like Website Development or WhatsApp API?',
    answer:
      'Yes. Every pillar—Performance Marketing, Social Media, Branding, Web Engineering, WhatsApp Bot, ERP Management, or Custom Dashboards—can be deployed independently and connected to other systems later.',
  },
  {
    question: 'How does Aurexon ensure sub-2-second page loads and Core Web Vitals compliance?',
    answer:
      'We engineer static-first Next.js builds with compressed media, zero render-blocking bloat, strict TypeScript, and clean layout geometry—targeting sub-1.8s mobile LCP and 0.00 layout shift.',
  },
  {
    question: 'Do we keep full ownership of our ad accounts, code, domains, and WhatsApp number?',
    answer:
      'Yes. 100% of your domains, Git repositories, Meta/Google ad accounts, Cloud API numbers, and ERP data remain under your company ownership at all times.',
  },
  {
    question: 'Which regions and time zones does Aurexon Technologies support?',
    answer:
      'Headquartered in Vadodara, India, we actively partner with B2B and D2C teams across India, the UAE, the United Kingdom, and North America.',
  },
];
