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
    slug: 'ui-ux-designer',
    title: 'UI/UX Designer',
    department: 'Product & Design',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Design intuitive web platforms, SaaS dashboards, design systems, and user-centered product journeys across web and mobile.',
    requirements: [
      '2+ years designing production websites, SaaS dashboards, or mobile-first experiences in Figma',
      'Strong command of typography, responsive layouts, micro-interactions, and accessibility contrast standards',
      'Clear component handoff, interactive prototyping, and close collaboration with software engineers',
    ],
  },
  {
    index: '02',
    slug: 'java-developer',
    title: 'Java Developer',
    department: 'Backend Engineering',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Build reliable backend services, RESTful APIs, ERP integrations, and scalable workflow automation using Java and Spring Boot.',
    requirements: [
      '2+ years production experience with Core Java (17+), Spring Boot, and REST API architecture',
      'Strong command of PostgreSQL/MySQL query design, authentication, and third-party webhook integrations',
      'Clean object-oriented code discipline, unit testing, and collaborative Git-based delivery',
    ],
  },
];

export const HIRING_PROCESS: readonly HiringStep[] = [
  {
    index: '01',
    title: 'Work & Portfolio Review',
    detail:
      'Send your Figma portfolio, GitHub, or live shipped projects—no generic cover letters required.',
  },
  {
    index: '02',
    title: 'Practical Build or Design Task',
    detail:
      'A focused, real-world exercise (UI/UX flow critique or Java backend problem) aligned with what you would ship here.',
  },
  {
    index: '03',
    title: 'Founder Alignment & Offer',
    detail:
      'Direct conversation on ownership, growth trajectory, and compensation—with fast turnaround within 5 business days.',
  },
];
