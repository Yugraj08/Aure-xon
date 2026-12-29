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
    slug: 'website-development',
    href: '/services/website-development',
    name: 'Website Development',
    shortTitle: 'Custom Web, Software & APIs',
    eyebrow: '01 · SOFTWARE & WEB ENGINEERING',
    headline: 'Custom Website & Web Application Development',
    summary:
      'Business websites, custom web applications, custom software engineering, and backend REST APIs built in Vadodara with clean data models, authentication, safe retries, and technical SEO.',
    seoTitle: 'Website Development Company in Vadodara | Aurexon',
    seoDescription:
      'Custom website and web application development in Vadodara paired with custom software discovery, backend REST APIs, authentication, data models and technical SEO.',
    keywords: [
      'website development company in Vadodara',
      'custom web application development Vadodara',
      'custom software development company',
      'backend REST API development',
      'Next.js and Shopify development India',
    ],
    deliverables: [
      {
        title: 'Custom Business Websites & Web Applications',
        detail:
          'Responsive TypeScript and Next.js websites, client portals, and custom web apps engineered for crawlability, accessibility, and clean search structure.',
      },
      {
        title: 'Custom Software Discovery & Architecture',
        detail:
          'Functional requirements mapping, relational database modeling, user role workflows, and phased build planning for tailor-made business software.',
      },
      {
        title: 'Backend & REST API Development',
        detail:
          'Documented REST APIs, token and session authentication, third-party system integrations, structured logging, and idempotent retry handling.',
      },
      {
        title: 'Testing, E-Commerce & Technical SEO Foundations',
        detail:
          'Automated input and API contract verification, custom Shopify/WooCommerce integrations, semantic JSON-LD schema, and clean mobile layouts.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Discovery & Data Architecture',
        summary:
          'Define functional requirements, database entities, API boundaries, authentication rules, and SEO route hierarchy before coding.',
      },
      {
        step: '02',
        title: 'Application & Backend API Engineering',
        summary:
          'Build accessible frontend interfaces alongside authenticated REST APIs, system integrations, and safe retry queues.',
      },
      {
        step: '03',
        title: 'Testing, Verification & Repository Handover',
        summary:
          'Run type checks, integration tests, mobile layout QA, and semantic verification before releasing into your owned repository.',
      },
    ],
    outcomes: [
      { label: 'Core Scope', value: 'Web Apps + REST APIs' },
      { label: 'Engineering Rigor', value: 'Auth + Retries + Tests' },
      { label: 'Repository Control', value: '100% Client Owned' },
    ],
    faqs: [
      {
        question: 'Does Aurexon build both business websites and custom backend web applications?',
        answer:
          'Yes. From our Vadodara office we engineer fast static/SSR business websites as well as full-stack custom software applications complete with databases, REST APIs, authentication, and internal or customer-facing portals.',
      },
      {
        question: 'What is included in your backend and REST API engineering?',
        answer:
          'We design normalized data models, documented REST endpoints, input validation schemas, authentication and role-based access checks, third-party integrations, safe idempotent retries, and automated tests.',
      },
      {
        question: 'How do you scope a custom software project before development starts?',
        answer:
          'Every custom software build begins with a discovery phase mapping user roles, edge cases, existing spreadsheets or tools, API dependencies, and milestone deliverables so scope stays transparent.',
      },
      {
        question: 'When should a business choose a custom web application vs. Shopify or WooCommerce?',
        answer:
          'Choose custom application engineering for bespoke B2B workflows, portals, ERP/CRM frontends, or custom software tools. Choose Shopify or WooCommerce when standard retail SKU catalogs and off-the-shelf payment apps fit best, paired with custom API integrations where needed.',
      },
      {
        question: 'Can you connect new web apps to our existing ERP, CRM, or accounting tools?',
        answer:
          'Yes. We design clean webhook and REST integration layers so web forms, customer portals, and e-commerce orders exchange validated records with your existing systems.',
      },
      {
        question: 'How do you ensure technical SEO and AI search readability on websites you build?',
        answer:
          'We output clean pre-rendered HTML with single clear H1 headings, descriptive meta titles and descriptions, self-canonicals, semantic Service/FAQPage/BreadcrumbList JSON-LD, and mobile-accessible navigation.',
      },
      {
        question: 'Who owns the source code, database schemas, and cloud infrastructure?',
        answer:
          'Your company retains complete ownership of all Git repositories, source code, schemas, domains, and cloud hosting accounts from day one.',
      },
    ],
    complementarySlugs: ['erp-management', 'custom-dashboards'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
  },
  {
    index: '02',
    slug: 'erp-management',
    href: '/services/erp-management',
    name: 'ERP Management',
    shortTitle: 'Custom ERP & CRM Systems',
    eyebrow: '02 · ERP, CRM & CORE OPERATIONS',
    headline: 'Custom ERP Software for Business Operations',
    summary:
      'Custom ERP and CRM software built in Vadodara to unite lead and customer workflows, role-based access, inventory, billing, records, notifications, and reporting.',
    seoTitle: 'Custom ERP Development in Vadodara | Aurexon',
    seoDescription:
      'Custom ERP and CRM development in Vadodara covering inventory, billing, lead and customer workflows, role-based access, notifications and operational reporting.',
    keywords: [
      'custom ERP development in Vadodara',
      'custom ERP software for business operations',
      'custom CRM workflow development',
      'role-based ERP inventory and billing system',
    ],
    deliverables: [
      {
        title: 'Custom ERP Modules (Inventory, Billing & Operations)',
        detail:
          'Structured multi-location stock ledgers, purchase and sales workflows, GST/tax invoicing, approvals, and vendor or production records.',
      },
      {
        title: 'CRM Lead & Customer Workflows',
        detail:
          'Lead assignment, deal stage tracking, quotation generation, follow-up reminders, support history, and internal alert notifications.',
      },
      {
        title: 'Role-Based Access Control & Audit Records',
        detail:
          'Department-level permissions (RBAC), approval gates, searchable record histories, and validation rules that prevent silent data drift.',
      },
      {
        title: 'Legacy Data Migration & System Integrations',
        detail:
          'Structured cleansing of Excel/CSV masters plus REST API and webhook bridges linking websites, storefronts, WhatsApp, and accounting tools.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Workflow, Role & Bottleneck Mapping',
        summary:
          'Review sales, operations, warehouse, and finance workflows to map user roles, approvals, and duplicate spreadsheet entries.',
      },
      {
        step: '02',
        title: 'Data Model, Migration & CRM/ERP Build',
        summary:
          'Clean SKU, customer, and ledger tables in staging while building validated ERP, CRM, and notification modules.',
      },
      {
        step: '03',
        title: 'API Integration, Testing & Team Onboarding',
        summary:
          'Connect web forms, messaging APIs, and reporting views, verify role permissions, and train staff for smooth cutover.',
      },
    ],
    outcomes: [
      { label: 'Workflow Scope', value: 'ERP + CRM + RBAC' },
      { label: 'Data Governance', value: 'Role Access + Audit Logs' },
      { label: 'System Sync', value: 'Bi-Directional APIs' },
    ],
    faqs: [
      {
        question: 'When should a business move from spreadsheets to custom ERP or CRM software?',
        answer:
          'When sales, inventory, and finance teams maintain separate spreadsheets, re-enter website or WhatsApp enquiries manually, or lack visibility into approvals and stock balances, custom ERP and CRM software establishes one reliable record system.',
      },
      {
        question: 'Do you build custom CRM workflows alongside ERP modules?',
        answer:
          'Yes. We build lead intake, stage pipelines, customer records, quotation approvals, task notifications, and operational reports so CRM customer workflows flow straight into billing and fulfillment.',
      },
      {
        question: 'Can you integrate with an existing ERP or accounting platform instead of replacing everything?',
        answer:
          'Yes. When an existing ERP works well for finance or accounting, we build API integrations, custom web portals, and CRM or workflow modules that sync cleanly with your core system.',
      },
      {
        question: 'How does role-based access control protect sensitive company records?',
        answer:
          'Each staff member receives permissions scoped to their department and role, separating warehouse operations, sales follow-up, approval authorities, and financial reporting, backed by audit trails.',
      },
      {
        question: 'How do you handle migrating historical Excel data without disrupting daily work?',
        answer:
          'We deduplicate and validate legacy SKU, customer, and vendor sheets in a staging environment, run reconciliation checks alongside your team, and schedule cutover only after records align.',
      },
      {
        question: 'Can ERP and CRM events trigger automated notifications and reports?',
        answer:
          'Yes. Custom notifications can alert teams on low inventory, pending approvals, overdue follow-ups, or order updates via email, dashboard flags, or official WhatsApp API templates.',
      },
      {
        question: 'Do you support on-site and remote collaboration from Vadodara?',
        answer:
          'Yes. Our engineering team is based on Vasna Road in Vadodara for local discovery and onboarding workshops, and works remotely with businesses across India and abroad.',
      },
    ],
    complementarySlugs: ['custom-dashboards', 'website-development'],
    featuredCaseStudySlug: 'sme-spreadsheet-to-erp-unification',
  },
  {
    index: '03',
    slug: 'whatsapp-bot-for-business',
    href: '/services/whatsapp-bot-for-business',
    name: 'WhatsApp Business API',
    shortTitle: 'API Integrations & AI Workflows',
    eyebrow: '03 · API INTEGRATIONS & AI AUTOMATION',
    headline: 'WhatsApp Business API Integration & Automation',
    summary:
      'Official WhatsApp Business API integrations and scoped AI workflow automation, combining webhook sync, document processing, privacy controls, and human review.',
    seoTitle: 'WhatsApp Business API Integration | Aurexon',
    seoDescription:
      'Official WhatsApp Business API integration, CRM/ERP webhook sync, and scoped AI workflow automation with document processing, privacy rules and human review.',
    keywords: [
      'WhatsApp Business API integration',
      'WhatsApp automation and CRM sync',
      'AI workflow automation Vadodara',
      'document processing automation with human review',
    ],
    deliverables: [
      {
        title: 'Official WhatsApp Business API Integration',
        detail:
          'Meta Cloud API onboarding, approved message templates, interactive quick replies, and multi-agent team routing.',
      },
      {
        title: 'CRM & ERP Webhook Synchronization',
        detail:
          'Signed two-way REST webhooks with validation, idempotent deduplication, and safe retries syncing records into your CRM or ERP.',
      },
      {
        title: 'Scoped AI Workflows & Document Processing',
        detail:
          'Bounded AI classification, enquiry triage, and structured data extraction from uploaded invoices, forms, or messages.',
      },
      {
        title: 'Privacy Boundaries & Human Review Controls',
        detail:
          'Explicit confidence thresholds, PII handling rules, audit logs, and human-in-the-loop approval queues before critical updates or replies.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Workflow Scope & Guardrail Definition',
        summary:
          'Identify deterministic triggers, scoped AI extraction or routing steps, data privacy rules, and mandatory human checkpoints.',
      },
      {
        step: '02',
        title: 'Cloud API & Integration Engineering',
        summary:
          'Implement Meta Cloud API handlers, webhook signature verification, retry queues, and CRM/ERP payload mapping.',
      },
      {
        step: '03',
        title: 'Human Review Testing & Deployment',
        summary:
          'Validate edge cases, fallback routing, logging, and operator controls before going live with business workflows.',
      },
    ],
    outcomes: [
      { label: 'Automation Guardrails', value: 'Human Review + Logs' },
      { label: 'Integration Hygiene', value: 'Signed + Safe Retries' },
      { label: 'Data Boundaries', value: 'Scoped Privacy Rules' },
    ],
    faqs: [
      {
        question: 'How does the official WhatsApp Business API differ from the mobile WhatsApp Business app?',
        answer:
          'The mobile app ties communication to one physical device with limited automation. The official WhatsApp Business API runs through cloud webhooks supporting multi-agent inboxes, approved templates, interactive flows, and direct CRM or ERP integrations.',
      },
      {
        question: 'What kind of AI automation does Aurexon build on top of APIs and workflows?',
        answer:
          'We focus on scoped, practical AI workflows, such as extracting structured fields from uploaded PDFs or purchase enquiries, categorizing support requests, and drafting summaries for team review, rather than unconstrained autonomous bots.',
      },
      {
        question: 'How do you handle privacy and prevent AI mistakes in customer or ERP workflows?',
        answer:
          'Sensitive fields stay within scoped API boundaries with strict validation against database schemas. Unsure extractions, financial modifications, or sensitive replies route to a human review queue with audit logging before final execution.',
      },
      {
        question: 'Can WhatsApp events create or update records in our CRM or ERP automatically?',
        answer:
          'Yes. Webhook handlers verify incoming payloads, retry cleanly on temporary downstream errors, and push qualified leads, ticket IDs, or approved status notifications between WhatsApp and your CRM/ERP.',
      },
      {
        question: 'Can human agents take over a conversation from automated flows at any point?',
        answer:
          'Yes. Automated qualification collects initial context such as service category or order ID and routes seamlessly into your shared agent queue whenever a customer requests human help or hits an escalation condition.',
      },
      {
        question: 'Do you assist with Meta Business Manager verification and template approvals?',
        answer:
          'Yes. We guide official API setup, phone number registration, webhook verification, and utility/notification template submissions end-to-end.',
      },
      {
        question: 'Can AI document processing integrate with internal portals without WhatsApp?',
        answer:
          'Yes. We implement scoped document extraction and workflow automation inside web portals, internal dashboards, and REST backend pipelines based on your operational setup.',
      },
    ],
    complementarySlugs: ['erp-management', 'website-development'],
    featuredCaseStudySlug: 'b2b-linkedin-and-whatsapp-pipeline',
  },
  {
    index: '04',
    slug: 'custom-dashboards',
    href: '/services/custom-dashboards',
    name: 'Custom Dashboards',
    shortTitle: 'BI & Reporting Software',
    eyebrow: '04 · BUSINESS DASHBOARDS & BI',
    headline: 'Custom Business Dashboards & Reporting Software',
    summary:
      'Custom reporting software and BI dashboards uniting ERP operations, CRM pipelines, web metrics, and financial summaries behind role-based permissions.',
    seoTitle: 'Custom Dashboard Development & BI | Aurexon',
    seoDescription:
      'Custom business dashboards and reporting software developed in Vadodara, connecting ERP records, CRM pipelines, automated data pipelines and role-based permissions.',
    keywords: [
      'custom dashboard development Vadodara',
      'custom business dashboards and reporting software',
      'BI portal engineering',
      'ERP and CRM analytics dashboard',
    ],
    deliverables: [
      {
        title: 'Operational & Executive Reporting Portals',
        detail:
          'Role-specific web dashboards aggregating ERP orders, stock balances, invoicing summaries, and operational SLA tracking.',
      },
      {
        title: 'CRM Pipeline & Team Activity Views',
        detail:
          'Stage conversion breakdowns, lead follow-up aging, departmental workload views, and structured export tables.',
      },
      {
        title: 'ETL & Multi-Source Integration Pipelines',
        detail:
          'Normalized backend sync jobs joining PostgreSQL/ERP tables, billing systems, WhatsApp webhooks, and optional ad feeds.',
      },
      {
        title: 'Role-Based Access & Scheduled Digests',
        detail:
          'Strict role permissions, filter presets, anomaly threshold notifications, and clean CSV/PDF reporting exports.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Metric & Data Source Inventory',
        summary:
          'Define decision metrics clearly and inspect exact schemas across ERP tables, CRMs, storefronts, or marketing platforms.',
      },
      {
        step: '02',
        title: 'Normalization & API Aggregation',
        summary:
          'Reconcile identifiers, tax treatment, and date boundaries so departments work from one consistent dataset.',
      },
      {
        step: '03',
        title: 'Portal UI, Alerts & Access Hardening',
        summary:
          'Build responsive dashboards, scheduled notification digests, and department-scoped permissions tested on real records.',
      },
    ],
    outcomes: [
      { label: 'Connected Sources', value: 'ERP + CRM + Web' },
      { label: 'Access Security', value: 'Scoped RBAC Views' },
      { label: 'Reporting Outputs', value: 'Portals + Exports' },
    ],
    faqs: [
      {
        question: 'Can a custom dashboard pull data from our existing ERP, CRM, and database together?',
        answer:
          'Yes. We build scheduled sync jobs and backend aggregation endpoints that normalize IDs, dates, and statuses across ERPs, CRMs, billing tools, and web apps into one consistent dashboard.',
      },
      {
        question: 'How do role-based permissions work inside custom BI portals?',
        answer:
          'Authenticated users only see views and columns permitted for their role, so operations teams inspect dispatch metrics, sales managers track pipelines, and leadership reviews margin and cashflow summaries.',
      },
      {
        question: 'Why build custom reporting software instead of assembling weekly spreadsheets?',
        answer:
          'Manual CSV exports take hours to clean and break when sheet formulas drift. Custom dashboards query validated data pipelines with uniform filters and traceable definitions.',
      },
      {
        question: 'Can dashboards send automated notifications when thresholds change?',
        answer:
          'Yes. We can configure alert rules for low stock, pending approvals, or overdue receivables alongside scheduled email or WhatsApp summary digests.',
      },
      {
        question: 'Can marketing performance data be combined alongside ERP and CRM numbers?',
        answer:
          'Yes. Where supporting campaigns are running, ad spend and lead source data can sit beside CRM close stages and ERP invoicing so attribution matches booked business.',
      },
      {
        question: 'Do we need a separate data warehouse before building a custom dashboard?',
        answer:
          'Not necessarily. Depending on query volume, we design structured reporting tables, materialized views, or lightweight ETL pipelines alongside the dashboard frontend.',
      },
      {
        question: 'Can teams export filtered data to CSV or PDF for accounting and board reviews?',
        answer:
          'Yes. Views support structured filtering by date range, location, or owner alongside audit-friendly exports.',
      },
    ],
    complementarySlugs: ['erp-management', 'website-development'],
    featuredCaseStudySlug: 'sme-spreadsheet-to-erp-unification',
  },
  {
    index: '05',
    slug: 'performance-marketing',
    href: '/services/performance-marketing',
    name: 'Performance Marketing',
    shortTitle: 'Supporting Paid Growth',
    eyebrow: '05 · SUPPORTING GROWTH',
    headline: 'Supporting performance marketing wired to tracked lead pipelines',
    summary:
      'Supporting Meta Ads, Google Search, Shopping, and local lead campaigns integrated with server-side CAPI tracking and CRM follow-up.',
    seoTitle: 'Performance Marketing Agency: Meta, Google Ads | Aurexon',
    seoDescription:
      'Supporting performance marketing across Meta Ads, Google Search, Shopping, YouTube & GMB connected with server-side tracking and CRM pipelines.',
    keywords: [
      'performance marketing agency',
      'Meta ads and Google ads management',
      'Google My Business local lead generation',
      'server-side conversion tracking Meta CAPI',
    ],
    deliverables: [
      {
        title: 'Meta Ads (Facebook & Instagram)',
        detail: 'Structured prospect, retargeting, and catalog campaigns paired with Conversions API (CAPI) event deduplication.',
      },
      {
        title: 'Google Search, Shopping & YouTube',
        detail: 'Intent-focused search capture, Merchant Center feed hygiene, and YouTube demand campaigns.',
      },
      {
        title: 'Google Business Profile Local Visibility',
        detail: 'Category hygiene, service catalogs, review workflows, and tracked enquiry routing for regional searches.',
      },
      {
        title: 'Server-Side Conversion Tracking & CRM Sync',
        detail: 'First-party event pipelines, UTM governance, and clean lead handoff into your CRM, WhatsApp, or ERP.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Tracking & Funnel Hygiene Review',
        summary: 'Inspect conversion pixel accuracy, landing page compatibility, and CRM lead capture before increasing budget.',
      },
      {
        step: '02',
        title: 'Server-Side Attribution Wiring',
        summary: 'Configure Meta CAPI, Google Enhanced Conversions, and clean UTM mapping into downstream software.',
      },
      {
        step: '03',
        title: 'Iterative Creative & Bid Management',
        summary: 'Refine keyword match types, creative testing, and audience exclusions against real CRM pipeline quality.',
      },
    ],
    outcomes: [
      { label: 'Tracking Setup', value: 'Server CAPI + UTM' },
      { label: 'Core Channels', value: 'Meta · Google · GMB' },
      { label: 'Downstream Sync', value: 'Direct CRM Handoff' },
    ],
    faqs: [
      {
        question: 'How do Meta CAPI and server-side tracking improve campaign signal quality?',
        answer:
          'Browser scripts frequently drop events due to privacy controls and script blockers. Sending verified server-side lead or purchase events directly from your web backend provides cleaner signal continuity for optimization.',
      },
      {
        question: 'When should a business pair Google Search Ads with Meta Ads?',
        answer:
          'Google Search captures buyers actively looking for a solution, while Meta introduces products and retargets site visitors visually. Coordinating UTM tracking across both avoids blind attribution gaps.',
      },
      {
        question: 'How do you connect ad leads cleanly into WhatsApp or CRM software?',
        answer:
          'Because Aurexon builds web backends and integrations primarily, ad form submissions and landing page leads route cleanly via webhooks into CRM pipelines or official WhatsApp API flows.',
      },
      {
        question: 'How do you test creatives without unnecessary ad waste?',
        answer:
          'We isolate opening hooks, offers, and landing destinations in structured test sets and evaluate results against qualified CRM stages rather than clicks alone.',
      },
      {
        question: 'Can we run software engineering projects without hiring Aurexon for ads?',
        answer:
          'Yes. Software development, ERP/CRM, and automation are our core services; performance marketing is an optional supporting capability when you are ready for paid acquisition.',
      },
      {
        question: 'What reporting is provided across active ad campaigns?',
        answer:
          'Reporting links channel spend and clicks directly with website or CRM lead stages so teams review real pipeline progress.',
      },
      {
        question: 'Do we retain direct ownership of our Meta and Google ad accounts?',
        answer:
          'Yes. All ad accounts, billing settings, pixels, and historical campaign data remain strictly under your company ownership.',
      },
    ],
    complementarySlugs: ['website-development', 'branding-creative'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
  },
  {
    index: '06',
    slug: 'social-media-marketing',
    href: '/services/social-media-marketing',
    name: 'Social Media Marketing',
    shortTitle: 'Supporting Social Channels',
    eyebrow: '06 · SUPPORTING GROWTH',
    headline: 'Social media marketing supporting B2B credibility and demand',
    summary:
      'Supporting LinkedIn B2B content, Instagram Reels workflows, and editorial calendars aligned around your shipped products and customer proof.',
    seoTitle: 'Social Media Marketing: Reels & LinkedIn B2B | Aurexon',
    seoDescription:
      'Supporting social media management, B2B LinkedIn authority, Instagram Reels calendars, and brand storytelling aligned with your digital products.',
    keywords: [
      'social media marketing agency',
      'B2B LinkedIn content management',
      'Instagram Reels strategy',
      'social media calendar management',
    ],
    deliverables: [
      {
        title: 'LinkedIn B2B Executive Positioning',
        detail: 'Founder thought leadership, technical breakdowns, and structured carousel assets supporting B2B credibility.',
      },
      {
        title: 'Instagram & Short-Form Workflows',
        detail: 'Editorial direction, Reels scripting frameworks, story sequences, and clear call-to-action routing.',
      },
      {
        title: 'Monthly Content Calendars',
        detail: 'Coordinated planning, scripting, design templates, and approval workflows shipped cleanly every month.',
      },
      {
        title: 'Creator & Community Coordination',
        detail: 'Creator outreach, usage rights alignment, and UTM-tracked referral attribution.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Editorial Pillar Alignment',
        summary: 'Define key themes grounded in real product workflows, buyer questions, and customer use cases.',
      },
      {
        step: '02',
        title: 'Monthly Calendar Production',
        summary: 'Draft scripts, visual carousels, and captions in batches for streamlined team approval.',
      },
      {
        step: '03',
        title: 'Distribution & Lead Routing',
        summary: 'Publish consistently and track UTM traffic, DM enquiries, and top-performing content angles.',
      },
    ],
    outcomes: [
      { label: 'Focus Channels', value: 'LinkedIn · Instagram' },
      { label: 'Planning Cadence', value: 'Monthly Calendars' },
      { label: 'Tracking', value: 'Clean UTM Links' },
    ],
    faqs: [
      {
        question: 'How does B2B LinkedIn content support software and service sales?',
        answer:
          'Decision-makers frequently evaluate founder and company credibility on LinkedIn before replying to outreach or submitting an RFP. Clear product breakdowns and practical insights reinforce technical trust.',
      },
      {
        question: 'What is included in monthly social media support?',
        answer:
          'Support includes content pillar planning, copywriting, carousel graphics, Reels guidelines, scheduled publishing, and UTM referral summaries.',
      },
      {
        question: 'How do you track whether organic social drives real enquiries?',
        answer:
          'We combine tagged bio/post links, CRM lead-source tracking, and enquiry attribution rather than judging performance solely by impressions or likes.',
      },
      {
        question: 'Do you support founder ghostwriting on LinkedIn?',
        answer:
          'Yes. Brief monthly interviews help translate your team’s engineering milestones and customer learnings into consistent, accurate posts.',
      },
      {
        question: 'Can top-performing organic concepts be repurposed into supporting paid campaigns?',
        answer:
          'Yes. Topics and visual formats that generate strong saves and genuine audience questions often translate cleanly into paid campaign tests.',
      },
      {
        question: 'Do we review every post and calendar before anything is published?',
        answer:
          'Yes. All calendars, graphics, and copy go through client review and sign-off prior to scheduling.',
      },
      {
        question: 'Is social media required when working with Aurexon on web or ERP development?',
        answer:
          'No. Social media and branding are optional supporting services alongside our core software and web engineering engagements.',
      },
    ],
    complementarySlugs: ['branding-creative', 'performance-marketing'],
    featuredCaseStudySlug: 'b2b-linkedin-and-whatsapp-pipeline',
  },
  {
    index: '07',
    slug: 'branding-creative',
    href: '/services/branding-creative',
    name: 'Branding & Creative',
    shortTitle: 'Supporting Identity & UI',
    eyebrow: '07 · SUPPORTING DESIGN & BRAND',
    headline: 'Branding, UI design systems, and creative assets built for clarity',
    summary:
      'Supporting brand identity guidelines, Figma UI systems, product messaging, and campaign creative assets tailored for digital businesses.',
    seoTitle: 'Branding & Creative Studio | UI Systems & Ads | Aurexon',
    seoDescription:
      'Supporting brand identity guidelines, Figma UI design systems, clear product messaging frameworks, and campaign creative assets built for digital scale.',
    keywords: [
      'branding and creative studio',
      'UI design system Figma',
      'brand identity and messaging framework',
      'ad creative production',
    ],
    deliverables: [
      {
        title: 'Brand Identity & Visual Guidelines',
        detail: 'Vector logomarks, accessible color palettes, typography hierarchies, and clean digital brand books.',
      },
      {
        title: 'UI Design Systems & Figma Components',
        detail: 'Reusable interface tokens, responsive page layouts, and developer-ready Figma component libraries.',
      },
      {
        title: 'Product & Conversion Messaging Frameworks',
        detail: 'Clear value propositions, headline hierarchies, and structured wireframe copy for web apps and sites.',
      },
      {
        title: 'Static & Video Campaign Assets',
        detail: 'Product explainers, comparison statics, and UGC creative briefs supporting paid and organic channels.',
      },
    ],
    process: [
      {
        step: '01',
        title: 'Audit & Positioning Clarity',
        summary: 'Review current visual touchpoints and align terminology around what buyers and users actually need to understand.',
      },
      {
        step: '02',
        title: 'Identity & UI Component Build',
        summary: 'Create typography, contrast-checked color systems, brand marks, and Figma templates ready for engineering.',
      },
      {
        step: '03',
        title: 'Asset Handoff & Campaign Support',
        summary: 'Deliver organized vector/Figma files to your team or pair them directly into web builds and campaigns.',
      },
    ],
    outcomes: [
      { label: 'Core Outputs', value: 'Identity + Figma UI' },
      { label: 'Asset Formats', value: 'SVG + Tokens' },
      { label: 'Accessibility', value: 'Contrast Checked' },
    ],
    faqs: [
      {
        question: 'How does UI design system work support custom web or software projects?',
        answer:
          'Building shared typography scales, accessible contrast tokens, and reusable Figma components ensures custom web applications and ERP portals remain visually consistent as features grow.',
      },
      {
        question: 'What is included in a brand identity package?',
        answer:
          'Deliverables typically include vector logo lockups, accessible color tokens, font pairings, tone guidance, digital collateral templates, and brand usage documentation.',
      },
      {
        question: 'Why does clear messaging structure matter before designing a site?',
        answer:
          'Accurate headlines, clearly scoped capabilities, and honest proof explain what your software or service actually solves before visual styling begins.',
      },
      {
        question: 'Do you produce creative assets for paid and organic campaigns as well?',
        answer:
          'Yes. Alongside core UI and brand guidelines, our design team prepares comparison graphics, social templates, and product creative concepts.',
      },
      {
        question: 'Will we receive editable Figma files and source vectors?',
        answer:
          'Yes. Every engagement hands over full source ownership including SVG assets, Figma files, and font/color specifications.',
      },
      {
        question: 'Can Aurexon refine an existing visual identity without a full rebrand?',
        answer:
          'Yes. We can modernize typography, color contrast, spacing, and digital templates while retaining your established logo and equity.',
      },
      {
        question: 'How closely do designers work with your web and software engineers?',
        answer:
          'Design and engineering collaborate directly inside the same team, avoiding handoff translation gaps between Figma layouts and live code.',
      },
    ],
    complementarySlugs: ['website-development', 'performance-marketing'],
    featuredCaseStudySlug: 'd2c-roas-and-checkout-velocity',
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
    figure: 'Software First',
    label: 'Custom Engineering Core',
    detail: 'Web applications, REST APIs, ERP, CRM & automation built in Vadodara',
  },
  {
    index: '02',
    figure: 'Clean APIs',
    label: 'Integration Reliability',
    detail: 'Structured data models, authentication, validation & safe retries',
  },
  {
    index: '03',
    figure: 'Scoped AI',
    label: 'Human-Reviewed Workflows',
    detail: 'Bounded document & messaging automation with clear privacy controls',
  },
  {
    index: '04',
    figure: 'Full Control',
    label: 'Client Code Ownership',
    detail: 'Repositories, schemas, domains & cloud accounts remain yours',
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
    slug: 'signs-business-needs-custom-erp',
    category: 'ERP & Operations',
    title: '5 Signs Your Business Has Outgrown Spreadsheets and Needs Custom ERP Software',
    readTime: '7 min read',
    targetServiceHref: '/services/erp-management',
    targetServiceLabel: 'ERP Management',
  },
  {
    slug: 'whatsapp-business-api-vs-app-2026',
    category: 'API Automation',
    title: 'WhatsApp Business App vs. Official WhatsApp API Bot: Which Does Your Business Need?',
    readTime: '6 min read',
    targetServiceHref: '/services/whatsapp-bot-for-business',
    targetServiceLabel: 'WhatsApp Business API',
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
    slug: 'ugc-creatives-and-social-funnels',
    category: 'Supporting Growth',
    title: 'Why Scroll-Stopping UGC Creatives & Reels Outperform Generic Agency Ads',
    readTime: '5 min read',
    targetServiceHref: '/services/branding-creative',
    targetServiceLabel: 'Branding & Creative',
  },
];

