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
  {
    index: '03',
    slug: 'frontend-developer-intern',
    title: 'Frontend Developer Intern',
    department: 'Frontend Engineering',
    location: 'Vadodara / Hybrid',
    type: 'Internship',
    summary:
      'Build responsive React and Next.js web interfaces, reusable Tailwind CSS components, and interactive dashboard views alongside senior engineers.',
    requirements: [
      'Solid foundations in HTML5, CSS3/Tailwind CSS, modern JavaScript (ES6+), and TypeScript fundamentals',
      'Hands-on personal or academic projects built with React or Next.js demonstrating responsive mobile and desktop layouts',
      'Attention to UI detail, basic Git workflow familiarity, and eagerness to ship real production features',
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
      'A focused, real-world exercise (UI/UX flow critique, frontend component build, or Java backend problem) aligned with what you would ship here.',
  },
  {
    index: '03',
    title: 'Founder Alignment & Offer',
    detail:
      'Direct conversation on ownership, growth trajectory, and compensation—with fast turnaround within 5 business days.',
  },
];
