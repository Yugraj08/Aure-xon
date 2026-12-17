'use client';

import { useEffect, useState, type FormEvent } from 'react';
import { useSearchParams } from 'next/navigation';
import { ArrowUpRight, Check } from 'lucide-react';
import { SITE_CONFIG } from '@/data/navigation';
import { SERVICES, type ServiceSlug } from '@/data/services';
import {
  isValidServiceSlug,
  MAX_BRIEF_LENGTH,
  submitQuoteRequest,
  type QuoteSubmissionResult,
  type QuoteValidationErrors,
} from '@/lib/leadService';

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
      <div className="py-10 border-y border-gold-primary/35 space-y-6">
        <div className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-gold-primary">
          <span className="inline-flex h-6 w-6 items-center justify-center border border-gold-primary text-gold-primary">
            <Check className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          <span>Reference · {submission.referenceId}</span>
        </div>

        <h2>
          {isFallback
            ? 'Your brief is validated—send it directly to our engineering desk.'
            : 'Quote request received. Our audit begins now.'}
        </h2>

        <p>
          {isFallback
            ? 'Direct automated webhook delivery is currently offline in this environment. Reach our senior team instantly via email or WhatsApp below with your reference ID so zero time is lost.'
            : 'We have logged your capability selection and brief. A senior growth and systems architect will reply with your 72-hour scope roadmap.'}
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 divide-y sm:divide-y-0 sm:divide-x divide-gold-primary/20 hairline-y">
          <div className="py-5 sm:pr-6 space-y-1">
            <div className="text-[11px] uppercase tracking-[0.14em] text-taupe">Direct Email</div>
            <a
              href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                `Quote Request ${submission.referenceId}`
              )}&body=${encodeURIComponent(prefilledSummary)}`}
              className="text-[15px] font-medium text-gold-primary hover:text-gold-starlight inline-flex items-center gap-1"
            >
              <span>{SITE_CONFIG.email}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
          <div className="py-5 sm:pl-6 space-y-1">
            <div className="text-[11px] uppercase tracking-[0.14em] text-taupe">
              WhatsApp Desk
            </div>
            <a
              href={`${SITE_CONFIG.whatsappHref}?text=${encodeURIComponent(prefilledSummary)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[15px] font-medium text-gold-primary hover:text-gold-starlight inline-flex items-center gap-1"
            >
              <span>{SITE_CONFIG.whatsappDisplay}</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>

        <div>
          <button type="button" onClick={resetForm} className="btn-secondary">
            Submit another enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-10">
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

      {/* Step 1: Multi-Select Service Ledger */}
      <div className="space-y-4">
        <div className="flex items-baseline justify-between gap-4">
          <span
            id="capabilities-group-label"
            className="text-[11px] uppercase tracking-[0.18em] text-gold-primary"
          >
            01 · Select Capabilities to Scope *
          </span>
          <span className="text-[12px] text-taupe">{selectedServices.length} selected</span>
        </div>

        <div
          role="group"
          aria-labelledby="capabilities-group-label"
          className="divide-y divide-gold-primary/20 hairline-y"
        >
          {SERVICES.map((service) => {
            const isSelected = selectedServices.includes(service.slug);
            return (
              <button
                key={service.slug}
                type="button"
                aria-pressed={isSelected}
                onClick={() => toggleService(service.slug)}
                className={`w-full py-4 px-3 flex items-center justify-between gap-4 text-left transition-colors ${
                  isSelected
                    ? 'bg-elevated text-gold-starlight'
                    : 'bg-transparent text-pearl hover:bg-fold'
                }`}
              >
                <span className="flex items-baseline gap-4">
                  <span className="font-mono text-[12px] text-gold-primary">{service.index}</span>
                  <span className="service-title">{service.name}</span>
                </span>
                <span
                  className={`h-5 w-5 border flex items-center justify-center transition-colors ${
                    isSelected
                      ? 'border-gold-primary bg-gold-primary text-canvas'
                      : 'border-gold-primary/30 text-transparent'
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
          <p role="alert" className="text-[13px] text-gold-primary">
            {errors.selectedServices}
          </p>
        ) : null}
      </div>

      {/* Step 2: Contact & Company Fields */}
      <div className="space-y-6">
        <div className="text-[11px] uppercase tracking-[0.18em] text-gold-primary">
          02 · Decision-Maker Details
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label htmlFor="fullName" className="block text-[12px] uppercase tracking-[0.12em] text-stone">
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
              className="w-full bg-transparent border-b border-gold-primary/25 focus:border-gold-primary py-3 text-[15px] text-pearl placeholder:text-taupe focus:outline-none transition-colors"
            />
            {errors.fullName ? (
              <p role="alert" className="text-[12px] text-gold-primary">
                {errors.fullName}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="workEmail" className="block text-[12px] uppercase tracking-[0.12em] text-stone">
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
              className="w-full bg-transparent border-b border-gold-primary/25 focus:border-gold-primary py-3 text-[15px] text-pearl placeholder:text-taupe focus:outline-none transition-colors"
            />
            {errors.workEmail ? (
              <p role="alert" className="text-[12px] text-gold-primary">
                {errors.workEmail}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="phone" className="block text-[12px] uppercase tracking-[0.12em] text-stone">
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
              className="w-full bg-transparent border-b border-gold-primary/25 focus:border-gold-primary py-3 text-[15px] text-pearl placeholder:text-taupe focus:outline-none transition-colors"
            />
            {errors.phone ? (
              <p role="alert" className="text-[12px] text-gold-primary">
                {errors.phone}
              </p>
            ) : null}
          </div>

          <div className="space-y-2">
            <label htmlFor="companyName" className="block text-[12px] uppercase tracking-[0.12em] text-stone">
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
              className="w-full bg-transparent border-b border-gold-primary/25 focus:border-gold-primary py-3 text-[15px] text-pearl placeholder:text-taupe focus:outline-none transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Step 3: Project Brief */}
      <div className="space-y-2">
        <div className="flex items-baseline justify-between gap-4">
          <label htmlFor="projectBrief" className="block text-[12px] uppercase tracking-[0.12em] text-stone">
            03 · Current Bottlenecks &amp; Goals *
          </label>
          <span className="font-mono text-[11px] text-taupe tabular-nums">
            {projectBrief.length} / {MAX_BRIEF_LENGTH}
          </span>
        </div>
        <textarea
          id="projectBrief"
          name="projectBrief"
          rows={5}
          maxLength={MAX_BRIEF_LENGTH}
          required
          value={projectBrief}
          onChange={(e) => {
            setProjectBrief(e.target.value);
            if (errors.projectBrief) setErrors((prev) => ({ ...prev, projectBrief: undefined }));
          }}
          placeholder="Tell us about your current ad spend, website/store stack, WhatsApp follow-up volume, or spreadsheet/ERP bottlenecks..."
          className="w-full bg-fold border border-gold-primary/25 focus:border-gold-primary p-4 text-[15px] text-pearl placeholder:text-taupe focus:outline-none transition-colors resize-y"
        />
        {errors.projectBrief ? (
          <p role="alert" className="text-[12px] text-gold-primary">
            {errors.projectBrief}
          </p>
        ) : null}
      </div>

      <div className="pt-2 flex flex-wrap items-center justify-between gap-4">
        <button type="submit" disabled={isSubmitting} className="btn-primary disabled:opacity-60">
          <span>{isSubmitting ? 'Validating & Sending...' : 'Request 72-Hour Audit & Quote'}</span>
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </button>
        <span className="text-[12px] text-taupe">
          Direct desk: {SITE_CONFIG.email} · No spam, ever.
        </span>
      </div>
    </form>
  );
}