export const HOME_FAQS: readonly ServiceFaqItem[] = [
  {
    question: 'What software development services does Aurexon provide from Vadodara?',
    answer:
      'Aurexon builds custom websites and web applications, backend REST APIs, custom ERP and CRM software, official WhatsApp Business API and scoped AI workflow automation, and business reporting dashboards, supported by performance marketing, social media, and branding services.',
  },
  {
    question: 'How do you scope and estimate the cost of a custom software project?',
    answer:
      'We start with a functional discovery phase mapping your user roles, workflows, data entities, and system integrations. From that specification, we break work into concrete milestone deliverables so scope and pricing stay transparent before development begins.',
  },
  {
    question: 'Can Aurexon integrate new software modules with our existing ERP or legacy database?',
    answer:
      'Yes. Rather than forcing unnecessary rewrites, we design documented REST APIs, webhook handlers, and data synchronization layers connecting custom web portals, CRM workflows, or reporting views cleanly to ERPNext, Odoo, Zoho, or existing databases.',
  },
  {
    question: 'How do you keep backend systems, APIs, and integrations reliable in production?',
    answer:
      'We build normalized database schemas, strict schema validation, role-based access control, idempotent webhook processing with safe retries, error logging, and automated testing prior to release.',
  },
  {
    question: 'How does Aurexon implement AI workflow automation safely for businesses?',
    answer:
      'We scope AI strictly to bounded tasks, such as document extraction, message triage, or structured summarization, paired with clear data privacy rules, schema validation, audit trails, and human review checkpoints before external messages or database commits.',
  },
  {
    question: 'Where is Aurexon located and can Vadodara teams collaborate in person?',
    answer:
      'Our studio is in Vadodara, Gujarat (401, Shreeji, 4th Floor, Vasna Road, Vadodara - 391410) for local discovery workshops and team onboarding, while also serving remote teams across India, the UAE, the UK, and North America.',
  },
  {
    question: 'Do we keep full code ownership, and can we engage Aurexon purely for software?',
    answer:
      'Yes. All Git repositories, source code, schemas, and cloud accounts stay under your organization ownership, and marketing services are completely optional whenever you want to add customer acquisition later.',
  },
];
