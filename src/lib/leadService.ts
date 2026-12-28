import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';

export const MAX_BRIEF_LENGTH = 2000;
export const MAX_RESUME_SIZE_BYTES = 4 * 1024 * 1024;
export const ALLOWED_RESUME_ACCEPT =
  '.pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document';

const ALLOWED_RESUME_EXT_REGEX = /\.(pdf|doc|docx)$/i;

export function validateResumeFile(file: File | null): string | undefined {
  if (!file) return undefined;
  if (!ALLOWED_RESUME_EXT_REGEX.test(file.name)) {
    return 'Please upload a PDF, DOC, or DOCX file.';
  }
  if (file.size === 0) {
    return 'The selected resume file appears to be empty.';
  }
  if (file.size > MAX_RESUME_SIZE_BYTES) {
    return 'Resume file size must be 4 MB or smaller.';
  }
  return undefined;
}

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
  resume?: File | null;
  websiteUrl: string;
}

export interface CareerValidationErrors {
  applicantName?: string;
  email?: string;
  phone?: string;
  portfolioUrl?: string;
  note?: string;
  resume?: string;
}

export interface CareerSubmissionResult {
  ok: boolean;
  mode: LeadSubmissionMode;
  referenceId: string;
  errors?: CareerValidationErrors;
}

const VALID_SERVICE_SLUGS = new Set<ServiceSlug>(SERVICES.map((service) => service.slug));
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
export const INDIAN_PHONE_PREFIX = '+91 ';
const INDIAN_PHONE_REGEX = /^\+91 \d{5} \d{5}$/;

export function extractIndianPhoneDigits(raw: string): string {
  const trimmed = raw.trimStart();
  let digits = raw.replace(/\D/g, '');

  if (trimmed.startsWith('+91')) {
    digits = digits.slice(2);
  }

  if (digits.length > 10 && digits.startsWith('91')) {
    digits = digits.slice(2);
  }
  if (digits.length === 11 && digits.startsWith('0')) {
    digits = digits.slice(1);
  }

  return digits.slice(0, 10);
}

export function formatIndianPhoneInput(raw: string): string {
  const trimmed = raw.trimStart();
  const local = extractIndianPhoneDigits(raw);

  if (local.length === 0) {
    return raw === INDIAN_PHONE_PREFIX || (trimmed.startsWith('+91') && raw.endsWith(' '))
      ? INDIAN_PHONE_PREFIX
      : '';
  }

  if (local.length <= 5) {
    return `${INDIAN_PHONE_PREFIX}${local}`;
  }

  return `${INDIAN_PHONE_PREFIX}${local.slice(0, 5)} ${local.slice(5)}`;
}

export function validateIndianPhone(phone: string): string | undefined {
  if (!INDIAN_PHONE_REGEX.test(phone.trim())) {
    return 'Please enter exactly 10 digits after +91 (e.g. +91 82717 35190).';
  }
  return undefined;
}

export function isValidServiceSlug(value: string | null): value is ServiceSlug {
  if (!value) return false;
  return VALID_SERVICE_SLUGS.has(value as ServiceSlug);
}

