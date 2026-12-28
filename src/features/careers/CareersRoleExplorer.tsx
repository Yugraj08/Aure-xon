'use client';

import { useEffect, useRef, useState, type ChangeEvent, type DragEvent, type FormEvent } from 'react';
import gsap from 'gsap';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Briefcase,
  CheckCircle2,
  ChevronDown,
  Clock,
  ExternalLink,
  FileText,
  MapPin,
  Sparkles,
  Upload,
  X,
} from 'lucide-react';
import { OPEN_ROLES, type OpenRole } from '@/data/company';
import { SITE_CONFIG } from '@/data/navigation';
import { useGsapContext } from '@/hooks/useGsapContext';
import {
  ALLOWED_RESUME_ACCEPT,
  extractIndianPhoneDigits,
  formatIndianPhoneInput,
  INDIAN_PHONE_PREFIX,
  submitCareerApplication,
  validateResumeFile,
  type CareerSubmissionResult,
  type CareerValidationErrors,
} from '@/lib/leadService';

function formatFileSize(bytes: number): string {
  if (bytes < 1024 * 1024) {
    return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  }
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

const DEPARTMENTS = ['All Roles', ...Array.from(new Set(OPEN_ROLES.map((r) => r.department)))];

export function CareersRoleExplorer() {
  const [selectedDepartment, setSelectedDepartment] = useState<string>('All Roles');
  const [expandedSlug, setExpandedSlug] = useState<string | null>(OPEN_ROLES[0]?.slug ?? null);
  const [applyingRole, setApplyingRole] = useState<string | null>(null);

  const [applicantName, setApplicantName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [portfolioUrl, setPortfolioUrl] = useState('');
  const [note, setNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);
  const [isDraggingResume, setIsDraggingResume] = useState(false);
  const [websiteUrl, setWebsiteUrl] = useState('');
  const [errors, setErrors] = useState<CareerValidationErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submission, setSubmission] = useState<CareerSubmissionResult | null>(null);

  const containerRef = useRef<HTMLDivElement>(null);
  const resumeInputRef = useRef<HTMLInputElement>(null);

  const visibleRoles: readonly OpenRole[] =
    selectedDepartment === 'All Roles'
      ? OPEN_ROLES
      : OPEN_ROLES.filter((role) => role.department === selectedDepartment);

  useGsapContext(containerRef, () => {
    const scope = containerRef.current;
    if (!scope) return;

    const cards = scope.querySelectorAll('[data-career-card]');
    if (cards.length > 0) {
      gsap.from(cards, {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: scope,
          start: 'top 88%',
          once: true,
        },
      });
    }
  }, []);

  useEffect(() => {
    if (!applyingRole) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setApplyingRole(null);
        setErrors({});
        setSubmission(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [applyingRole]);

  const openModal = (roleTitle: string) => {
    setApplyingRole(roleTitle);
    setErrors({});
    setSubmission(null);
  };

  const closeModal = () => {
    const shouldClearSubmitted = Boolean(submission?.ok);
    setApplyingRole(null);
    setErrors({});
    setSubmission(null);
    setIsDraggingResume(false);
    if (shouldClearSubmitted) {
      setResumeFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
    }
  };

  const applyResumeFile = (file: File | null) => {
    if (!file) return;
    const validationError = validateResumeFile(file);
    if (validationError) {
      setErrors((p) => ({ ...p, resume: validationError }));
      setResumeFile(null);
      if (resumeInputRef.current) resumeInputRef.current.value = '';
      return;
    }
    setResumeFile(file);
    setErrors((p) => ({ ...p, resume: undefined }));
  };

  const handleResumeChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] ?? null;
    applyResumeFile(file);
  };

  const handleResumeDrop = (event: DragEvent<HTMLLabelElement>) => {
    event.preventDefault();
    setIsDraggingResume(false);
    const file = event.dataTransfer.files?.[0] ?? null;
    applyResumeFile(file);
  };

  const clearResumeFile = () => {
    setResumeFile(null);
    if (resumeInputRef.current) resumeInputRef.current.value = '';
    setErrors((p) => ({ ...p, resume: undefined }));
  };

  const handleApplySubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!applyingRole) return;
    setIsSubmitting(true);

    const result = await submitCareerApplication({
      roleTitle: applyingRole,
      applicantName,
      email,
      phone,
      portfolioUrl,
      note,
      resume: resumeFile,
      websiteUrl,
    });

    setIsSubmitting(false);
    if (!result.ok && result.errors) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmission(result);
  };

  return (
    <div ref={containerRef} className="space-y-8">
      {/* Header + Horizontally Scrollable Department Filters */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
        <div className="space-y-1.5">
          <div className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-[0.18em] text-[#DB5801]">
            <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
            <span>
              Open Positions · {OPEN_ROLES.length}{' '}
              {OPEN_ROLES.length === 1 ? 'Active Role' : 'Active Roles'}
            </span>
          </div>
          <h2 className="!text-[clamp(24px,3vw,34px)] text-[#111111]">
            Current opening &amp; direct application.
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Filter open roles by team"
          className="flex items-center gap-2 overflow-x-auto no-scrollbar snap-x snap-mandatory max-w-full pb-1"
        >
          {DEPARTMENTS.map((dept) => {
            const active = selectedDepartment === dept;
            return (
              <button
                key={dept}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setSelectedDepartment(dept);
                  const firstMatch =
                    dept === 'All Roles'
                      ? OPEN_ROLES[0]?.slug
                      : OPEN_ROLES.find((r) => r.department === dept)?.slug;
                  setExpandedSlug(firstMatch ?? null);
                }}
                className={`relative shrink-0 rounded-full px-4 py-2 text-[12px] font-semibold touch-manipulation active:scale-95 transition-all ${
                  active
                    ? 'bg-[#111111] text-white shadow-[0_6px_18px_rgba(17,17,17,0.16)]'
                    : 'bg-white/85 border border-[#111111]/[0.10] text-[#454840] hover:border-[#DB5801]/40 hover:text-[#111111]'
                }`}
              >
                {dept}
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Clear Role Cards */}
      <div className="grid grid-cols-1 gap-4 sm:gap-5">
        {visibleRoles.map((role) => {
          const isOpen = expandedSlug === role.slug;
          return (
            <article
              key={role.slug}
              data-career-card
              className={`rounded-[24px] border transition-all duration-200 ${
                isOpen
                  ? 'bg-white border-[#DB5801]/40 shadow-[0_18px_45px_rgba(17,17,17,0.07)]'
                  : 'bg-white/85 border-[#111111]/[0.09] hover:bg-white hover:border-[#DB5801]/30'
              }`}
            >
              {/* Scannable Card Summary Header */}
              <div className="p-5 sm:p-7 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
                <div className="space-y-3 max-w-3xl">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex items-center rounded-full bg-[#FBF4EC] border border-[#DB5801]/25 px-3 py-1 text-[11px] font-mono uppercase tracking-[0.12em] text-[#DB5801]">
                      {role.department}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F3EC] px-3 py-1 text-[11.5px] font-medium text-[#454840]">
                      <MapPin className="h-3 w-3 text-[#DB5801]" aria-hidden="true" />
                      <span>{role.location}</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F3F3EC] px-3 py-1 text-[11.5px] font-medium text-[#454840]">
                      <Clock className="h-3 w-3 text-[#DB5801]" aria-hidden="true" />
                      <span>{role.type}</span>
                    </span>
                  </div>

                  <h3 className="font-display text-[20px] sm:text-[23px] font-bold leading-snug text-[#111111]">
                    {role.title}
                  </h3>

                  <p className="text-[14.5px] leading-relaxed text-[#454840]">{role.summary}</p>
                </div>

                {/* Clear Immediate Actions (50/50 grid on mobile, auto-pill on sm+) */}
                <div className="grid grid-cols-2 sm:flex sm:flex-nowrap items-center gap-2.5 sm:gap-3 w-full lg:w-auto shrink-0">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setExpandedSlug(isOpen ? null : role.slug)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#F3F3EC] hover:bg-[#EAEAE0] border border-[#111111]/[0.10] px-4 py-2.5 text-[12.5px] font-semibold text-[#111111] touch-manipulation active:scale-95 transition-all"
                  >
                    <span>{isOpen ? 'Hide details' : 'Role details'}</span>
                    <ChevronDown
                      className={`h-4 w-4 transition-transform duration-200 ${isOpen ? 'rotate-180 text-[#DB5801]' : ''}`}
                      aria-hidden="true"
                    />
                  </button>

                  <button
                    type="button"
                    onClick={() => openModal(role.title)}
                    className="btn-primary !px-5 !py-2.5 !text-[12.5px] !rounded-full w-full sm:w-auto justify-center touch-manipulation active:scale-95"
                  >
                    <span>Apply Now</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Smooth Accordion Details ("What You'll Own") */}
              <AnimatePresence initial={false}>
                {isOpen ? (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 sm:px-7 pb-6 sm:pb-7 pt-5 border-t border-[#111111]/[0.08] bg-[#FAFBF7] rounded-b-[24px] space-y-4">
                      <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                        What You&apos;ll Own &amp; Bring
                      </div>

                      <ul className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {role.requirements.map((req) => (
                          <li
                            key={req}
                            className="flex items-start gap-2.5 rounded-xl bg-white border border-[#111111]/[0.07] p-4 text-[13.5px] leading-relaxed text-[#111111]"
                          >
                            <CheckCircle2
                              className="h-4 w-4 mt-0.5 shrink-0 text-[#DB5801]"
                              aria-hidden="true"
                            />
                            <span>{req}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </article>
          );
        })}
      </div>

      {/* General / Open Talent Card */}
      <div
        data-career-card
        className="rounded-[24px] bg-[#FBF4EC]/95 border border-[#DB5801]/20 p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5"
      >
        <div className="space-y-1.5 max-w-2xl">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Open Talent Track</span>
          </div>
          <h3 className="font-display text-[20px] font-bold text-[#111111]">
            Don&apos;t see your exact title listed?
          </h3>
          <p className="text-[14px] text-[#454840]">
            Previous technical and design roles are currently closed, though strong builders and
            business talent can still use the form below to share work for upcoming openings.
          </p>
        </div>

        <button
          type="button"
          onClick={() => openModal('Open Talent / General Application')}
          className="btn-secondary w-full sm:w-auto justify-center shrink-0 !rounded-full bg-white touch-manipulation active:scale-95"
        >
          <span>Pitch Your Work</span>
          <ArrowUpRight className="h-4 w-4 text-[#DB5801]" aria-hidden="true" />
        </button>
      </div>

      {/* Live In-Page Career Application Modal */}
      <AnimatePresence>
        {applyingRole ? (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Apply for ${applyingRole}`}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6"
          >
            <motion.button
              type="button"
              aria-label="Close application modal"
              onClick={closeModal}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-[#111111]/45 backdrop-blur-[3px]"
            />

            <motion.div
              initial={{ y: 40, opacity: 0, scale: 0.98 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: 40, opacity: 0, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 360, damping: 32 }}
              className="relative z-10 w-full max-w-xl max-h-[90dvh] overflow-y-auto overscroll-contain rounded-t-[28px] sm:rounded-[28px] bg-white border border-[#111111]/[0.10] shadow-[0_28px_80px_rgba(17,17,17,0.28)] px-5 pt-3 pb-8 sm:p-8"
            >
              <div
                aria-hidden="true"
                className="mx-auto mb-3.5 h-1.5 w-12 rounded-full bg-[#111111]/15 sm:hidden"
              />
              <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#111111]/[0.08]">
                <div className="space-y-1">
                  <div className="text-[11px] font-mono uppercase tracking-[0.16em] text-[#DB5801]">
                    Direct Application
                  </div>
                  <h3 className="font-display text-[21px] font-bold text-[#111111] leading-snug">
                    {applyingRole}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close application form"
                  className="h-9 w-9 rounded-full bg-[#F3F3EC] border border-[#111111]/[0.08] flex items-center justify-center text-[#454840] hover:text-[#DB5801] touch-manipulation active:scale-95 transition-colors"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              {submission && submission.ok ? (
                <div className="py-6 space-y-5">
                  <div className="inline-flex items-center gap-2 rounded-full bg-[#EAF6EE] border border-[#176838]/20 px-3.5 py-1 text-[11.5px] font-semibold text-[#176838]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Reference · {submission.referenceId}</span>
                  </div>

                  <h4 className="font-display text-[22px] font-bold text-[#111111]">
                    {submission.mode === 'fallback'
                      ? 'Application validated—send directly via email or WhatsApp.'
                      : 'Application received!'}
                  </h4>
                  <p className="text-[14px] leading-relaxed text-[#454840]">
                    {submission.mode === 'fallback'
                      ? 'Automated email delivery is currently unreachable. Use the direct links below so our leads review your work immediately.'
                      : `Your profile and links for ${applyingRole} have been sent directly to ${SITE_CONFIG.formEmail}. Expect a reply within 5 business days.`}
                  </p>

                  {submission.mode !== 'fallback' && resumeFile ? (
                    <p className="inline-flex items-center gap-2 rounded-xl bg-[#F3F3EC] px-3.5 py-2 text-[12.5px] font-medium text-[#111111]">
                      <FileText className="h-3.5 w-3.5 text-[#DB5801] shrink-0" aria-hidden="true" />
                      <span className="truncate">Attached: {resumeFile.name}</span>
                    </p>
                  ) : null}

                  <div className="flex flex-wrap gap-3 pt-2">
                    <a
                      href={`mailto:${SITE_CONFIG.formEmail}?subject=${encodeURIComponent(
                        `Career Application (${submission.referenceId}): ${applyingRole}`
                      )}&body=${encodeURIComponent(
                        `Name: ${applicantName}\nEmail: ${email}\nPhone: ${phone}\nPortfolio/GitHub: ${portfolioUrl}${
                          resumeFile ? `\nResume: ${resumeFile.name} (please attach manually)` : ''
                        }\nNote: ${note}`
                      )}`}
                      className="btn-secondary !py-2.5 !px-4 !text-[12.5px] inline-flex items-center gap-1.5"
                    >
                      <span>Email Directly</span>
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-primary !py-2.5 !px-5 !text-[12.5px]"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleApplySubmit} encType="multipart/form-data" noValidate className="pt-5 space-y-4">
                  <div className="sr-only" aria-hidden="true">
                    <label htmlFor="career_website">Website</label>
                    <input
                      id="career_website"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={websiteUrl}
                      onChange={(e) => setWebsiteUrl(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label
                        htmlFor="app-name"
                        className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                      >
                        Full Name *
                      </label>
                      <input
                        id="app-name"
                        type="text"
                        required
                        value={applicantName}
                        onChange={(e) => {
                          setApplicantName(e.target.value);
                          if (errors.applicantName) {
                            setErrors((p) => ({ ...p, applicantName: undefined }));
                          }
                        }}
                        className="w-full rounded-xl bg-[#F3F3EC]/70 focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-2.5 text-[16px] sm:text-[14.5px] text-[#111111] focus:outline-none transition-all"
                      />
                      {errors.applicantName ? (
                        <p role="alert" className="text-[12px] text-[#DB5801]">
                          {errors.applicantName}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="app-email"
                        className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                      >
                        Email *
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (errors.email) setErrors((p) => ({ ...p, email: undefined }));
                        }}
                        className="w-full rounded-xl bg-[#F3F3EC]/70 focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-2.5 text-[16px] sm:text-[14.5px] text-[#111111] focus:outline-none transition-all"
                      />
                      {errors.email ? (
                        <p role="alert" className="text-[12px] text-[#DB5801]">
                          {errors.email}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <label
                          htmlFor="app-phone"
                          className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                        >
                          Phone / WhatsApp *
                        </label>
                        <span
                          className={`shrink-0 whitespace-nowrap font-mono text-[10.5px] tabular-nums ${
                            extractIndianPhoneDigits(phone).length === 10
                              ? 'text-[#176838] font-semibold'
                              : 'text-[#6E7167]'
                          }`}
                        >
                          {extractIndianPhoneDigits(phone).length} / 10
                        </span>
                      </div>
                      <input
                        id="app-phone"
                        name="phone"
                        type="tel"
                        inputMode="numeric"
                        autoComplete="tel"
                        required
                        value={phone}
                        onFocus={() => {
                          if (!phone) setPhone(INDIAN_PHONE_PREFIX);
                        }}
                        onBlur={() => {
                          if (extractIndianPhoneDigits(phone).length === 0) setPhone('');
                        }}
                        onChange={(e) => {
                          setPhone(formatIndianPhoneInput(e.target.value));
                          if (errors.phone) setErrors((p) => ({ ...p, phone: undefined }));
                        }}
                        className="w-full rounded-xl bg-[#F3F3EC]/70 focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-2.5 text-[16px] sm:text-[14.5px] text-[#111111] tabular-nums focus:outline-none transition-all"
                      />
                      {errors.phone ? (
                        <p role="alert" className="text-[12px] text-[#DB5801]">
                          {errors.phone}
                        </p>
                      ) : null}
                    </div>

                    <div className="space-y-1.5">
                      <label
                        htmlFor="app-portfolio"
                        className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                      >
                        GitHub / Portfolio / LinkedIn *
                      </label>
                      <input
                        id="app-portfolio"
                        type="url"
                        required
                        value={portfolioUrl}
                        onChange={(e) => {
                          setPortfolioUrl(e.target.value);
                          if (errors.portfolioUrl) {
                            setErrors((p) => ({ ...p, portfolioUrl: undefined }));
                          }
                        }}
                        className="w-full rounded-xl bg-[#F3F3EC]/70 focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] px-4 py-2.5 text-[16px] sm:text-[14.5px] text-[#111111] focus:outline-none transition-all"
                      />
                      {errors.portfolioUrl ? (
                        <p role="alert" className="text-[12px] text-[#DB5801]">
                          {errors.portfolioUrl}
                        </p>
                      ) : null}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="app-note"
                      className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                    >
                      Recent Projects or Shipped Results *
                    </label>
                    <textarea
                      id="app-note"
                      rows={3}
                      required
                      value={note}
                      onChange={(e) => {
                        setNote(e.target.value);
                        if (errors.note) setErrors((p) => ({ ...p, note: undefined }));
                      }}
                      className="w-full rounded-xl bg-[#F3F3EC]/70 focus:bg-white border border-[#111111]/[0.10] focus:border-[#DB5801] p-3.5 text-[16px] sm:text-[14.5px] text-[#111111] focus:outline-none transition-all resize-y"
                    />
                    {errors.note ? (
                      <p role="alert" className="text-[12px] text-[#DB5801]">
                        {errors.note}
                      </p>
                    ) : null}
                  </div>

                  {/* Resume / CV File Upload */}
                  <div className="space-y-1.5">
                    <label
                      htmlFor="app-resume"
                      className="flex flex-wrap items-baseline justify-between gap-x-2 gap-y-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#454840]"
                    >
                      <span>Resume / CV</span>
                      <span className="font-normal normal-case tracking-normal text-[#6E7167]">
                        Optional · PDF, DOC, DOCX · Max 4 MB
                      </span>
                    </label>

                    <input
                      ref={resumeInputRef}
                      id="app-resume"
                      name="attachment"
                      type="file"
                      accept={ALLOWED_RESUME_ACCEPT}
                      onChange={handleResumeChange}
                      className="peer sr-only"
                    />

                    {resumeFile ? (
                      <div className="flex items-center justify-between gap-3 rounded-xl bg-[#FBF4EC] border border-[#DB5801]/35 px-4 py-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-[#DB5801]/20 text-[#DB5801]">
                            <FileText className="h-4 w-4" aria-hidden="true" />
                          </span>
                          <div className="min-w-0">
                            <p className="text-[13.5px] font-semibold text-[#111111] truncate">
                              {resumeFile.name}
                            </p>
                            <p className="text-[11.5px] text-[#5B5E55]">
                              {formatFileSize(resumeFile.size)} · Ready to attach
                            </p>
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={clearResumeFile}
                          aria-label="Remove uploaded resume"
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white border border-[#111111]/[0.10] text-[#454840] hover:text-[#DB5801] hover:border-[#DB5801]/40 touch-manipulation active:scale-95 transition-colors"
                        >
                          <X className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="app-resume"
                        onDragOver={(e) => {
                          e.preventDefault();
                          setIsDraggingResume(true);
                        }}
                        onDragLeave={() => setIsDraggingResume(false)}
                        onDrop={handleResumeDrop}
                        className={`flex items-center justify-center gap-3 rounded-xl border border-dashed px-4 py-4 cursor-pointer transition-all touch-manipulation peer-focus-visible:ring-2 peer-focus-visible:ring-[#DB5801]/50 peer-focus-visible:border-[#DB5801] ${
                          isDraggingResume
                            ? 'bg-[#FBF4EC] border-[#DB5801] text-[#111111]'
                            : 'bg-[#F3F3EC]/70 hover:bg-[#F3F3EC] border-[#111111]/[0.20] hover:border-[#DB5801]/60 text-[#454840]'
                        }`}
                      >
                        <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white border border-[#111111]/[0.08] text-[#DB5801]">
                          <Upload className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="text-left">
                          <span className="block text-[13.5px] font-semibold text-[#111111]">
                            Upload resume or drop file here
                          </span>
                          <span className="block text-[11.5px] text-[#5B5E55]">
                            PDF, DOC, or DOCX up to 4 MB
                          </span>
                        </div>
                      </label>
                    )}

                    {errors.resume ? (
                      <p role="alert" className="text-[12px] text-[#DB5801]">
                        {errors.resume}
                      </p>
                    ) : null}
                  </div>

                  <div className="pt-2 flex flex-wrap items-center justify-end gap-3">
                    <button
                      type="button"
                      onClick={closeModal}
                      className="btn-secondary !py-2.5 !px-4 !text-[12.5px] touch-manipulation"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary !py-2.5 !px-5 !text-[12.5px] touch-manipulation active:scale-95 disabled:opacity-60"
                    >
                      <span>{isSubmitting ? 'Submitting...' : 'Submit Application'}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
