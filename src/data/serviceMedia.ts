import type { ServiceSlug } from '@/data/services';

export const SERVICE_IMAGE_MAP: Record<ServiceSlug, { src: string; alt: string }> = {
  'website-development': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon custom software, web application and backend API engineering desk in Vadodara',
  },
  'erp-management': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon custom ERP and CRM workflow engineering station',
  },
  'whatsapp-bot-for-business': {
    src: '/images/automation-workflow.webp',
    alt: 'Aurexon official WhatsApp Business API integration and scoped AI workflow station',
  },
  'custom-dashboards': {
    src: '/images/studio-engineering.webp',
    alt: 'Aurexon custom business dashboard and reporting software workspace',
  },
  'performance-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon supporting performance marketing and campaign tracking analytics',
  },
  'social-media-marketing': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon supporting social media and B2B LinkedIn content workspace',
  },
  'branding-creative': {
    src: '/images/growth-analytics.webp',
    alt: 'Aurexon brand identity, UI design system and creative asset desk',
  },
};
