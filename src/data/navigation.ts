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
  formEmail: string;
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
  formEmail: 'aurexontechno@gmail.com',
  whatsappDisplay: '+91 9265328571',
  whatsappHref: 'https://wa.me/919265328571',
  headquarters: '401, Shreeji, 4th Floor, Vasna Road, Vadodara - 391410',
  announcement: {
    text: 'Custom Software, Web Applications, ERP & AI Automation Engineered in Vadodara',
    ctaLabel: 'Contact Us',
    ctaHref: '/contact?service=custom',
  },
};

export const SERVICE_NAV_LINKS: readonly NavLinkItem[] = [
  {
    label: 'Website Development',
    href: '/services/website-development',
    description: 'Custom web applications, backend APIs, data architecture & technical SEO',
  },
  {
    label: 'ERP Management',
    href: '/services/erp-management',
    description: 'Custom ERP & CRM modules, role permissions, billing & legacy sync',
  },
  {
    label: 'WhatsApp Business API',
    href: '/services/whatsapp-bot-for-business',
    description: 'Official WhatsApp API integrations, webhooks & scoped AI workflows',
  },
  {
    label: 'Custom Dashboards',
    href: '/services/custom-dashboards',
    description: 'Custom business reporting portals, BI views & operational metrics',
  },
  {
    label: 'Performance Marketing',
    href: '/services/performance-marketing',
    description: 'Supporting Meta & Google acquisition connected to tracked lead pipelines',
  },
  {
    label: 'Social Media Marketing',
    href: '/services/social-media-marketing',
    description: 'Supporting LinkedIn B2B & Instagram brand channels for growth',
  },
  {
    label: 'Branding & Creative',
    href: '/services/branding-creative',
    description: 'Supporting product positioning, interface copy & visual identity systems',
  },
];

export const PRIMARY_NAV_LINKS: readonly NavLinkItem[] = [
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Insights', href: '/blog' },
  { label: 'About', href: '/about' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact Us', href: '/contact' },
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
