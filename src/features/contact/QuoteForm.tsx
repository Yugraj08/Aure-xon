'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  MessageCircle,
  Share2,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';
import {
  isValidServiceSlug,
  MAX_BRIEF_LENGTH,
  submitQuoteRequest,
  type QuoteSubmissionResult,
  type QuoteValidationErrors,
} from '@/lib/leadService';

const SERVICE_ICON_MAP: Record<ServiceSlug, LucideIcon> = {
  'performance-marketing': TrendingUp,
  'social-media-marketing': Share2,
  'branding-creative': Sparkles,
  'website-development': Globe,
  'whatsapp-bot-for-business': MessageCircle,
  'erp-management': Layers,
  'custom-dashboards': BarChart3,
};

const QUICK_BRIEF_PROMPTS: readonly string[] = [
  'Audit our Meta/Google CPA & tracking.',
  'Sub-2s website synced with CRM.',
  'WhatsApp API bot & ERP sync.',
];

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get('service');

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>(() =>
    isValidServiceSlug(initialServiceParam) ? [initialServiceParam] : ['performance-marketing']
  );
  const [projectBrief, setProjectBrief] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [companyFax, setCompanyFax] = useState('');

  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<QuoteSubmissionResult | null>(null);

  useEffect(() => {
    const param = searchParams.get('service');
    if (isValidServiceSlug(param)) {
      setSelectedServices((prev) => (prev.includes(param) ? prev : [param, ...prev]));
    }
  }, [searchParams]);

  const toggleService = (slug: ServiceSlug) => {
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    if (errors.selectedServices) {
      setErrors((prev) => ({ ...prev, selectedServices: undefined }));
    }
  };

  const applyQuickPrompt = (snippet: string) => {
    setProjectBrief((prev) => {
      const trimmed = prev.trim();
      if (!trimmed) return snippet;
      if (trimmed.includes(snippet)) return prev;
      return `${trimmed}\n${snippet}`.slice(0, MAX_BRIEF_LENGTH);
    });
    if (errors.projectBrief) {
      setErrors((prev) => ({ ...prev, projectBrief: undefined }));
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);

    const result = await submitQuoteRequest({
      fullName,
      workEmail,
      phone,
      companyName,
      selectedServices,
      projectBrief,
      websiteUrl,
      companyFax,
    });

    setIsSubmitting(false);

    if (!result.ok && result.errors) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmission(result);
  };

  const resetForm = () => {
    setFullName('');
    setWorkEmail('');
    setPhone('');
    setCompanyName('');
    setProjectBrief('');
    setWebsiteUrl('');
    setCompanyFax('');
    setErrors({});
    setSubmission(null);
  };

  if (submission && submission.ok) {
    const isFallback = submission.mode === 'fallback';
    const prefilledSummary = [
      `Reference: ${submission.referenceId}`,
      `Name: ${fullName.trim()}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      `Email: ${workEmail.trim()}`,
      `Phone: ${phone.trim()}`,
      `Services: ${selectedServices.join(', ')}`,
      `Brief: ${projectBrief.trim()}`,
    ]
      .filter(Boolean)
      .join('\n');

    return (
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="space-y-6 py-2"
      >
        <div className="inline-flex items-center gap-2.5 rounded-full bg-[#EAF6EE] border border-[#176838]/20 px-3.5 py-1.5 text-[11.5px] font-semibold text-[#176838]">
          <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
          <span>Reference · {submission.referenceId}</span>
        </div>

        <div className="space-y-2.5">
          <h2 className="!text-[26px] sm:!text-[30px] !leading-tight text-[#111111]">
            {isFallback
              ? 'Your brief is validated—send it directly to our engineering desk.'
              : 'Request received. Your 72-hour audit begins now.'}
          </h2>
          <p className="text-[14.5px] leading-relaxed text-[#454840]">
            {isFallback
              ? 'Direct automated webhook delivery is currently offline in this environment. Reach our senior team instantly via email or WhatsApp below with your reference ID so zero time is lost.'
              : 'We have logged your capability selection and brief. A senior growth and systems architect will reply with your 72-hour scope roadmap.'}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <a
            href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
              `Contact Enquiry ${submission.referenceId}`
            )}&body=${encodeURIComponent(prefilledSummary)}`}
            className="group rounded-2xl bg-[#FBF4EC] border border-[#DB5801]/25 hover:border-[#DB5801]/55 p-4 space-y-1 touch-manipulation active:scale-[0.985] transition-all"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E7167]">
              Direct Email
            </div>
            <div className="text-[15px] font-semibold text-[#DB5801] inline-flex items-center gap-1">
              <span>{SITE_CONFIG.email}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
          </a>

          <a
            href={`${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(prefilledSummary)}`}
            target="_blank"
            rel="noopener noreferrer"
            className="group rounded-2xl bg-[#EAF6EE] border border-[#176838]/20 hover:border-[#176838]/45 p-4 space-y-1 touch-manipulation active:scale-[0.985] transition-all"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E7167]">
              WhatsApp Instant Handoff
            </div>
            <div className="text-[15px] font-semibold text-[#176838] inline-flex items-center gap-1">
              <span>{SITE_CONFIG.whatsappDisplay}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </div>
          </a>
        </div>

        <div className="pt-2">
          <button
            type="button"
            onClick={resetForm}
            className="btn-secondary touch-manipulation active:scale-[0.98]"
          >
            Submit another enquiry
          </button>
        </div>
      </motion.div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-8">
      {/* Hidden anti-spam honeypot fields */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="website_url">Website URL</label>
        <input
          id="website_url"
          name="website_url"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={websiteUrl}
          onChange={(e) => setWebsiteUrl(e.target.value)}
        />
        <label htmlFor="company_fax">Company Fax</label>
        <input
          id="company_fax"
          name="company_fax"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={companyFax}
          onChange={(e) => setCompanyFax(e.target.value)}
        />
      </div>

      {/* Configurator Header & Live Availability Indicator */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#111111]/[0.08]">
        <div>
          <div className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#DB5801]">
            Interactive Project Brief
          </div>
          <h2 className="!text-[22px] sm:!text-[24px] text-[#111111] mt-1">
            Tell us what you are building
          </h2>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF6EE] border border-[#176838]/15 px-3 py-1 text-[11px] font-semibold text-[#176838]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#1F9D55] animate-pulse" aria-hidden="true" />
          <span>72h Turnaround</span>
        </span>
      </div>

      {/* Step 1: Visual Capability Pill Matrix */}
      <div className="space-y-3.5">
        <div className="flex items-center justify-between gap-4">
          <span
            id="capabilities-group-label"
            className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#454840]"
          >
            Select Capabilities to Scope *
          </span>
          <span className="rounded-full bg-[#FBF4EC] border border-[#DB5801]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#DB5801] tabular-nums">
            {selectedServices.length} selected
          </span>
        </div>

        <div
          role="group"
          aria-labelledby="capabilities-group-label"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {SERVICES.map((service) => {
            const isSelected = selectedServices.includes(service.slug);
            const Icon = SERVICE_ICON_MAP[service.slug];
            return (
              <button
                key={service.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service.slug)}
                className={`group rounded-xl border p-3.5 flex items-center justify-between gap-3 text-left transition-all duration-200 touch-manipulation active:scale-[0.985] ${
                  isSelected
                    ? 'bg-[#FBF4EC] border-[#DB5801]/55 shadow-[0_6px_18px_rgba(219,88,1,0.08)]'
                    : 'bg-[#F3F3EC]/60 border-[#111111]/[0.09] hover:bg-[#F3F3EC] hover:border-[#111111]/[0.20]'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0">
                  <span
                    className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#DB5801] text-white border-[#DB5801]'
                        : 'bg-white text-[#454840] border-[#111111]/[0.08] group-hover:text-[#DB5801]'
                    }`}
                    aria-hidden="true"
                  >
                    <Icon className="h-4 w-4" />
                  </span>
                  <div className="min-w-0">
                    <div
                      className={`text-[13.5px] font-semibold leading-tight truncate transition-colors ${
                        isSelected ? 'text-[#111111]' : 'text-[#111111]'
                      }`}
                    >
                      {service.name}
                    </div>
                    <div className="text-[11px] text-[#6E7167] truncate mt-0.5">
                      {service.shortTitle}
                    </div>
                  </div>
                </div>

                <span
                  className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-all ${
                    isSelected
                      ? 'border-[#DB5801] bg-[#DB5801] text-white'
                      : 'border-[#111111]/[0.18] bg-white text-transparent'
                  }`}
                  aria-hidden="true"
                >
                  <Check className="h-3.5 w-3.5" />
                </span>
              </button>
            );
          })}
        </div>

        {errors.selectedServices ? (
          <p role="alert" className="text-[12.5px] font-medium text-[#DB5801]">
            {errors.selectedServices}
          </p>
        ) : null}
      </div>

      {/* Step 2: Decision-Maker Inset Fields */}
      <div className="space-y-4">
        <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#454840]">
          Decision-Maker Details
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <div className="space-y-1.5">
            <label
              htmlFor="fullName"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
            >
              Full Name *
            </label>
            <input
              id="fullName"
              name="fullName"
              type="text"
              required
              autoComplete="name"
              value={fullName}
              onChange={(e) => {
                setFullName(e.target.value);
                if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
              }}
              placeholder="e.g. Aarav Patel"
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] placeholder:text-[#6E7167] focus:outline-none transition-all"
            />
            {errors.fullName ? (
              <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="workEmail"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
            >
              Work Email *
            </label>
            <input
              id="workEmail"
              name="workEmail"
              type="email"
              required
              autoComplete="email"
              value={workEmail}
              onChange={(e) => {
                setWorkEmail(e.target.value);
                if (errors.workEmail) setErrors((prev) => ({ ...prev, workEmail: undefined }));
              }}
              placeholder="founder@company.com"
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] placeholder:text-[#6E7167] focus:outline-none transition-all"
            />
            {errors.workEmail ? (
              <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
                {errors.workEmail}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="phone"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
            >
              Phone / WhatsApp *
            </label>
            <input
              id="phone"
              name="phone"
              type="tel"
              required
              autoComplete="tel"
              value={phone}
              onChange={(e) => {
                setPhone(e.target.value);
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              placeholder="+91 8271735190"
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] placeholder:text-[#6E7167] focus:outline-none transition-all"
            />
            {errors.phone ? (
              <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="companyName"
              className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
            >
              Company / Brand Name
            </label>
            <input
              id="companyName"
              name="companyName"
              type="text"
              autoComplete="organization"
              value={companyName}
              onChange={(e) => setCompanyName(e.target.value)}
              placeholder="Optional"
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] placeholder:text-[#6E7167] focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Step 3: Project Brief + One-Tap Starter Prompts */}
      <div className="space-y-2.5">
        <div className="flex items-center justify-between gap-3">
          <label
            htmlFor="projectBrief"
            className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
          >
            Bottlenecks &amp; Goals *
          </label>
          <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#6E7167] tabular-nums">
            {projectBrief.length} / {MAX_BRIEF_LENGTH}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2 pb-1">
          {QUICK_BRIEF_PROMPTS.map((snippet) => (
            <button
              key={snippet}
              type="button"
              onClick={() => applyQuickPrompt(snippet)}
              className="rounded-full bg-[#F3F3EC] hover:bg-[#FBF4EC] border border-[#111111]/[0.09] hover:border-[#DB5801]/35 px-3 py-1.5 text-[11px] font-medium text-[#454840] hover:text-[#DB5801] touch-manipulation active:scale-95 transition-all"
            >
              + {snippet.replace(/\.$/, '')}
            </button>
          ))}
        </div>

        <textarea
          id="projectBrief"
          name="projectBrief"
          rows={4}
          maxLength={MAX_BRIEF_LENGTH}
          required
          value={projectBrief}
          onChange={(e) => {
            setProjectBrief(e.target.value);
            if (errors.projectBrief) setErrors((prev) => ({ ...prev, projectBrief: undefined }));
          }}
          placeholder="Tell us about your current ad spend, website/store stack, WhatsApp follow-up volume, or spreadsheet/ERP bottlenecks..."
          className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] p-4 text-[16px] sm:text-[15px] text-[#111111] placeholder:text-[#6E7167] focus:outline-none transition-all resize-y"
        />
        {errors.projectBrief ? (
          <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
            {errors.projectBrief}
          </p>
        ) : null}
      </div>

      {/* Submit Bar */}
      <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full sm:w-auto justify-center touch-manipulation active:scale-[0.98] disabled:opacity-60"
        >
          <span>{isSubmitting ? 'Validating & Sending...' : 'Send Message & Request Audit'}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="text-[12px] text-[#6E7167]">
          Direct desk: {SITE_CONFIG.email} · No spam, ever.
        </span>
      </div>
    </form>
  );
}
