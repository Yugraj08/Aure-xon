export interface NavLinkItem {
  label: string;
  href: string;
  description?: string;
}

export interface GlobalHub {
  city: string;
  country: string;
  timeZone: string;
  label: string;
}

export interface SiteConfig {
  brandName: string;
  legalName: string;
  tagline: string;
  siteUrl: string;
  email: string;
  whatsappDisplay: string;
  whatsappHref: string;
  headquarters: string;
  announcement: {
    text: string;
    ctaLabel: string;
    ctaHref: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  brandName: 'Aurexon Technologies',
  legalName: 'Aurexon Technologies',
  tagline: 'BUILD · INNOVATE · GROW',
  siteUrl: 'https://www.aurexon.tech',
  email: 'info@aurexon.tech',
  whatsappDisplay: '+91 8271735190',
  whatsappHref: 'https://wa.me/918271735190',
  headquarters: '401, Shreeji, 4th Floor, Vasna Road, Vadodara - 391410',
  announcement: {
    text: 'Unified Growth, Web Engineering & Business Automation Under One Roof',
    ctaLabel: 'Get a quote',
    ctaHref: '/contact',
  },
};

export const SERVICE_NAV_LINKS: readonly NavLinkItem[] = [
  {
    label: 'Performance Marketing',
    href: '/services/performance-marketing',
    description: 'Meta Ads, Google Search & Shopping, GMB local lead pipelines',
  },
  {
    label: 'Social Media Marketing',
    href: '/services/social-media-marketing',
    description: 'LinkedIn B2B demand, Instagram Reels & short-form engines',
  },
  {
    label: 'Branding & Creative',
    href: '/services/branding-creative',
    description: 'Identity systems, UGC ad creatives & conversion messaging',
  },
  {
    label: 'Website Development',
    href: '/services/website-development',
    description: 'Custom web apps, Shopify/WooCommerce & sub-2s SEO architecture',
  },
  {
    label: 'WhatsApp Bot for Business',
    href: '/services/whatsapp-bot-for-business',
    description: 'Official WhatsApp API lead capture, booking & cart recovery',
  },
  {
    label: 'ERP Management',
    href: '/services/erp-management',
    description: 'Custom inventory, billing, HR & website-to-ERP automation',
  },
  {
    label: 'Custom Dashboards',
    href: '/services/custom-dashboards',
    description: 'Live executive KPI, ROAS & sales pipeline intelligence portals',
  },
];

export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Insights', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Get a quote', href: '/contact' },
];

export const GLOBAL_HUBS: readonly GlobalHub[] = [
  {
    city: 'Vadodara',
    country: 'IN',
    timeZone: 'Asia/Kolkata',
    label: 'HQ · IST',
  },
  {
    city: 'Dubai',
    country: 'AE',
    timeZone: 'Asia/Dubai',
    label: 'MENA · GST',
  },
  {
    city: 'London',
    country: 'UK',
    timeZone: 'Europe/London',
    label: 'EMEA · GMT',
  },
  {
    city: 'New York',
    country: 'US',
    timeZone: 'America/New_York',
    label: 'NA · EST',
  },
];

export const FOOTER_INSIGHT_LINKS: readonly NavLinkItem[] = [
  {
    label: 'WhatsApp App vs. Official API Bot',
    href: '/blog/whatsapp-business-api-vs-app-2026',
  },
  {
    label: 'How Sub-2s Speed Lowers Ad Costs',
    href: '/blog/page-speed-core-web-vitals-ad-roas',
  },
  {
    label: '5 Signs You Need Custom ERP',
    href: '/blog/signs-business-needs-custom-erp',
  },
  {
    label: 'Why UGC Creatives Outperform Agency Ads',
    href: '/blog/ugc-creatives-and-social-funnels',
  },
];
