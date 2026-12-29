import type { ServiceSlug } from './services';

export interface CaseStudyMetric {
  label: string;
  value: string;
}

export interface CaseStudy {
  slug: string;
  index: string;
  clientSector: string;
  region: string;
  title: string;
  bottleneck: string;
  architecture: string;
  outcome: string;
  metrics: readonly CaseStudyMetric[];
  serviceSlugs: readonly ServiceSlug[];
}

export const CASE_STUDIES: readonly CaseStudy[] = [
  {
    slug: 'd2c-roas-and-checkout-velocity',
    index: '01',
    clientSector: 'D2C Lifestyle & Apparel',
    region: 'India · Pan-National',
    title: 'Sub-2s Storefront + Meta CAPI + WhatsApp Cart Recovery',
    bottleneck:
      'Paid Meta and Google Shopping campaigns drove traffic to a slow 4.8-second mobile storefront. Browser pixel signal loss inflated reported CPA while 68% of abandoned carts received zero automated follow-up.',
    architecture:
      'Rebuilt high-intent landing funnels for sub-1.6s mobile LCP, wired server-side Meta Conversions API (CAPI) + Google Enhanced Conversions, produced 18 hook-tested UGC creative variations, and deployed an official WhatsApp Business API cart recovery bot with COD/UPI quick-checkout links.',
    outcome:
      'Blended ROAS climbed from 1.9x to 3.4x within 60 days while recovering 24% of abandoned checkouts automatically on WhatsApp.',
    metrics: [
      { label: 'Blended ROAS', value: '3.4x' },
      { label: 'Cart Recovery Rate', value: '24%' },
      { label: 'Mobile LCP Speed', value: '1.5s' },
    ],
    serviceSlugs: ['performance-marketing', 'branding-creative', 'website-development', 'whatsapp-bot-for-business'],
  },
  {
    slug: 'sme-spreadsheet-to-erp-unification',
    index: '02',
    clientSector: 'Industrial B2B Manufacturing',
    region: 'Vadodara, Gujarat · Global Export',
    title: 'Excel-to-ERP Migration + Live Executive KPI Portal',
    bottleneck:
      'Sales enquiries arrived across phone calls, WhatsApp chats, and website forms, while warehouse inventory and GST billing lived in 14 disconnected Excel sheets, causing stock discrepancies and 20+ hours of manual weekly reconciliation.',
    architecture:
      'Sanitized legacy SKU and vendor masters into a unified custom ERP with strict role-based approval gates, connected website quote forms and official WhatsApp API qualification straight to ERP lead/order creation, and launched a real-time executive dashboard for cashflow, receivables, and multi-warehouse stock.',
    outcome:
      'Saved 20+ staff hours weekly, eliminated stockout surprises, and gave leadership instant visibility across orders, margins, and rep follow-ups.',
    metrics: [
      { label: 'Manual Work Saved', value: '20+ hrs/wk' },
      { label: 'Lead-to-ERP Sync', value: '100% Auto' },
      { label: 'Inventory Accuracy', value: '99.4%' },
    ],
    serviceSlugs: ['erp-management', 'custom-dashboards', 'whatsapp-bot-for-business'],
  },
  {
    slug: 'b2b-linkedin-and-whatsapp-pipeline',
    index: '03',
    clientSector: 'Enterprise B2B Services & SaaS',
    region: 'India · UAE · UK',
    title: 'LinkedIn Executive Demand + Conversion Identity Redesign',
    bottleneck:
      'Outbound cold email yield was falling, brand positioning looked generic compared to regional competitors, and inbound prospects waited 6–12 hours for a sales reply, losing deals to faster responders.',
    architecture:
      'Crafted an obsidian architectural brand identity and conversion messaging framework, launched founder-led LinkedIn B2B content and short-form video series, engineered a Next.js static authority portal, and connected an instant WhatsApp API bot that qualifies scope and books discovery slots in under 60 seconds.',
    outcome:
      'Doubled qualified inbound demo bookings (2.1x) within 90 days and cut initial buyer response time from hours to under 3 seconds.',
    metrics: [
      { label: 'Inbound Demos', value: '2.1x' },
      { label: 'First Response SLA', value: '< 3 sec' },
      { label: 'Pipeline Attribution', value: 'End-to-End' },
    ],
    serviceSlugs: ['social-media-marketing', 'branding-creative', 'website-development', 'whatsapp-bot-for-business'],
  },
];
