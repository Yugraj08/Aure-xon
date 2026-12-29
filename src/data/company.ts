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
  datePosted: string;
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
    label: 'Primary Focus',
    value: 'Software',
    detail: 'Custom web applications, backend APIs, ERP & CRM modules, AI workflows, and BI portals.',
  },
  {
    index: '02',
    label: 'Supporting Growth',
    value: 'Connected',
    detail: 'Performance marketing, social channels, and brand positioning aligned to shipped systems.',
  },
  {
    index: '03',
    label: 'Studio Location',
    value: 'Vadodara',
    detail: 'Headquartered in Vadodara, Gujarat, working with businesses across IN, AE, UK & US.',
  },
  {
    index: '04',
    label: 'Client Ownership',
    value: 'Full Control',
    detail: 'Clients retain complete ownership of code repositories, schemas, domains, and data.',
  },
];

export const COMPANY_PRINCIPLES: readonly CompanyPrinciple[] = [
  {
    index: '01',
    title: 'Architecture Before Patchwork',
    summary: 'Connected data eliminates manual reconciliation.',
    detail:
      'Buying disconnected tools leaves teams copying records across forms, chats, and spreadsheets. We design business software and API integrations around one clear data model.',
  },
  {
    index: '02',
    title: 'Engineering Reliability First',
    summary: 'Structured data models, auth, and predictable error handling.',
    detail:
      'Operational software has to remain maintainable under daily team load. We engineer strongly typed interfaces, documented REST APIs, safe retries, and permission controls before launch.',
  },
  {
    index: '03',
    title: 'Scoped Automation With Oversight',
    summary: 'WhatsApp API and AI workflows teams can inspect and audit.',
    detail:
      'Workflow automation and AI document parsing should simplify repetitive triage while preserving privacy boundaries, structured outputs, and clear human review checkpoints.',
  },
  {
    index: '04',
    title: 'Practical Operational Visibility',
    summary: 'Purpose-built dashboards replace scattered spreadsheet exports.',
    detail:
      'Founders and operations leads need timely metrics across ERP records, customer workflows, and supporting campaigns in one role-secured dashboard.',
  },
];

export const OPEN_ROLES: readonly OpenRole[] = [
  {
    index: '01',
    datePosted: '2026-12-28',
    slug: 'lead-generator',
    title: 'Lead Generator',
    department: 'Business Development',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Identify qualified B2B and SMB software prospects, run targeted outbound outreach, and book qualified discovery calls for custom software, web, ERP, and automation projects.',
    requirements: [
      'Hands-on experience generating B2B leads via LinkedIn, email outreach, directories, or outbound calling',
      'Strong communication skills to qualify client needs for websites, custom ERP/CRM, and automation services',
      'Disciplined CRM follow-up hygiene, daily outreach tracking, and reliable coordination with engineering leads',
    ],
  },
  {
    index: '02',
    datePosted: '2026-12-30',
    slug: 'backend-developer',
    title: 'Backend Developer',
    department: 'Backend Engineering',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Build APIs and background jobs that keep orders, inventory, and customer records in sync across client systems.',
    requirements: [
      'Experience building and documenting REST APIs with a server-side framework',
      'Ability to design relational schemas, write SQL queries, and manage database migrations',
      'Experience testing integrations and using logs to diagnose failed requests and retries',
    ],
  },
  {
    index: '03',
    datePosted: '2026-12-30',
    slug: 'social-media-post-creator',
    title: 'Social Media Post Creator',
    department: 'Social Media',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Turn campaign briefs into static posts, carousels, and captions that reflect each client’s brand and speak to their audience.',
    requirements: [
      'A portfolio of social posts and carousels showing strong typography and visual hierarchy',
      'Ability to adapt designs for different platforms using Figma, Canva, or similar tools',
      'Clear caption writing and an eye for consistency across a series of posts',
    ],
  },
  {
    index: '04',
    datePosted: '2026-12-30',
    slug: 'social-media-video-creator',
    title: 'Social Media Video Creator',
    department: 'Social Media',
    location: 'Vadodara / Hybrid',
    type: 'Full-time',
    summary:
      'Plan, shoot, and edit short vertical videos for Instagram Reels and YouTube Shorts, from the opening shot to the final cut.',
    requirements: [
      'A portfolio of short videos demonstrating storytelling, pacing, and sound editing',
      'Ability to turn a brief into a script and shot list, then capture well-lit footage and clear audio',
      'Experience editing vertical video with readable captions and platform-specific framing',
    ],
  },
];

export const OPEN_ROLE_TITLES = new Intl.ListFormat('en').format(OPEN_ROLES.map((role) => role.title));

export const HIRING_PROCESS: readonly HiringStep[] = [
  {
    index: '01',
    title: 'Work & Portfolio Review',
    detail:
      'Send your LinkedIn profile, portfolio, GitHub profile, or links to published work, no generic cover letters required.',
  },
  {
    index: '02',
    title: 'Practical Task',
    detail:
      'Complete a short exercise based on the role, such as debugging an API, drafting a carousel, editing a clip, or qualifying a prospect.',
  },
  {
    index: '03',
    title: 'Founder Alignment & Offer',
    detail:
      'Direct conversation on role ownership, expectations, and growth path with fast turnaround within 5 business days.',
  },
];
