import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';

export const MAX_BRIEF_LENGTH = 2000;

export type LeadSubmissionMode =
  | 'webhook'
  | 'email'
  | 'fallback'
  | 'honeypot_dropped'
  | 'validation_error';

export interface QuotePayload {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  selectedServices: ServiceSlug[];
  customSelected?: boolean;
  customRequirement?: string;
  projectBrief: string;
  websiteUrl: string;
  companyFax: string;
}

export interface QuoteValidationErrors {
  fullName?: string;
  workEmail?: string;
  phone?: string;
  selectedServices?: string;
  customRequirement?: string;
  projectBrief?: string;
}

export interface QuoteSubmissionResult {
  ok: boolean;
  mode: LeadSubmissionMode;
  referenceId: string;
  errors?: QuoteValidationErrors;
}

export interface CareerApplicationPayload {
  roleTitle: string;
  applicantName: string;
  email: string;
  phone: string;
  portfolioUrl: string;
  note: string;
  websiteUrl: string;
}

export interface CareerValidationErrors {
  applicantName?: string;
  email?: string;
  phone?: string;
  portfolioUrl?: string;
  note?: string;
}

export interface CareerSubmissionResult {
  ok: boolean;
  mode: LeadSubmissionMode;
  referenceId: string;
  errors?: CareerValidationErrors;
}

const VALID_SERVICE_SLUGS = new Set<ServiceSlug>(SERVICES.map((service) => service.slug));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_FORMAT_REGEX = /^[+\d\s()-]{7,24}$/;

export function isValidServiceSlug(value: string | null): value is ServiceSlug {
  if (!value) return false;
  return VALID_SERVICE_SLUGS.has(value as ServiceSlug);
}

export function validateQuotePayload(payload: QuotePayload): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};
  const trimmedName = payload.fullName.trim();
  const trimmedEmail = payload.workEmail.trim();
  const trimmedPhone = payload.phone.trim();
  const digitCount = trimmedPhone.replace(/\D/g, '').length;
  const trimmedBrief = payload.projectBrief.trim();

  if (trimmedName.length < 2 || trimmedName.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.workEmail = 'Please enter a valid work email address.';
  }

  if (!PHONE_FORMAT_REGEX.test(trimmedPhone) || digitCount < 7 || digitCount > 16) {
    errors.phone = 'Please enter a valid phone or WhatsApp number (7–16 digits).';
  }

  if (payload.selectedServices.length === 0 && !payload.customSelected) {
    errors.selectedServices = 'Select at least one capability pillar or Custom Requirement.';
  }

  const trimmedCustom = payload.customRequirement?.trim() ?? '';
  if (payload.customSelected && trimmedCustom.length < 3) {
    errors.customRequirement = 'Please enter your custom requirement (at least 3 characters).';
  } else if (trimmedCustom.length > 160) {
    errors.customRequirement = 'Custom requirement cannot exceed 160 characters.';
  }

  if (trimmedBrief.length < 10) {
    errors.projectBrief = 'Please share a brief overview of your goals (at least 10 characters).';
  } else if (trimmedBrief.length > MAX_BRIEF_LENGTH) {
    errors.projectBrief = `Project brief cannot exceed ${MAX_BRIEF_LENGTH} characters.`;
  }

  return errors;
}

interface EmailDispatchMeta {
  subject: string;
  replyTo: string;
  fields: Record<string, string>;
}

async function dispatchSubmission(
  referenceId: string,
  webhookPayload: Record<string, unknown>,
  emailMeta: EmailDispatchMeta
): Promise<{ ok: true; mode: 'webhook' | 'email' | 'fallback'; referenceId: string }> {
  const customWebhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL?.trim();
  const web3FormsKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY?.trim();

  const useWebhook = Boolean(customWebhookUrl && customWebhookUrl.length > 0);
  const useWeb3Forms = !useWebhook && Boolean(web3FormsKey && web3FormsKey.length > 0);

  const endpointUrl = useWebhook
    ? (customWebhookUrl as string)
    : useWeb3Forms
      ? 'https://api.web3forms.com/submit'
      : `https://formsubmit.co/ajax/${SITE_CONFIG.email}`;

  const bodyPayload = useWebhook
    ? webhookPayload
    : useWeb3Forms
      ? {
          access_key: web3FormsKey,
          subject: emailMeta.subject,
          from_name: 'Aurexon Website',
          replyto: emailMeta.replyTo,
          ...emailMeta.fields,
        }
      : {
          ...emailMeta.fields,
          _replyto: emailMeta.replyTo,
          _subject: emailMeta.subject,
          _template: 'table',
          _captcha: 'false',
        };

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(endpointUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(bodyPayload),
      signal: controller.signal,
    });

    if (!response.ok) {
      return { ok: true, mode: 'fallback', referenceId };
    }

    if (!useWebhook) {
      const data = (await response.json().catch(() => null)) as {
        success?: boolean | string;
      } | null;
      const delivered = data?.success === true || data?.success === 'true';
      if (!delivered) {
        return { ok: true, mode: 'fallback', referenceId };
      }
    }

    return {
      ok: true,
      mode: useWebhook ? 'webhook' : 'email',
      referenceId,
    };
  } catch {
    return { ok: true, mode: 'fallback', referenceId };
  } finally {
    window.clearTimeout(timeoutId);
  }
}

