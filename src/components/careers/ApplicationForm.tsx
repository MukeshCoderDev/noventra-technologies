import { useState, type ChangeEvent, type FormEvent } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  FileText,
  Info,
  ShieldCheck,
  Upload,
  X,
} from 'lucide-react';
import {
  CAREERS_DEPARTMENTS,
  EMPLOYMENT_TYPES,
  WORK_ARRANGEMENTS,
  submitApplicationPreview,
  type ApplicationPayload,
  type JobPosition,
  type SubmissionResult,
} from '../../data/careersData';

interface ApplicationFormProps {
  selectedJob: JobPosition | null;
}

const STEPS = [
  { number: 1, label: 'Personal Info' },
  { number: 2, label: 'Professional' },
  { number: 3, label: 'Experience & Portfolio' },
  { number: 4, label: 'Work Preferences' },
  { number: 5, label: 'Review & Submit' },
];

const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

const EMPTY_FORM: ApplicationPayload = {
  fullName: '',
  email: '',
  phoneCountryCode: '+1',
  phoneNumber: '',
  country: '',
  city: '',
  positionTitle: '',
  positionReferenceId: undefined,
  department: CAREERS_DEPARTMENTS[0],
  yearsExperience: '',
  currentRole: '',
  mainSkills: '',
  languagesSpoken: '',
  resumeFileName: null,
  resumeFileSizeBytes: null,
  linkedInUrl: '',
  githubUrl: '',
  portfolioUrl: '',
  introduction: '',
  whyNoventra: '',
  preferredWorkArrangement: 'Remote',
  availability: '',
  preferredEmploymentType: 'Full-time',
  timeZone: '',
  workAuthorisation: '',
  privacyConsent: false,
};

