'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  BarChart3,
  Check,
  CheckCircle2,
  Globe,
  Layers,
  MessageCircle,
  PenLine,
  Share2,
  Sparkles,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';
import {
  extractIndianPhoneDigits,
  formatIndianPhoneInput,
  INDIAN_PHONE_PREFIX,
  isValidServiceSlug,
  MAX_BRIEF_LENGTH,
  submitQuoteRequest,
  type QuoteSubmissionResult,
  type QuoteValidationErrors,
} from '@/lib/leadService';

const MAX_CUSTOM_REQUIREMENT_LENGTH = 160;

const SERVICE_ICON_MAP: Record<ServiceSlug, LucideIcon> = {
  'performance-marketing': TrendingUp,
  'social-media-marketing': Share2,
  'branding-creative': Sparkles,
  'website-development': Globe,
  'whatsapp-bot-for-business': MessageCircle,
  'erp-management': Layers,
  'custom-dashboards': BarChart3,
};

interface CapabilityOptionButtonProps {
  title: string;
  subtitle: string;
  icon: LucideIcon;
  selected: boolean;
  onToggle: () => void;
}

function CapabilityOptionButton({
  title,
  subtitle,
  icon: Icon,
  selected,
  onToggle,
}: CapabilityOptionButtonProps) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onToggle}
      className={`group rounded-xl border p-3.5 flex items-center justify-between gap-3 text-left transition-all duration-200 touch-manipulation active:scale-[0.985] ${
        selected
          ? 'bg-[#FBF4EC] border-[#DB5801]/55 shadow-[0_6px_18px_rgba(219,88,1,0.08)]'
          : 'bg-[#F3F3EC]/60 border-[#111111]/[0.09] hover:bg-[#F3F3EC] hover:border-[#111111]/[0.20]'
      }`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <span
          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border transition-colors ${
            selected
              ? 'bg-[#DB5801] text-white border-[#DB5801]'
              : 'bg-white text-[#454840] border-[#111111]/[0.08] group-hover:text-[#DB5801]'
          }`}
          aria-hidden="true"
        >
          <Icon className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <div className="text-[13.5px] font-semibold leading-tight truncate text-[#111111]">
            {title}
          </div>
          <div className="text-[11px] text-[#6E7167] truncate mt-0.5">{subtitle}</div>
        </div>
      </div>

      <span
        className={`h-5 w-5 shrink-0 rounded-md border flex items-center justify-center transition-all ${
          selected
            ? 'border-[#DB5801] bg-[#DB5801] text-white'
            : 'border-[#111111]/[0.18] bg-white text-transparent'
        }`}
        aria-hidden="true"
      >
        <Check className="h-3.5 w-3.5" />
      </span>
    </button>
  );
}

export function QuoteForm() {
  const searchParams = useSearchParams();
  const initialServiceParam = searchParams.get('service');
  const hasManualToggleRef = useRef(false);

  const [fullName, setFullName] = useState('');
  const [workEmail, setWorkEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [selectedServices, setSelectedServices] = useState<ServiceSlug[]>(() => {
    if (initialServiceParam === 'custom') return [];
    return isValidServiceSlug(initialServiceParam) ? [initialServiceParam] : [];
  });
  const [customSelected, setCustomSelected] = useState(
    () => initialServiceParam === 'custom'
  );
  const [customRequirement, setCustomRequirement] = useState('');
  const [projectBrief, setProjectBrief] = useState('');
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [companyFax, setCompanyFax] = useState('');

  const [errors, setErrors] = useState<QuoteValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<QuoteSubmissionResult | null>(null);

  useEffect(() => {
    const param = searchParams.get('service');
    if (param === 'custom') {
      setCustomSelected(true);
      if (!hasManualToggleRef.current) {
        setSelectedServices([]);
      }
      return;
    }
    if (isValidServiceSlug(param)) {
      setSelectedServices((prev) => (prev.includes(param) ? prev : [param, ...prev]));
    }
  }, [searchParams]);

  const toggleService = (slug: ServiceSlug) => {
    hasManualToggleRef.current = true;
    setSelectedServices((prev) =>
      prev.includes(slug) ? prev.filter((item) => item !== slug) : [...prev, slug]
    );
    if (errors.selectedServices) {
      setErrors((prev) => ({ ...prev, selectedServices: undefined }));
    }
  };

  const toggleCustom = () => {
    hasManualToggleRef.current = true;
    setCustomSelected((prev) => !prev);
    if (errors.selectedServices || errors.customRequirement) {
      setErrors((prev) => ({
        ...prev,
        selectedServices: undefined,
        customRequirement: undefined,
      }));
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
      customSelected,
      customRequirement,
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
    setCustomSelected(false);
    setCustomRequirement('');
    setProjectBrief('');
    setWebsiteUrl('');
    setCompanyFax('');
    setErrors({});
    setSubmission(null);
  };

  const totalSelectedCount = selectedServices.length + (customSelected ? 1 : 0);

  if (submission && submission.ok) {
    const isFallback = submission.mode === 'fallback';
    const serviceList = [
      ...selectedServices,
      customSelected && customRequirement.trim() ? `Custom: ${customRequirement.trim()}` : null,
    ]
      .filter(Boolean)
      .join(', ');
    const prefilledSummary = [
      `Reference: ${submission.referenceId}`,
      `Name: ${fullName.trim()}`,
      companyName.trim() ? `Company: ${companyName.trim()}` : null,
      `Email: ${workEmail.trim()}`,
      `Phone: ${phone.trim()}`,
      `Services: ${serviceList}`,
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
              : 'Request sent! Our engineering team has received your project brief.'}
          </h2>
          <p className="text-[14.5px] leading-relaxed text-[#454840]">
            {isFallback
              ? 'Could not reach the automated email relay right now. Tap Email or WhatsApp below with your prefilled brief so zero time is lost.'
              : `We have delivered your capability scope and brief to ${SITE_CONFIG.formEmail}. A senior software architect from our Vadodara team will follow up to schedule scoping.`}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <a
            href={`mailto:${SITE_CONFIG.formEmail}?subject=${encodeURIComponent(
              `Contact Enquiry ${submission.referenceId}`
            )}&body=${encodeURIComponent(prefilledSummary)}`}
            className="group rounded-2xl bg-[#FBF4EC] border border-[#DB5801]/25 hover:border-[#DB5801]/55 p-4 space-y-1 touch-manipulation active:scale-[0.985] transition-all"
          >
            <div className="text-[11px] font-mono uppercase tracking-[0.14em] text-[#6E7167]">
              {isFallback ? 'Send via Email' : 'Email Copy'}
            </div>
            <div className="text-[15px] font-semibold text-[#DB5801] inline-flex items-center gap-1 break-all">
              <span>{SITE_CONFIG.formEmail}</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" />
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
          <span>Technical Scoping</span>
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
          <span className="shrink-0 whitespace-nowrap rounded-full bg-[#FBF4EC] border border-[#DB5801]/25 px-2.5 py-0.5 text-[11px] font-semibold text-[#DB5801] tabular-nums">
            {totalSelectedCount} selected
          </span>
        </div>

        <div
          role="group"
          aria-labelledby="capabilities-group-label"
          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
        >
          {SERVICES.map((service) => (
            <CapabilityOptionButton
              key={service.slug}
              title={service.name}
              subtitle={service.shortTitle}
              icon={SERVICE_ICON_MAP[service.slug]}
              selected={selectedServices.includes(service.slug)}
              onToggle={() => toggleService(service.slug)}
            />
          ))}

          <CapabilityOptionButton
            title="Custom Requirement"
            subtitle="Custom Software · APIs · AI · Bespoke"
            icon={PenLine}
            selected={customSelected}
            onToggle={toggleCustom}
          />
        </div>

        <AnimatePresence initial={false}>
          {customSelected ? (
            <motion.div
              key="custom-requirement-field"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden"
            >
              <div className="pt-1.5 space-y-1.5">
                <div className="flex items-center justify-between gap-3">
                  <label
                    htmlFor="customRequirement"
                    className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                  >
                    Custom Requirement / Scope *
                  </label>
                  <span className="shrink-0 whitespace-nowrap font-mono text-[11px] text-[#6E7167] tabular-nums">
                    {customRequirement.length} / {MAX_CUSTOM_REQUIREMENT_LENGTH}
                  </span>
                </div>
                <input
                  id="customRequirement"
                  name="customRequirement"
                  type="text"
                  maxLength={MAX_CUSTOM_REQUIREMENT_LENGTH}
                  required={customSelected}
                  value={customRequirement}
                  onChange={(e) => {
                    setCustomRequirement(e.target.value);
                    if (errors.customRequirement) {
                      setErrors((prev) => ({ ...prev, customRequirement: undefined }));
                    }
                  }}
                  className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] focus:outline-none transition-all"
                />
                {errors.customRequirement ? (
                  <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
                    {errors.customRequirement}
                  </p>
                ) : null}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>

        {errors.selectedServices ? (
          <p role="alert" className="text-[12.5px] font-medium text-[#DB5801]">
            {errors.selectedServices}
          </p>
        ) : null}
      </div>

      {/* Step 2: Clean Decision-Maker Inputs (Zero Placeholder Suggestions) */}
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
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] focus:outline-none transition-all"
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
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] focus:outline-none transition-all"
            />
            {errors.workEmail ? (
              <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
                {errors.workEmail}
              </p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between gap-2">
              <label
                htmlFor="phone"
                className="block text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
              >
                Phone / WhatsApp *
              </label>
              <span
                className={`shrink-0 whitespace-nowrap font-mono text-[11px] tabular-nums ${
                  extractIndianPhoneDigits(phone).length === 10
                    ? 'text-[#176838] font-semibold'
                    : 'text-[#6E7167]'
                }`}
              >
                {extractIndianPhoneDigits(phone).length} / 10
              </span>
            </div>
            <input
              id="phone"
              name="phone"
              type="tel"
              inputMode="numeric"
              required
              autoComplete="tel"
              value={phone}
              onFocus={() => {
                if (!phone) setPhone(INDIAN_PHONE_PREFIX);
              }}
              onBlur={() => {
                if (extractIndianPhoneDigits(phone).length === 0) setPhone('');
              }}
              onChange={(e) => {
                setPhone(formatIndianPhoneInput(e.target.value));
                if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
              }}
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] tabular-nums focus:outline-none transition-all"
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
              className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-3 text-[16px] sm:text-[15px] text-[#111111] focus:outline-none transition-all"
            />
          </div>
        </div>
      </div>

      {/* Step 3: Clean Project Brief Textarea */}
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
          className="w-full rounded-xl bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] p-4 text-[16px] sm:text-[15px] text-[#111111] focus:outline-none transition-all resize-y"
        />
        {errors.projectBrief ? (
          <p role="alert" className="text-[12px] font-medium text-[#DB5801]">
            {errors.projectBrief}
          </p>
        ) : null}
      </div>

      {/* Submit Action */}
      <div className="pt-2">
        <button
          type="submit"
          disabled={isSubmitting}
          className="btn-primary w-full sm:w-auto justify-center touch-manipulation active:scale-[0.98] disabled:opacity-60"
        >
          <span>{isSubmitting ? 'Sending Brief...' : 'Send Project Brief'}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </div>
    </form>
  );
}
