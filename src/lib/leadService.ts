import { SERVICES, type ServiceSlug } from '@/data/services';

export const MAX_BRIEF_LENGTH = 2000;

export interface QuotePayload {
  fullName: string;
  workEmail: string;
  phone: string;
  companyName: string;
  selectedServices: ServiceSlug[];
  projectBrief: string;
  websiteUrl: string;
  companyFax: string;
}

export interface QuoteValidationErrors {
  fullName?: string;
  workEmail?: string;
  phone?: string;
  selectedServices?: string;
  projectBrief?: string;
}

export interface QuoteSubmissionResult {
  ok: boolean;
  mode: 'webhook' | 'fallback' | 'honeypot_dropped' | 'validation_error';
  referenceId: string;
  errors?: QuoteValidationErrors;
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

  if (payload.selectedServices.length === 0) {
    errors.selectedServices = 'Select at least one capability pillar to scope.';
  }

  if (trimmedBrief.length < 10) {
    errors.projectBrief = 'Please share a brief overview of your goals (at least 10 characters).';
  } else if (trimmedBrief.length > MAX_BRIEF_LENGTH) {
    errors.projectBrief = `Project brief cannot exceed ${MAX_BRIEF_LENGTH} characters.`;
  }

  return errors;
}

function generateReferenceId(): string {
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);
  return `AXN-${randomSuffix}`;
}

export async function submitQuoteRequest(
  payload: QuotePayload
): Promise<QuoteSubmissionResult> {
  const referenceId = generateReferenceId();

  // Silently drop automated bot submissions that populate hidden honeypot inputs
  if (payload.websiteUrl.trim().length > 0 || payload.companyFax.trim().length > 0) {
    return {
      ok: true,
      mode: 'honeypot_dropped',
      referenceId,
    };
  }

  const errors = validateQuotePayload(payload);
  if (Object.keys(errors).length > 0) {
    return {
      ok: false,
      mode: 'validation_error',
      referenceId,
      errors,
    };
  }

  const webhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    return {
      ok: true,
      mode: 'fallback',
      referenceId,
    };
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 8000);

  try {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        referenceId,
        fullName: payload.fullName.trim(),
        workEmail: payload.workEmail.trim(),
        phone: payload.phone.trim(),
        companyName: payload.companyName.trim(),
        selectedServices: payload.selectedServices,
        projectBrief: payload.projectBrief.trim(),
        submittedAt: new Date().toISOString(),
        source: 'aurexon.tech/contact',
      }),
      signal: controller.signal,
    });

    if (!response.ok) {
      return {
        ok: true,
        mode: 'fallback',
        referenceId,
      };
    }

    return {
      ok: true,
      mode: 'webhook',
      referenceId,
    };
  } catch {
    return {
      ok: true,
      mode: 'fallback',
      referenceId,
    };
  } finally {
    window.clearTimeout(timeoutId);
  }
}
