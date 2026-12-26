import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Info,
  Loader2,
  Send,
} from 'lucide-react';
import {
  ENQUIRY_TYPES,
  EXPECTED_TIMELINE_OPTIONS,
  INITIAL_CONTACT_VALUES,
  PROJECT_SCALE_OPTIONS,
  type ContactFormErrors,
  type ContactFormValues,
  type EnquiryType,
} from '../../data/contactData';
import {
  formatEnquirySummaryText,
  submitProjectEnquiry,
  validateContactForm,
  type ContactSubmissionResult,
} from '../../services/contactService';
import {
  ContactFormField,
  getInputBorderClass,
  INPUT_BASE_CLASS,
} from './ContactFormField';

export function ProjectEnquiryForm() {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_VALUES);
  const [errors, setErrors] = useState<ContactFormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<ContactSubmissionResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [formBannerError, setFormBannerError] = useState<string | null>(null);

  const updateField = <K extends keyof ContactFormValues>(
    field: K,
    value: ContactFormValues[K]
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (formBannerError) {
      setFormBannerError(null);
    }
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (submitting) return;

    const validationErrors = validateContactForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setFormBannerError(
        'Please review the highlighted fields before submitting your enquiry.'
      );
      setResult(null);
      return;
    }

    setErrors({});
    setFormBannerError(null);
    setSubmitting(true);
    setResult(null);

    try {
      const submissionResult = await submitProjectEnquiry(values);
      setResult(submissionResult);
    } finally {
      setSubmitting(false);
    }
  };

  const handleCopyDraft = async (draft: ContactFormValues) => {
    const text = formatEnquirySummaryText(draft);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_CONTACT_VALUES);
    setErrors({});
    setFormBannerError(null);
    setResult(null);
    setCopied(false);
  };

  // Real delivered confirmation — only rendered when an actual backend returns 2xx + receipt.
  if (result?.status === 'delivered') {
    return (
      <div className="rounded-3xl border border-[#084145]/30 bg-white p-8 sm:p-10 text-center">
        <CheckCircle2 className="h-12 w-12 text-[#084145] mx-auto" aria-hidden="true" />
        <h3 className="mt-4 font-editorial font-normal text-[30px] text-[#0B2326]">
          Enquiry Received
        </h3>
        <p className="mt-2.5 text-[15px] leading-[1.64] text-[#313E3E] max-w-lg mx-auto">
          Your project enquiry has been confirmed by the server with reference{' '}
          <span className="font-mono-tech font-semibold text-[#084145]">{result.referenceId}</span>.
        </p>
        <button
          type="button"
          onClick={handleReset}
          className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
        >
          Start another enquiry
        </button>
      </div>
    );
  }

  // Honest unavailable / demo state when no backend submission service is connected.
  if (result?.status === 'unavailable') {
    return (
      <div className="rounded-3xl border border-[#BD7D22]/45 bg-white p-6 sm:p-9">
        <div className="flex items-start gap-3">
          <AlertCircle className="h-6 w-6 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#8F5C14]">
              Demo Preview · Not Delivered
            </p>
            <h3 className="mt-1 font-editorial font-normal text-[28px] leading-snug text-[#0B2326]">
              Submission Unavailable — Backend Not Connected
            </h3>
            <p className="mt-2.5 text-[14.5px] leading-[1.64] text-[#313E3E]">
              {result.reason}
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-5 space-y-2.5 text-[13.5px] text-[#313E3E]">
          <p className="font-semibold text-[#0B2326] mb-1">Validated Enquiry Draft Summary</p>
          <p>
            <strong className="text-[#0B2326]">Name:</strong> {result.draft.fullName}
          </p>
          <p>
            <strong className="text-[#0B2326]">Work email:</strong> {result.draft.workEmail}
          </p>
          <p>
            <strong className="text-[#0B2326]">Organisation:</strong> {result.draft.company}
            {result.draft.jobTitle ? ` · ${result.draft.jobTitle}` : ''}
          </p>
          <p>
            <strong className="text-[#0B2326]">Country:</strong> {result.draft.country}
          </p>
          <p>
            <strong className="text-[#0B2326]">Enquiry type:</strong> {result.draft.enquiryType}
          </p>
          {result.draft.estimatedScale && (
            <p>
              <strong className="text-[#0B2326]">Estimated scale:</strong>{' '}
              {result.draft.estimatedScale}
            </p>
          )}
          {result.draft.expectedTimeline && (
            <p>
              <strong className="text-[#0B2326]">Expected timeline:</strong>{' '}
              {result.draft.expectedTimeline}
            </p>
          )}
          <div className="pt-2 border-t border-[#E7DEC8]">
            <p className="font-semibold text-[#0B2326]">Project requirements:</p>
            <p className="mt-1 whitespace-pre-wrap text-[#4B4437]">
              {result.draft.projectRequirements}
            </p>
          </div>
          {result.draft.additionalInfo && (
            <div className="pt-2 border-t border-[#E7DEC8]">
              <p className="font-semibold text-[#0B2326]">Additional information:</p>
              <p className="mt-1 whitespace-pre-wrap text-[#4B4437]">
                {result.draft.additionalInfo}
              </p>
            </div>
          )}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setResult(null)}
            className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[14px] font-medium text-white transition-colors"
          >
            Back to edit draft
          </button>
          <button
            type="button"
            onClick={() => handleCopyDraft(result.draft)}
            className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED] hover:bg-[#084145]/5 px-5 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Draft copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" aria-hidden="true" />
                <span>Copy draft summary</span>
              </>
            )}
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="rounded-full px-4 py-2.5 text-[13.5px] font-medium text-[#625949] hover:text-[#0B2326] transition-colors"
          >
            Clear form
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitting}
      className="rounded-3xl border border-[#E7DEC8] bg-white p-6 sm:p-9 space-y-6"
    >
      <div className="rounded-2xl border border-[#BD7D22]/35 bg-[#FDF6ED] px-4 py-3.5 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#4B4437]">
        <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
        <p>
          <strong className="text-[#0B2326]">Submission status:</strong> No backend delivery service
          is currently connected to this site preview. Submitting validates your enquiry and prepares
          a reviewable draft—it will <strong>not</strong> claim your message was sent or received.
        </p>
      </div>

      {formBannerError && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-red-800"
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{formBannerError}</span>
        </div>
      )}

      {result?.status === 'error' && (
        <div
          role="alert"
          className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 flex items-start gap-2.5 text-[13.5px] text-red-800"
        >
          <AlertCircle className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{result.message}</span>
        </div>
      )}

      {/* Row 1: Name & Work Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <ContactFormField
          id="contact-fullName"
          label="Full name"
          required
          error={errors.fullName}
        >
          <input
            id="contact-fullName"
            type="text"
            value={values.fullName}
            onChange={(e) => updateField('fullName', e.target.value)}
            placeholder="Your full name"
            aria-invalid={Boolean(errors.fullName)}
            aria-describedby={errors.fullName ? 'contact-fullName-error' : undefined}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(Boolean(errors.fullName))}`}
          />
        </ContactFormField>

        <ContactFormField
          id="contact-workEmail"
          label="Work email"
          required
          error={errors.workEmail}
        >
          <input
            id="contact-workEmail"
            type="email"
            value={values.workEmail}
            onChange={(e) => updateField('workEmail', e.target.value)}
            placeholder="name@organisation.com"
            aria-invalid={Boolean(errors.workEmail)}
            aria-describedby={errors.workEmail ? 'contact-workEmail-error' : undefined}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(Boolean(errors.workEmail))}`}
          />
        </ContactFormField>
      </div>

      {/* Row 2: Company & Job Title */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <ContactFormField
          id="contact-company"
          label="Company or organisation"
          required
          error={errors.company}
        >
          <input
            id="contact-company"
            type="text"
            value={values.company}
            onChange={(e) => updateField('company', e.target.value)}
            placeholder="Organisation name"
            aria-invalid={Boolean(errors.company)}
            aria-describedby={errors.company ? 'contact-company-error' : undefined}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(Boolean(errors.company))}`}
          />
        </ContactFormField>

        <ContactFormField id="contact-jobTitle" label="Job title" optional>
          <input
            id="contact-jobTitle"
            type="text"
            value={values.jobTitle}
            onChange={(e) => updateField('jobTitle', e.target.value)}
            placeholder="e.g. Research Lead, Data Manager"
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(false)}`}
          />
        </ContactFormField>
      </div>

      {/* Row 3: Country & Enquiry Type */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <ContactFormField
          id="contact-country"
          label="Country"
          required
          error={errors.country}
        >
          <input
            id="contact-country"
            type="text"
            value={values.country}
            onChange={(e) => updateField('country', e.target.value)}
            placeholder="Country or region"
            aria-invalid={Boolean(errors.country)}
            aria-describedby={errors.country ? 'contact-country-error' : undefined}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(Boolean(errors.country))}`}
          />
        </ContactFormField>

        <ContactFormField
          id="contact-enquiryType"
          label="Enquiry type"
          required
          error={errors.enquiryType}
        >
          <select
            id="contact-enquiryType"
            value={values.enquiryType}
            onChange={(e) =>
              updateField('enquiryType', e.target.value as EnquiryType | '')
            }
            aria-invalid={Boolean(errors.enquiryType)}
            aria-describedby={errors.enquiryType ? 'contact-enquiryType-error' : undefined}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(Boolean(errors.enquiryType))}`}
          >
            <option value="">Select an enquiry type...</option>
            {ENQUIRY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </ContactFormField>
      </div>

      {/* Row 4: Project or Service Requirements */}
      <ContactFormField
        id="contact-projectRequirements"
        label="Project or service requirements"
        required
        hint="Describe data types, languages, annotation or evaluation goals, and any known permissions context. Do not include passwords or confidential credentials."
        error={errors.projectRequirements}
      >
        <textarea
          id="contact-projectRequirements"
          rows={5}
          value={values.projectRequirements}
          onChange={(e) => updateField('projectRequirements', e.target.value)}
          placeholder="Outline what you want to collect, label, transcribe, evaluate, or discuss..."
          aria-invalid={Boolean(errors.projectRequirements)}
          aria-describedby={
            errors.projectRequirements
              ? 'contact-projectRequirements-error'
              : 'contact-projectRequirements-hint'
          }
          className={`${INPUT_BASE_CLASS} resize-y ${getInputBorderClass(
            Boolean(errors.projectRequirements)
          )}`}
        />
      </ContactFormField>

      {/* Row 5: Estimated Scale & Expected Timeline */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <ContactFormField
          id="contact-estimatedScale"
          label="Estimated project scale"
          optional
        >
          <select
            id="contact-estimatedScale"
            value={values.estimatedScale}
            onChange={(e) => updateField('estimatedScale', e.target.value)}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(false)}`}
          >
            <option value="">Select approximate scale...</option>
            {PROJECT_SCALE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </ContactFormField>

        <ContactFormField
          id="contact-expectedTimeline"
          label="Expected timeline"
          optional
        >
          <select
            id="contact-expectedTimeline"
            value={values.expectedTimeline}
            onChange={(e) => updateField('expectedTimeline', e.target.value)}
            className={`${INPUT_BASE_CLASS} ${getInputBorderClass(false)}`}
          >
            <option value="">Select timeline...</option>
            {EXPECTED_TIMELINE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </ContactFormField>
      </div>

      {/* Row 6: Additional Information */}
      <ContactFormField
        id="contact-additionalInfo"
        label="Additional information"
        optional
      >
        <textarea
          id="contact-additionalInfo"
          rows={3}
          value={values.additionalInfo}
          onChange={(e) => updateField('additionalInfo', e.target.value)}
          placeholder="Any other helpful context, constraints, or questions..."
          className={`${INPUT_BASE_CLASS} resize-y ${getInputBorderClass(false)}`}
        />
      </ContactFormField>

      {/* Submit Bar */}
      <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-[#E7DEC8]">
        <p className="text-[12.5px] text-[#625949]">
          Fields marked <span className="text-[#BD7D22] font-semibold">*</span> are required.
        </p>

        <button
          type="submit"
          disabled={submitting}
          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] disabled:opacity-60 disabled:cursor-not-allowed px-7 py-3 text-[14.5px] font-medium text-white shadow-lg shadow-[#084145]/15 transition-colors"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              <span>Validating &amp; checking service...</span>
            </>
          ) : (
            <>
              <span>Submit Enquiry</span>
              <Send className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>
    </form>
  );
}