export function ApplicationForm({ selectedJob }: ApplicationFormProps) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<ApplicationPayload>(() => ({
    ...EMPTY_FORM,
    positionTitle: selectedJob?.title ?? '',
    positionReferenceId: selectedJob?.referenceId,
    department: selectedJob?.department ?? CAREERS_DEPARTMENTS[0],
  }));
  const [stepError, setStepError] = useState<string | null>(null);
  const [fileError, setFileError] = useState<string | null>(null);
  const [previewResult, setPreviewResult] = useState<SubmissionResult | null>(null);

  const updateField = <K extends keyof ApplicationPayload>(key: K, value: ApplicationPayload[K]) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleFileChange = (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const isPdf = file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      setFileError('Only PDF files are supported for resume upload.');
      event.target.value = '';
      return;
    }
    if (file.size > MAX_RESUME_BYTES) {
      setFileError('Resume file must be 5 MB or smaller.');
      event.target.value = '';
      return;
    }

    setFileError(null);
    updateField('resumeFileName', file.name);
    updateField('resumeFileSizeBytes', file.size);
  };

  const validateCurrentStep = (): string | null => {
    if (step === 1) {
      if (!form.fullName.trim()) return 'Please enter your full name.';
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
        return 'Please enter a valid email address.';
      }
      if (!form.phoneNumber.trim()) return 'Please enter your phone number.';
      if (!form.country.trim()) return 'Please enter your current country.';
      if (!form.city.trim()) return 'Please enter your current city.';
    }
    if (step === 2) {
      if (!form.positionTitle.trim()) return 'Please enter the position or role you are applying for.';
      if (!form.yearsExperience.trim()) return 'Please specify your years of relevant experience.';
      if (!form.mainSkills.trim()) return 'Please list your main skills.';
      if (!form.languagesSpoken.trim()) return 'Please list the languages you speak.';
    }
    if (step === 3) {
      if (!form.introduction.trim()) return 'Please include a short introduction.';
      if (!form.whyNoventra.trim()) return 'Please share why you would like to work with Noventra.';
      const optionalUrls = [
        { label: 'LinkedIn URL', val: form.linkedInUrl.trim() },
        { label: 'GitHub URL', val: form.githubUrl.trim() },
        { label: 'Portfolio URL', val: form.portfolioUrl.trim() },
      ];
      for (const item of optionalUrls) {
        if (item.val && !/^https?:\/\/.+/i.test(item.val)) {
          return `${item.label} should begin with http:// or https://.`;
        }
      }
    }
    if (step === 4) {
      if (!form.availability.trim()) return 'Please indicate your availability.';
      if (!form.timeZone.trim()) return 'Please enter your time zone.';
    }
    if (step === 5) {
      if (!form.privacyConsent) {
        return 'Please review and accept the privacy consent checkbox before completing the preview.';
      }
    }
    return null;
  };

  const handleNext = () => {
    const err = validateCurrentStep();
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    setStep((prev) => Math.min(5, prev + 1));
  };

  const handleBack = () => {
    setStepError(null);
    setStep((prev) => Math.max(1, prev - 1));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const err = validateCurrentStep();
    if (err) {
      setStepError(err);
      return;
    }
    setStepError(null);
    const result = await submitApplicationPreview(form);
    setPreviewResult(result);
  };

  const resetAll = () => {
    setPreviewResult(null);
    setStep(1);
    setForm({
      ...EMPTY_FORM,
      positionTitle: selectedJob?.title ?? '',
      positionReferenceId: selectedJob?.referenceId,
      department: selectedJob?.department ?? CAREERS_DEPARTMENTS[0],
    });
    setStepError(null);
    setFileError(null);
  };

  const inputClass =
    'w-full rounded-xl border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#847A68] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15 transition-colors';
  const labelClass = 'block text-xs font-semibold text-[#0B2326] mb-1.5';

  return (
    <section
      id="application-form"
      className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3.5">
            <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Global Application Interface
            </p>
          </div>
          <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
            Thoughtful, Step-by-Step <span className="text-[#BD7D22]">Application</span>.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.6] text-[#313E3E]">
            A clean five-step candidate interface designed for clarity. Review every detail before
            submitting.
          </p>
        </div>

        {/* Honest technical limitation banner */}
        <div className="mt-7 rounded-2xl border border-[#BD7D22]/40 bg-[#FDF6ED] px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437]">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" />
          <p>
            <strong className="text-[#0B2326]">Frontend preview mode:</strong> No recruitment
            backend or ATS is connected yet. Entries and selected PDF files are validated locally
            in memory only—nothing is sent to Noventra or stored in your browser.
          </p>
        </div>

        {/* Step Progress Indicator */}
        <nav aria-label="Application progress" className="mt-8">
          <ol className="grid grid-cols-5 gap-2 sm:gap-3">
            {STEPS.map((item) => {
              const isCurrent = step === item.number && !previewResult;
              const isDone = step > item.number || Boolean(previewResult);
              return (
                <li key={item.number} className="flex flex-col gap-1.5">
                  <div
                    className={`h-1.5 w-full rounded-full transition-colors ${
                      isDone
                        ? 'bg-[#084145]'
                        : isCurrent
                          ? 'bg-[#BD7D22]'
                          : 'bg-[#E7DEC8]'
                    }`}
                  />
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-mono-tech text-[11px] ${
                        isCurrent
                          ? 'text-[#BD7D22] font-semibold'
                          : isDone
                            ? 'text-[#084145]'
                            : 'text-[#847A68]'
                      }`}
                    >
                      0{item.number}
                    </span>
                    <span className="hidden sm:inline text-[11.5px] font-medium text-[#313E3E] truncate">
                      {item.label}
                    </span>
                  </div>
                </li>
              );
            })}
          </ol>
        </nav>

        <div className="mt-6 rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-9">
          {previewResult ? (
            <div className="py-6 text-center max-w-xl mx-auto">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#FDF6ED] border border-[#BD7D22]/45">
                <Info className="h-6 w-6 text-[#BD7D22]" />
              </div>
              <p className="mt-4 font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Frontend Preview — Not Delivered to Noventra
              </p>
              <h3 className="mt-2 font-editorial font-normal text-[28px] text-[#0B2326]">
                Application validated locally
              </h3>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#313E3E]">
                {previewResult.message}
              </p>
              <div className="mt-5 rounded-xl border border-[#E7DEC8] bg-white px-4 py-3 text-[13px] text-[#4B4437]">
                Validated summary for <strong>{form.fullName}</strong> ·{' '}
                {form.positionTitle || 'General role preview'} ({form.department})
              </div>
              <button
                type="button"
                onClick={resetAll}
                className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-white hover:bg-[#084145]/5 px-6 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
              >
                Reset preview form
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* STEP 1: Personal Information */}
              {step === 1 && (
                <div className="space-y-4">
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    Step 1 — Personal Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-name" className={labelClass}>
                        Full name *
                      </label>
                      <input
                        id="app-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => updateField('fullName', e.target.value)}
                        placeholder="Full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-email" className={labelClass}>
                        Email address *
                      </label>
                      <input
                        id="app-email"
                        type="email"
                        value={form.email}
                        onChange={(e) => updateField('email', e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
                    <div className="sm:col-span-3">
                      <label htmlFor="app-phone-code" className={labelClass}>
                        Country code
                      </label>
                      <input
                        id="app-phone-code"
                        type="text"
                        value={form.phoneCountryCode}
                        onChange={(e) => updateField('phoneCountryCode', e.target.value)}
                        placeholder="+91"
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-9">
                      <label htmlFor="app-phone" className={labelClass}>
                        Phone number *
                      </label>
                      <input
                        id="app-phone"
                        type="tel"
                        value={form.phoneNumber}
                        onChange={(e) => updateField('phoneNumber', e.target.value)}
                        placeholder="Phone number"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-country" className={labelClass}>
                        Current country *
                      </label>
                      <input
                        id="app-country"
                        type="text"
                        value={form.country}
                        onChange={(e) => updateField('country', e.target.value)}
                        placeholder="Country"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-city" className={labelClass}>
                        Current city *
                      </label>
                      <input
                        id="app-city"
                        type="text"
                        value={form.city}
                        onChange={(e) => updateField('city', e.target.value)}
                        placeholder="City"
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Professional Information */}
              {step === 2 && (
                <div className="space-y-4">
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    Step 2 — Professional Information
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-position" className={labelClass}>
                        Position applying for *
                      </label>
                      <input
                        id="app-position"
                        type="text"
                        value={form.positionTitle}
                        onChange={(e) => updateField('positionTitle', e.target.value)}
                        placeholder="e.g., AI Response Evaluator"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-dept" className={labelClass}>
                        Department
                      </label>
                      <select
                        id="app-dept"
                        value={form.department}
                        onChange={(e) => updateField('department', e.target.value)}
                        className={inputClass}
                      >
                        {CAREERS_DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-years" className={labelClass}>
                        Years of relevant experience *
                      </label>
                      <input
                        id="app-years"
                        type="text"
                        value={form.yearsExperience}
                        onChange={(e) => updateField('yearsExperience', e.target.value)}
                        placeholder="e.g., 3 years"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-current-role" className={labelClass}>
                        Current professional role
                      </label>
                      <input
                        id="app-current-role"
                        type="text"
                        value={form.currentRole}
                        onChange={(e) => updateField('currentRole', e.target.value)}
                        placeholder="Current role or discipline"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="app-skills" className={labelClass}>
                      Main skills *
                    </label>
                    <input
                      id="app-skills"
                      type="text"
                      value={form.mainSkills}
                      onChange={(e) => updateField('mainSkills', e.target.value)}
                      placeholder="e.g., Python, rubric evaluation, linguistic QA, data curation"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="app-languages" className={labelClass}>
                      Languages spoken *
                    </label>
                    <input
                      id="app-languages"
                      type="text"
                      value={form.languagesSpoken}
                      onChange={(e) => updateField('languagesSpoken', e.target.value)}
                      placeholder="e.g., English, Nepali, Hindi"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {/* STEP 3: Experience and Portfolio */}
              {step === 3 && (
                <div className="space-y-4">
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    Step 3 — Experience and Portfolio
                  </h3>

                  <div>
                    <label htmlFor="app-resume" className={labelClass}>
                      Resume upload (PDF only, max 5 MB)
                    </label>
                    <div className="rounded-xl border border-dashed border-[#CBBFA3] bg-white px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="flex items-center gap-3 text-[13.5px] text-[#313E3E]">
                        {form.resumeFileName ? (
                          <>
                            <FileText className="h-5 w-5 text-[#084145] shrink-0" />
                            <span className="truncate max-w-[260px] font-medium">
                              {form.resumeFileName}{' '}
                              <span className="text-[#625949] font-normal">
                                ({((form.resumeFileSizeBytes ?? 0) / 1024).toFixed(0)} KB)
                              </span>
                            </span>
                          </>
                        ) : (
                          <>
                            <Upload className="h-5 w-5 text-[#084145] shrink-0" />
                            <span>Select a PDF resume (preview only — not uploaded)</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <label
                          htmlFor="app-resume"
                          className="cursor-pointer rounded-full border border-[#084145]/45 bg-[#FDF6ED] hover:bg-[#084145]/5 px-4 py-1.5 text-[12.5px] font-medium text-[#084145] transition-colors"
                        >
                          {form.resumeFileName ? 'Replace PDF' : 'Choose PDF'}
                        </label>
                        {form.resumeFileName && (
                          <button
                            type="button"
                            onClick={() => {
                              updateField('resumeFileName', null);
                              updateField('resumeFileSizeBytes', null);
                            }}
                            aria-label="Remove selected resume"
                            className="rounded-full p-1 text-[#625949] hover:text-[#0B2326]"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        )}
                      </div>
                      <input
                        id="app-resume"
                        type="file"
                        accept="application/pdf,.pdf"
                        onChange={handleFileChange}
                        className="sr-only"
                      />
                    </div>
                    {fileError && (
                      <p role="alert" className="mt-1.5 text-[12.5px] font-medium text-red-700">
                        {fileError}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label htmlFor="app-linkedin" className={labelClass}>
                        LinkedIn profile URL
                      </label>
                      <input
                        id="app-linkedin"
                        type="url"
                        value={form.linkedInUrl}
                        onChange={(e) => updateField('linkedInUrl', e.target.value)}
                        placeholder="https://linkedin.com/in/..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-github" className={labelClass}>
                        GitHub URL (optional)
                      </label>
                      <input
                        id="app-github"
                        type="url"
                        value={form.githubUrl}
                        onChange={(e) => updateField('githubUrl', e.target.value)}
                        placeholder="https://github.com/..."
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-portfolio" className={labelClass}>
                        Portfolio or website (optional)
                      </label>
                      <input
                        id="app-portfolio"
                        type="url"
                        value={form.portfolioUrl}
                        onChange={(e) => updateField('portfolioUrl', e.target.value)}
                        placeholder="https://..."
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="app-intro" className={labelClass}>
                      Short introduction *
                    </label>
                    <textarea
                      id="app-intro"
                      rows={3}
                      value={form.introduction}
                      onChange={(e) => updateField('introduction', e.target.value)}
                      placeholder="Share a concise overview of your background, projects, or practical strengths..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="app-why" className={labelClass}>
                      Why would you like to work with Noventra? *
                    </label>
                    <textarea
                      id="app-why"
                      rows={3}
                      value={form.whyNoventra}
                      onChange={(e) => updateField('whyNoventra', e.target.value)}
                      placeholder="Tell us what draws you to human intelligence and building better AI..."
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              {/* STEP 4: Work Preferences */}
              {step === 4 && (
                <div className="space-y-4">
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    Step 4 — Work Preferences
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-arrangement" className={labelClass}>
                        Preferred work arrangement
                      </label>
                      <select
                        id="app-arrangement"
                        value={form.preferredWorkArrangement}
                        onChange={(e) => updateField('preferredWorkArrangement', e.target.value)}
                        className={inputClass}
                      >
                        {WORK_ARRANGEMENTS.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label htmlFor="app-emp-type" className={labelClass}>
                        Preferred employment type
                      </label>
                      <select
                        id="app-emp-type"
                        value={form.preferredEmploymentType}
                        onChange={(e) => updateField('preferredEmploymentType', e.target.value)}
                        className={inputClass}
                      >
                        {EMPLOYMENT_TYPES.map((item) => (
                          <option key={item} value={item}>
                            {item}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="app-availability" className={labelClass}>
                        Availability *
                      </label>
                      <input
                        id="app-availability"
                        type="text"
                        value={form.availability}
                        onChange={(e) => updateField('availability', e.target.value)}
                        placeholder="e.g., Immediate, 2 weeks notice, 1 month"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="app-tz" className={labelClass}>
                        Time zone *
                      </label>
                      <input
                        id="app-tz"
                        type="text"
                        value={form.timeZone}
                        onChange={(e) => updateField('timeZone', e.target.value)}
                        placeholder="e.g., IST (UTC+5:30), CET, EST"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  {selectedJob?.askWorkAuthorisation && (
                    <div>
                      <label htmlFor="app-auth" className={labelClass}>
                        Work authorisation (relevant to this role)
                      </label>
                      <input
                        id="app-auth"
                        type="text"
                        value={form.workAuthorisation ?? ''}
                        onChange={(e) => updateField('workAuthorisation', e.target.value)}
                        placeholder="Specify eligibility for the role location"
                        className={inputClass}
                      />
                    </div>
                  )}
                </div>
              )}

              {/* STEP 5: Review and Submit */}
              {step === 5 && (
                <div className="space-y-5">
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    Step 5 — Review and Submit
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-[13.5px]">
                    <div className="rounded-xl border border-[#E7DEC8] bg-white p-4 space-y-1.5">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                        Personal Information
                      </p>
                      <p className="font-semibold text-[#0B2326]">{form.fullName}</p>
                      <p className="text-[#313E3E]">{form.email}</p>
                      <p className="text-[#313E3E]">
                        {form.phoneCountryCode} {form.phoneNumber}
                      </p>
                      <p className="text-[#4B4437]">
                        {form.city}, {form.country}
                      </p>
                    </div>

                    <div className="rounded-xl border border-[#E7DEC8] bg-white p-4 space-y-1.5">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                        Role &amp; Preferences
                      </p>
                      <p className="font-semibold text-[#0B2326]">{form.positionTitle}</p>
                      <p className="text-[#313E3E]">
                        {form.department} · {form.yearsExperience}
                      </p>
                      <p className="text-[#313E3E]">
                        {form.preferredWorkArrangement} · {form.preferredEmploymentType}
                      </p>
                      <p className="text-[#4B4437]">
                        Availability: {form.availability} · {form.timeZone}
                      </p>
                    </div>

                    <div className="sm:col-span-2 rounded-xl border border-[#E7DEC8] bg-white p-4 space-y-1.5">
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                        Skills, Languages &amp; Portfolio
                      </p>
                      <p className="text-[#313E3E]">
                        <strong>Skills:</strong> {form.mainSkills}
                      </p>
                      <p className="text-[#313E3E]">
                        <strong>Languages:</strong> {form.languagesSpoken}
                      </p>
                      <p className="text-[#313E3E]">
                        <strong>Resume:</strong> {form.resumeFileName ?? 'No PDF attached'}
                      </p>
                      <p className="text-[#313E3E] pt-1">
                        <strong>Introduction:</strong> {form.introduction}
                      </p>
                    </div>
                  </div>

                  {/* Privacy Notice & Explicit Consent */}
                  <div className="rounded-xl border border-[#E7DEC8] bg-[#FDF6ED] p-5 space-y-3">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5" />
                      <div className="text-[12.5px] leading-[1.6] text-[#313E3E]">
                        <p className="font-semibold text-[#0B2326]">Privacy &amp; Data Handling Notice</p>
                        <p className="mt-1">
                          When Noventra connects a live recruitment system, candidate details will
                          only be used to evaluate applications and communicate regarding relevant
                          roles, with clear procedures to request data removal. In this frontend
                          preview, your details are not transmitted, uploaded, or stored anywhere.
                        </p>
                      </div>
                    </div>

                    <label className="flex items-start gap-2.5 text-[13px] text-[#0B2326] cursor-pointer pt-1">
                      <input
                        type="checkbox"
                        checked={form.privacyConsent}
                        onChange={(e) => updateField('privacyConsent', e.target.checked)}
                        className="mt-0.5 h-4 w-4 rounded border-[#DDD3BD] text-[#084145] focus:ring-[#084145]"
                      />
                      <span>
                        I have reviewed the information above and consent to processing for this
                        application preview. I understand no submission is transmitted yet.
                      </span>
                    </label>
                  </div>
                </div>
              )}

              {stepError && (
                <p role="alert" className="text-[13.5px] font-medium text-red-700">
                  {stepError}
                </p>
              )}

              {/* Navigation Buttons */}
              <div className="pt-4 border-t border-[#E7DEC8] flex items-center justify-between gap-4">
                {step > 1 ? (
                  <button
                    type="button"
                    onClick={handleBack}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145]/5 px-5 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Previous step</span>
                  </button>
                ) : (
                  <span className="text-[12.5px] text-[#625949]">
                    Never share payment or banking details.
                  </span>
                )}

                {step < 5 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors"
                  >
                    <span>Continue</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors"
                  >
                    <Check className="h-4 w-4" />
                    <span>Validate Preview Submission</span>
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
