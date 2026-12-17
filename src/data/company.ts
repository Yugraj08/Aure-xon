export interface CompanyMetric {
  index: string;
  label: string;
  value: string;
  detail: string;
}

export interface CompanyPrinciple {
  index: string;
  title: string;
  summary: string;
  detail: string;
}

export interface OpenRole {
  index: string;
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export interface HiringStep {
  index: string;
  title: string;
  detail: string;
}

export const ABOUT_METRICS: readonly CompanyMetric[] = [
  {
    index: '01',
    label: 'Core Capabilities',
    value: '7 Pillars',
    detail: 'Acquisition, web engineering, WhatsApp API, ERP & live KPI dashboards under one roof.',
  },
  {
    index: '02',
    label: 'Audit Turnaround',
    value: '72 Hours',
    detail: 'Every engagement starts with a scoped technical & funnel architecture blueprint.',
  },
  {
    index: '03',
    label: 'Delivery Footprint',
    value: '4 Regions',
    detail: 'Headquartered in Vadodara, serving growth-focused teams in IN, AE, UK & US.',
  },
  {
    index: '04',
    label: 'Vendor Silos',
    value: 'Zero',
    detail: 'Ad spend, landing speed, CRM/WhatsApp handoff, and ERP reporting share one source of truth.',
  },
];

export const COMPANY_PRINCIPLES: readonly CompanyPrinciple[] = [
  {
    index: '01',
    title: 'Systems Over Disconnected Campaigns',
    summary: 'Traffic without operational capture leaks revenue.',
    detail:
      'Most businesses hire separate agencies for ads, websites, and software—creating broken attribution and slow lead follow-up. We engineer the entire chain from first ad impression to ERP invoice.',
  },
  {
    index: '02',
    title: 'Performance as a Hard Requirement',
    summary: 'Sub-2-second page loads protect ad ROAS and SEO.',
    detail:
      'Every extra second of mobile load time raises cost-per-click and drops conversion rate. We build lean, static-first and edge-rendered web architectures verified against strict Core Web Vitals.',
  },
  {
    index: '03',
    title: 'Automation That Preserves Human Context',
    summary: 'Official WhatsApp Business API & ERP sync in under 3 seconds.',
    detail:
      'Bots should qualify leads, book appointments, recover abandoned carts, and push structured records into your ERP—without trapping buyers in rigid, frustrating menus.',
  },
  {
    index: '04',
    title: 'Transparent Executive Telemetry',
    summary: 'Live KPIs replace end-of-month spreadsheet decks.',
    detail:
      'Founders should never wait 30 days to learn whether ad spend produced net margin. Our custom dashboards unite ad platforms, WhatsApp pipelines, and ERP ledgers in real time.',
  },
];

export const OPEN_ROLES: readonly OpenRole[] = [
  {
    index: '01',
    slug: 'full-stack-nextjs-engineer',
    title: 'Full-Stack Next.js & TypeScript Engineer',
    department: 'Web & ERP Engineering',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Architect high-speed Next.js marketing platforms, custom ERP portals, and real-time executive KPI dashboards.',
    requirements: [
      '2+ years production experience with Next.js (App Router), React, and strict TypeScript',
      'Strong command of PostgreSQL/REST/webhook integrations and Core Web Vitals optimization',
      'Ability to own features end-to-end from schema design to accessible Tailwind UI',
    ],
  },
  {
    index: '02',
    slug: 'performance-marketing-strategist',
    title: 'Performance Marketing Strategist (Meta & Google)',
    department: 'Growth & Acquisition',
    location: 'Vadodara / Remote (IN)',
    type: 'Full-time',
    summary:
      'Own full-funnel paid acquisition across Meta Ads, Google Search/Shopping, and conversion tracking via CAPI & GTM.',
    requirements: [
      'Proven track record scaling B2B lead-gen or D2C ROAS across Meta and Google Ads',
      'Hands-on fluency with server-side Conversion API (CAPI), GA4, and landing-page CRO',
      'Clear analytical communication directly with founders and creative editors',
    ],
  },
  {
    index: '03',
    slug: 'whatsapp-automation-solutions-engineer',
    title: 'Automation & WhatsApp API Solutions Engineer',
    department: 'Automation & Integrations',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Build official WhatsApp Business API flows, CRM/ERP webhook bridges, and AI-assisted lead qualification pipelines.',
    requirements: [
      'Experience with Node.js/TypeScript APIs, webhooks, and official WhatsApp Cloud API',
      'Familiarity with CRM/ERP data modeling, queue retries, and structured payload validation',
      'Strong debugging discipline for multi-step third-party API integrations',
    ],
  },
  {
    index: '04',
    slug: 'creative-strategist-ugc-editor',
    title: 'Creative Strategist & Performance Video Editor',
    department: 'Branding & Creative',
    location: 'Vadodara / On-site',
    type: 'Full-time',
    summary:
      'Script, direct, and edit high-converting hooks, Reels, and UGC performance creatives backed by ad retention metrics.',
    requirements: [
      'Portfolio of high-retention short-form ad creatives for Meta Reels / YouTube Shorts',
      'Strong sense of typography, pacing, and hook-to-CTA storytelling',
      'Comfort iterating creative angles rapidly based on thumbstop and CPA data',
    ],
  },
];

export const HIRING_PROCESS: readonly HiringStep[] = [
  {
    index: '01',
    title: 'Work & Portfolio Review',
    detail:
      'Send your GitHub, live sites, ad account case studies, or creative reel—no generic cover letters required.',
  },
  {
    index: '02',
    title: 'Practical Build or Audit',
    detail:
      'A focused, real-world problem (code review, funnel audit, or creative breakdown) aligned with what you would ship here.',
  },
  {
    index: '03',
    title: 'Founder Alignment & Offer',
    detail:
      'Direct conversation on ownership, growth trajectory, and compensation—with fast turnaround within 5 business days.',
  },
];
