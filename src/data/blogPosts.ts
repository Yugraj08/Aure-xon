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
  relatedServiceSlugs: readonly [ServiceSlug, ServiceSlug];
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
      'Why fast-growing SMEs and D2C brands outgrow phone-bound WhatsApp Business apps—and how official Meta Cloud API bots automate qualification, bookings, and ERP sync.',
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
          'Without structured routing or automated qualification, sales reps manually ask the same five questions—budget, city, SKU interest, timeline—hours after the prospect has already messaged a competitor.',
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
          'The official WhatsApp Business API runs on cloud infrastructure rather than a phone app. Every incoming message from an ad, QR code, or landing page triggers deterministic automation in under three seconds while allowing multiple sales and support reps to collaborate from one unified inbox.',
        ],
        inlineLink: {
          label: 'Explore WhatsApp Bot for Business Engineering',
          href: '/services/whatsapp-bot-for-business',
        },
        bullets: [
          'Interactive reply buttons and catalog carousels for frictionless product selection.',
          '24/7 automated appointment booking and abandoned cart checkout links.',
          'Approved Meta utility templates for order dispatch, invoices, and payment nudges.',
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
          'Most ad accounts blame creative fatigue or audience targeting when cost per acquisition rises. Yet in over half the audits we run, 25% to 40% of paid mobile clicks bounce before the hero section finishes rendering because bloated scripts and unoptimized images stall Largest Contentful Paint (LCP) past four seconds.',
          'On Meta Ads, bounced clicks starve your pixel of conversion events. On Google Search, slow landing page experience lowers Quality Score—forcing you to bid higher per click for the exact same ad position.',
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
    title: '5 Signs Your Business Has Outgrown Spreadsheets and Needs Custom ERP Management',
    seoTitle: '5 Signs Your Business Needs Custom ERP Systems | Aurexon',
    seoDescription:
      'Outgrowing disconnected Excel sheets? Discover the five operational signals that justify custom ERP management and real-time KPI dashboards.',
    publishedAt: '2026-11-09',
    readTime: '7 min read',
    category: 'Operations',
    excerpt:
      'Excel scales brilliantly until multiple departments maintain conflicting versions of stock, quotations, and invoices. Spot the five inflection points before errors compound.',
    keywords: [
      'custom ERP development for SMEs',
      'ERP implementation and management services',
      'real-time business intelligence dashboard',
    ],
    relatedServiceSlugs: ['erp-management', 'custom-dashboards'],
    sections: [
      {
        heading: 'Five Signals Your Spreadsheet Stack Is Slowing Growth',
        paragraphs: [
          'Spreadsheets feel free until the hidden cost of manual copy-paste errors, delayed invoicing, and unbilled inventory exceeds the investment of a centralized ERP system. Watch for these five operational bottlenecks:',
        ],
        bullets: [
          '1. Multiple team members maintain separate "Final_v4" stock or pricing files.',
          '2. Website enquiries and WhatsApp orders must be re-typed manually into billing software.',
          '3. Sales closes deals without knowing real-time multi-warehouse stock availability.',
          '4. GST/tax invoicing, vendor payables, and HR attendance live in unconnected silos.',
          '5. Founders wait until Monday afternoon to learn last week’s actual net cashflow.',
        ],
      },
      {
        heading: 'Rolling Out Custom ERP Without Disrupting Daily Operations',
        paragraphs: [
          'Successful SME ERP rollouts start by sanitizing legacy SKU, vendor, and ledger sheets in staging before turning on role-based approvals and automated web/WhatsApp order sync.',
        ],
        inlineLink: {
          label: 'Explore Custom ERP Management & Integration',
          href: '/services/erp-management',
        },
      },
      {
        heading: 'Surfacing Live ERP Truth on Executive KPI Dashboards',
        paragraphs: [
          'Once inventory, billing, and sales pipelines live inside a structured ERP database, custom role-secured dashboards replace manual weekly spreadsheet reporting with live margin, stock-turn, and ROAS visibility.',
        ],
        inlineLink: {
          label: 'Inspect Custom Executive KPI Dashboards',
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
          'Instead of guessing which angles to put paid budget behind, strong social media management publishes weekly Reels and LinkedIn carousels first—then scales the highest-retention organic winners directly into paid campaigns.',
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