export async function submitQuoteRequest(
  payload: QuotePayload
): Promise<QuoteSubmissionResult> {
  const referenceId = `AXN-${Math.floor(100000 + Math.random() * 900000)}`;

  if (payload.websiteUrl.trim().length > 0 || payload.companyFax.trim().length > 0) {
    return { ok: true, mode: 'honeypot_dropped', referenceId };
  }

  const errors = validateQuotePayload(payload);
  if (Object.keys(errors).length > 0) {
    return { ok: false, mode: 'validation_error', referenceId, errors };
  }

  const trimmedCustom = payload.customSelected ? payload.customRequirement?.trim() ?? '' : '';
  const selectedServiceNames = payload.selectedServices.map(
    (slug) => SERVICES.find((item) => item.slug === slug)?.name ?? slug
  );
  const selectedLabels = (
    trimmedCustom
      ? [...selectedServiceNames, `Custom: ${trimmedCustom}`]
      : selectedServiceNames
  ).join(', ');
  const submittedAt = new Date().toISOString();

  return dispatchSubmission(
    referenceId,
    {
      referenceId,
      fullName: payload.fullName.trim(),
      workEmail: payload.workEmail.trim(),
      phone: payload.phone.trim(),
      companyName: payload.companyName.trim(),
      selectedServices: payload.selectedServices,
      ...(trimmedCustom ? { customRequirement: trimmedCustom } : {}),
      projectBrief: payload.projectBrief.trim(),
      submittedAt,
      source: 'aurexon.tech/contact',
    },
    {
      subject: `New Aurexon Contact Enquiry (${referenceId}) — ${payload.fullName.trim()}`,
      replyTo: payload.workEmail.trim(),
      fields: {
        referenceId,
        name: payload.fullName.trim(),
        email: payload.workEmail.trim(),
        phone: payload.phone.trim(),
        company: payload.companyName.trim() || 'Not specified',
        capabilities: selectedLabels,
        ...(trimmedCustom ? { customRequirement: trimmedCustom } : {}),
        message: payload.projectBrief.trim(),
        submittedAt,
        source: 'aurexon.tech/contact',
      },
    }
  );
}

export async function submitCareerApplication(
  payload: CareerApplicationPayload
): Promise<CareerSubmissionResult> {
  const referenceId = `APP-${Math.floor(100000 + Math.random() * 900000)}`;

  if (payload.websiteUrl.trim().length > 0) {
    return { ok: true, mode: 'honeypot_dropped', referenceId };
  }

  const errors: CareerValidationErrors = {};
  if (payload.applicantName.trim().length < 2) {
    errors.applicantName = 'Please enter your full name.';
  }
  if (!EMAIL_REGEX.test(payload.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = payload.phone.trim().replace(/\D/g, '').length;
  if (!PHONE_FORMAT_REGEX.test(payload.phone.trim()) || digits < 7 || digits > 16) {
    errors.phone = 'Please enter a valid phone or WhatsApp number.';
  }
  if (payload.portfolioUrl.trim().length < 5) {
    errors.portfolioUrl = 'Please share a link to your portfolio, GitHub, or LinkedIn.';
  }
  if (payload.note.trim().length < 10) {
    errors.note = 'Please share a short note on work you have shipped (at least 10 characters).';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, mode: 'validation_error', referenceId, errors };
  }

  const submittedAt = new Date().toISOString();

  return dispatchSubmission(
    referenceId,
    {
      referenceId,
      roleTitle: payload.roleTitle,
      applicantName: payload.applicantName.trim(),
      email: payload.email.trim(),
      phone: payload.phone.trim(),
      portfolioUrl: payload.portfolioUrl.trim(),
      note: payload.note.trim(),
      submittedAt,
      source: 'aurexon.tech/careers',
    },
    {
      subject: `Career Application (${referenceId}) — ${payload.roleTitle} — ${payload.applicantName.trim()}`,
      replyTo: payload.email.trim(),
      fields: {
        referenceId,
        role: payload.roleTitle,
        name: payload.applicantName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        portfolio: payload.portfolioUrl.trim(),
        message: payload.note.trim(),
        submittedAt,
        source: 'aurexon.tech/careers',
      },
    }
  );
}