export function validateQuotePayload(payload: QuotePayload): QuoteValidationErrors {
  const errors: QuoteValidationErrors = {};
  const trimmedName = payload.fullName.trim();
  const trimmedEmail = payload.workEmail.trim();
  const trimmedBrief = payload.projectBrief.trim();

  if (trimmedName.length < 2 || trimmedName.length > 120) {
    errors.fullName = 'Please enter your full name (2–120 characters).';
  }

  if (!EMAIL_REGEX.test(trimmedEmail)) {
    errors.workEmail = 'Please enter a valid work email address.';
  }

  const phoneError = validateIndianPhone(payload.phone);
  if (phoneError) {
    errors.phone = phoneError;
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
  attachment?: File | null;
}

async function postJsonRequest(
  url: string,
  payload: Record<string, unknown>,
  options: { corsSimpleText?: boolean; modeNoCors?: boolean } = {}
): Promise<boolean> {
  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 10000);

  try {
    const response = await fetch(url, {
      method: 'POST',
      ...(options.modeNoCors ? { mode: 'no-cors' as const } : {}),
      headers: options.corsSimpleText
        ? { 'Content-Type': 'text/plain;charset=utf-8' }
        : { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    if (options.modeNoCors) {
      return response.type === 'opaque' || response.ok;
    }

    if (!response.ok) {
      return false;
    }

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      ok?: boolean;
    } | null;

    if (!data) return true;
    if (data.success !== undefined) {
      return data.success === true || data.success === 'true';
    }
    if (data.ok !== undefined) {
      return data.ok === true;
    }
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function postWeb3Forms(accessKey: string, emailMeta: EmailDispatchMeta): Promise<boolean> {
  return postJsonRequest('https://api.web3forms.com/submit', {
    access_key: accessKey,
    subject: emailMeta.subject,
    from_name: 'Aurexon Website',
    replyto: emailMeta.replyTo,
    ...emailMeta.fields,
  });
}

async function postFormSubmitMultipart(
  recipientEmail: string,
  emailMeta: EmailDispatchMeta,
  attachment: File
): Promise<boolean> {
  const formData = new FormData();
  for (const [key, value] of Object.entries(emailMeta.fields)) {
    formData.append(key, value);
  }
  formData.append('_replyto', emailMeta.replyTo);
  formData.append('_subject', emailMeta.subject);
  formData.append('_template', 'table');
  formData.append('_captcha', 'false');
  formData.append('attachment', attachment, attachment.name);

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), 20000);

  try {
    // Do NOT set Content-Type manually so the browser injects the multipart boundary.
    const response = await fetch(`https://formsubmit.co/ajax/${recipientEmail}`, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
      },
      body: formData,
      signal: controller.signal,
    });

    if (!response.ok) {
      return false;
    }

    const data = (await response.json().catch(() => null)) as {
      success?: boolean | string;
      ok?: boolean;
    } | null;

    if (!data) return true;
    if (data.success !== undefined) {
      return data.success === true || data.success === 'true';
    }
    if (data.ok !== undefined) {
      return data.ok === true;
    }
    return true;
  } catch {
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function postFormSubmit(recipientEmail: string, emailMeta: EmailDispatchMeta): Promise<boolean> {
  if (emailMeta.attachment) {
    return postFormSubmitMultipart(recipientEmail, emailMeta, emailMeta.attachment);
  }
  return postJsonRequest(`https://formsubmit.co/ajax/${recipientEmail}`, {
    ...emailMeta.fields,
    _replyto: emailMeta.replyTo,
    _subject: emailMeta.subject,
    _template: 'table',
    _captcha: 'false',
  });
}

async function dispatchSubmission(
  referenceId: string,
  webhookPayload: Record<string, unknown>,
  emailMeta: EmailDispatchMeta
): Promise<{ ok: true; mode: 'webhook' | 'email' | 'fallback'; referenceId: string }> {
  const customWebhookUrl = process.env.NEXT_PUBLIC_LEAD_WEBHOOK_URL?.trim();
  const web3FormsKey = process.env.NEXT_PUBLIC_BACKUP_WEB3FORMS_KEY?.trim();

  // Route every form submission exclusively to SITE_CONFIG.formEmail (aurexontechno@gmail.com).
  // Free Web3Forms plans reject binary file attachments, so use FormSubmit multipart whenever a file is attached.
  const useWeb3Forms = Boolean(web3FormsKey) && !emailMeta.attachment;
  const tasks: Array<{ kind: 'webhook' | 'email'; promise: Promise<boolean> }> = [
    {
      kind: 'email',
      promise: useWeb3Forms
        ? postWeb3Forms(web3FormsKey as string, emailMeta)
        : postFormSubmit(SITE_CONFIG.formEmail, emailMeta),
    },
  ];

  if (customWebhookUrl) {
    const isAppsScript = customWebhookUrl.includes('script.google.com');
    tasks.push({
      kind: 'webhook',
      promise: postJsonRequest(customWebhookUrl, webhookPayload, {
        corsSimpleText: isAppsScript,
        modeNoCors: isAppsScript,
      }),
    });
  }

  const settled = await Promise.all(
    tasks.map(async (task) => ({
      kind: task.kind,
      ok: await task.promise,
    }))
  );

  const succeededWebhook = settled.some((entry) => entry.kind === 'webhook' && entry.ok);
  const succeededEmail = settled.some((entry) => entry.kind === 'email' && entry.ok);

  if (succeededEmail) {
    return { ok: true, mode: 'email', referenceId };
  }
  if (succeededWebhook) {
    return { ok: true, mode: 'webhook', referenceId };
  }
  return { ok: true, mode: 'fallback', referenceId };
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
  const phoneError = validateIndianPhone(payload.phone);
  if (phoneError) {
    errors.phone = phoneError;
  }
  if (payload.portfolioUrl.trim().length < 5) {
    errors.portfolioUrl = 'Please share a link to your portfolio, GitHub, or LinkedIn.';
  }
  if (payload.note.trim().length < 10) {
    errors.note = 'Please share a short note on work you have shipped (at least 10 characters).';
  }

  const resumeError = validateResumeFile(payload.resume ?? null);
  if (resumeError) {
    errors.resume = resumeError;
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, mode: 'validation_error', referenceId, errors };
  }

  const submittedAt = new Date().toISOString();
  const resumeFile = payload.resume ?? null;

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
      ...(resumeFile ? { resumeFileName: resumeFile.name } : {}),
      submittedAt,
      source: 'aurexon.tech/careers',
    },
    {
      subject: `Career Application (${referenceId}) — ${payload.roleTitle} — ${payload.applicantName.trim()}`,
      replyTo: payload.email.trim(),
      attachment: resumeFile,
      fields: {
        referenceId,
        role: payload.roleTitle,
        name: payload.applicantName.trim(),
        email: payload.email.trim(),
        phone: payload.phone.trim(),
        portfolio: payload.portfolioUrl.trim(),
        ...(resumeFile ? { resumeFile: resumeFile.name } : {}),
        message: payload.note.trim(),
        submittedAt,
        source: 'aurexon.tech/careers',
      },
    }
  );
}
