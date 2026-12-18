import type { ServiceSlug } from '@/data/services';

export const SERVICE_IMAGE_MAP: Record<ServiceSlug, { src: string; alt: string }> = {
  'performance-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon performance marketing and ROAS growth analytics studio',
  },
  'social-media-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon social media demand and creative strategy workspace',
  },
  'branding-creative': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon brand identity and creative production desk',
  },
  'website-development': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon sub-2-second Next.js web engineering workstation',
  },
  'custom-dashboards': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon executive KPI and BI dashboard engineering studio',
  },
  'whatsapp-bot-for-business': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon official WhatsApp Business API automation and order confirmation flow',
  },
  'erp-management': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon custom ERP inventory and order synchronization workstation',
  },
};
