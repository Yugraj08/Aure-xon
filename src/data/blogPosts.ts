import type { ServiceSlug } from './services';

export interface BlogInlineLink {
  label: string;
  href: `/services/${ServiceSlug}`;
}

export interface BlogSection {
  heading: string;
  paragraphs: readonly string[];
  bullets?: readonly string[];
  inlineLink?: BlogInlineLink;
}

export interface BlogPost {
  slug: string;
  index: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  publishedAt: string;
  readTime: string;
  category: string;
  excerpt: string;
  keywords: readonly string[];
  relatedServiceSlugs: readonly ServiceSlug[];
  sections: readonly BlogSection[];
}

export const BLOG_POSTS: readonly BlogPost[] = [
  {
    slug: 'whatsapp-business-api-vs-app-2026',
    index: '01',
    title: 'WhatsApp Business App vs. Official WhatsApp API Bot: Which Does Your Business Need?',
    seoTitle: 'WhatsApp Business App vs. Official API Bot | Aurexon',
    seoDescription:
      'Compare the free WhatsApp Business App against the official WhatsApp Business API for automated lead capture, booking, and live ERP integration.',
    publishedAt: '2026-10-14',
    readTime: '6 min read',
    category: 'Automation',
    excerpt:
      'Why fast-growing SMEs and D2C brands outgrow phone-bound WhatsApp Business apps, and how official Meta Cloud API bots automate qualification, bookings, and ERP sync.',
    keywords: [
      'WhatsApp Business API integration',
      'WhatsApp bot for business',
      'WhatsApp CRM and ERP automation',
    ],
    relatedServiceSlugs: ['whatsapp-bot-for-business', 'erp-management'],
    sections: [
      {
        heading: 'Where the Free WhatsApp Business App Breaks at Scale',
        paragraphs: [
          'Most founders start customer communication on the free WhatsApp Business mobile app. For fewer than fifteen conversations a day handled by a single person, it works well. Once Meta Click-to-WhatsApp ads or website enquiries cross thirty to fifty threads daily, the single-device architecture becomes a revenue leak.',
          'Without structured routing or automated qualification, sales reps manually ask the same five questions (budget, city, SKU interest, timeline) hours after the prospect has already messaged a competitor.',
        ],
        bullets: [
          'Tied to physical handsets with fragile multi-device session limits.',
          'No native interactive list pickers, conditional branching, or webhook triggers.',
          'High ban risk when sending promotional broadcasts to unsegmented lists.',
        ],
      },
      {
        heading: 'What the Official WhatsApp Business API Unlocks',
        paragraphs: [
          'The official WhatsApp Business API runs on cloud infrastructure rather than a single handset. Incoming enquiries from your site, QR codes, or campaigns trigger structured webhook flows while allowing multiple sales and support reps to collaborate from one shared inbox.',
        ],
        inlineLink: {
          label: 'Explore WhatsApp Business API Integration & Automation',
          href: '/services/whatsapp-bot-for-business',
        },
        bullets: [
          'Interactive reply buttons and list menus for structured lead qualification.',
          'Scheduled appointment confirmations and checkout follow-up reminders.',
          'Approved Meta utility templates for order updates, invoices, and status notifications.',
        ],
      },
      {
        heading: 'Connecting WhatsApp Conversations Straight to Your ERP',
        paragraphs: [
          'Automation delivers its highest ROI when WhatsApp is wired directly into your operational backend. Instead of copying phone numbers and requirements into spreadsheets at the end of the day, an API webhook writes qualified leads, quotation requests, and stock checks straight into your ERP.',
        ],
        inlineLink: {
          label: 'See How Website & WhatsApp Sync Into Custom ERP',
          href: '/services/erp-management',
        },
      },
    ],
  },
  {
    slug: 'page-speed-core-web-vitals-ad-roas',
    index: '02',
    title: 'How Sub-2-Second Page Speed Lowers Meta & Google Ad Costs',
    seoTitle: 'How Sub-2s Page Speed Lowers Meta, Google CPA | Aurexon',
    seoDescription:
      'Learn why Core Web Vitals (LCP, TBT, CLS) directly control Google Quality Score, Meta Ads CPA, and mobile conversion rates on landing pages.',
    publishedAt: '2026-10-28',
    readTime: '5 min read',
    category: 'Web Engineering',
    excerpt:
      'Paying for clicks to a slow 5-second page burns acquisition budget before your headline even paints. Here is how static HTML and Core Web Vitals directly improve ad ROAS.',
    keywords: [
      'fast SEO-optimized web development',
      'high-converting landing page design',
      'Meta ads and Google ads management',
    ],
    relatedServiceSlugs: ['website-development', 'performance-marketing'],
    sections: [
      {
        heading: 'The Hidden Ad Tax Inside Slow Websites',
        paragraphs: [
          'Many teams attribute rising cost per acquisition solely to audience fatigue. Yet slow mobile rendering caused by heavy scripts and unoptimized media frequently drops Largest Contentful Paint (LCP) into multi-second delays before visitors ever interact with the page.',
          'On Meta Ads, bounced clicks starve your pixel of conversion events. On Google Search, slow landing page experience lowers Quality Score, forcing you to bid higher per click for the exact same ad position.',
        ],
      },
      {
        heading: 'Engineering Sub-2-Second LCP & Zero Layout Shift',
        paragraphs: [
          'Achieving sub-2-second mobile load times requires architectural discipline rather than cache plugins alone. Pre-rendered static HTML ensures the browser receives semantic headings, value propositions, and primary CTAs on the first server response.',
        ],
        inlineLink: {
          label: 'Review Our Sub-2s Website Development Architecture',
          href: '/services/website-development',
        },
        bullets: [
          'Keep total route weight under 1.5 MB and hero media under 180 KB WebP.',
          'Declare explicit image and SVG dimensions so Cumulative Layout Shift stays at 0.00.',
          'Eliminate render-blocking third-party trackers to hold Total Blocking Time below 200ms.',
        ],
      },
      {
        heading: 'Pairing Fast Destinations with Server-Side Attribution',
        paragraphs: [
          'When a fast landing destination is paired with Meta Conversions API (CAPI) and Google Enhanced Conversions, click-to-lead drop-off shrinks and ad algorithms receive clean buyer signals within milliseconds.',
        ],
        inlineLink: {
          label: 'Pair Fast Pages with Performance Marketing',
          href: '/services/performance-marketing',
        },
      },
    ],
  },
  {
    slug: 'signs-business-needs-custom-erp',
    index: '03',
    title: '5 Signs Your Business Has Outgrown Spreadsheets and Needs Custom ERP Software',
    seoTitle: '5 Signs Your Business Needs Custom ERP Software | Aurexon',
    seoDescription:
      'Outgrowing disconnected spreadsheets? Review the five operational signs for moving to custom ERP and CRM software connected via REST APIs and dashboards.',
    publishedAt: '2026-11-09',
    readTime: '7 min read',
    category: 'ERP & Software',
    excerpt:
      'Spreadsheets work early on until departments maintain conflicting stock, CRM, and billing files. Review the five signs it is time for custom ERP software, APIs, and dashboards.',
    keywords: [
      'custom ERP development in Vadodara',
      'custom ERP software for business operations',
      'CRM workflow and API integration',
      'custom business reporting dashboards',
    ],
    relatedServiceSlugs: [
      'erp-management',
      'website-development',
      'whatsapp-bot-for-business',
      'custom-dashboards',
    ],
    sections: [
      {
        heading: 'Five Operational Signs Spreadsheets Are Slowing Your Business',
        paragraphs: [
          'Spreadsheets feel flexible until manual copy-paste errors, conflicting file versions, and unbilled inventory create daily friction across teams. Five recurring signs point directly toward custom ERP and CRM software:',
        ],
        inlineLink: {
          label: 'Explore Custom ERP & CRM Software Development',
          href: '/services/erp-management',
        },
        bullets: [
          '1. Multiple departments edit separate "Final" stock, pricing, or quotation sheets.',
          '2. Website enquiries, customer approvals, and orders must be re-typed manually into billing tools.',
          '3. Sales reps quote delivery dates without seeing current multi-warehouse inventory levels.',
          '4. GST/tax invoicing, vendor payables, approvals, and HR records sit in isolated systems.',
          '5. Leadership waits days for manually compiled reports to see receivables and margins.',
        ],
      },
      {
        heading: 'Connecting Websites, Portals, and Backend REST APIs to Your Core Data Model',
        paragraphs: [
          'A custom ERP reaches full value when your customer portal, website forms, and internal web applications read and write against the same normalized data model via documented REST APIs with role-based permissions and safe retries.',
        ],
        inlineLink: {
          label: 'See Custom Web Application & Backend API Engineering',
          href: '/services/website-development',
        },
      },
      {
        heading: 'Adding WhatsApp API Notifications and Scoped Workflow Automation',
        paragraphs: [
          'Structured approval triggers can notify customers or warehouse supervisors on the official WhatsApp Business API and route uploaded invoices or purchase enquiries through scoped AI document extraction with human review before committing ERP entries.',
        ],
        inlineLink: {
          label: 'Explore WhatsApp Business API & Scoped AI Workflows',
          href: '/services/whatsapp-bot-for-business',
        },
      },
      {
        heading: 'Replacing Weekly Export Files With Role-Secured Business Dashboards',
        paragraphs: [
          'Once ERP records, CRM stages, and web activity sit in one backend architecture, custom dashboards replace manual spreadsheet consolidation with live inventory, pipeline, and financial reporting views scoped by department role.',
        ],
        inlineLink: {
          label: 'Inspect Custom Business Dashboards & Reporting Software',
          href: '/services/custom-dashboards',
        },
      },
    ],
  },
  {
    slug: 'ugc-creatives-and-social-funnels',
    index: '04',
    title: 'Why Scroll-Stopping UGC Creatives & Reels Outperform Generic Agency Ads',
    seoTitle: 'Why UGC Creatives and Reels Beat Agency Ads | Aurexon',
    seoDescription:
      'Why scroll-stopping UGC hooks, short-form Reels, and conversion copy frameworks consistently reduce CPA compared to polished generic agency ads.',
    publishedAt: '2026-11-22',
    readTime: '5 min read',
    category: 'Creative & Growth',
    excerpt:
      'Modern social feeds penalize sterile corporate banners. Learn how hook-tested UGC creatives and structured Reels funnels compound organic trust and paid acquisition.',
    keywords: [
      'UGC ad creative production',
      'Instagram Reels marketing strategy',
      'branding and creative agency',
    ],
    relatedServiceSlugs: ['branding-creative', 'social-media-marketing'],
    sections: [
      {
        heading: 'Why Polished Generic Graphics Fail the 3-Second Feed Test',
        paragraphs: [
          'Buyers scrolling Instagram Reels or LinkedIn recognize template banner ads instantly and swipe past in under a second. When thumb-stop rate drops below 25%, ad platforms raise CPMs and deliver fewer high-intent impressions.',
          'High-performing creatives earn attention by looking native to the feed while anchoring every second to a specific buyer pain point, product demonstration, or verifiable outcome.',
        ],
      },
      {
        heading: 'Modular Hook Testing & Luxury Brand Consistency',
        paragraphs: [
          'Effective UGC does not mean sacrificing brand authority. By combining disciplined typography, crisp messaging frameworks, and three to five interchangeable 3-second visual hooks per concept, brands maintain premium positioning while feeding ad algorithms fresh winning angles.',
        ],
        inlineLink: {
          label: 'Explore Branding & UGC Creative Production',
          href: '/services/branding-creative',
        },
      },
      {
        heading: 'Using Organic Social & Reels as a Zero-Waste Creative Lab',
        paragraphs: [
          'Instead of guessing which angles to put paid budget behind, strong social media management publishes weekly Reels and LinkedIn carousels first, then scales the highest-retention organic winners directly into paid campaigns.',
        ],
        inlineLink: {
          label: 'Explore Social Media Marketing & Reels Strategy',
          href: '/services/social-media-marketing',
        },
      },
    ],
  },
];

export function getBlogPostBySlug(slug: string): BlogPost {
  const found = BLOG_POSTS.find((post) => post.slug === slug);
  if (!found) {
    throw new Error(`Unknown blog post slug: ${slug}`);
  }
  return found;
}
