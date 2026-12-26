import type { ContactFormErrors, ContactFormValues } from '../data/contactData';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = 'Please enter your full name.';
  } else if (values.fullName.trim().length < 2) {
    errors.fullName = 'Full name must be at least 2 characters.';
  }

  if (!values.workEmail.trim()) {
    errors.workEmail = 'Please enter your work email address.';
  } else if (!EMAIL_REGEX.test(values.workEmail.trim())) {
    errors.workEmail = 'Please enter a valid email address (for example, name@company.com).';
  }

  if (!values.company.trim()) {
    errors.company = 'Please enter your company or organisation name.';
  }

  if (!values.country.trim()) {
    errors.country = 'Please enter your country or region.';
  }

  if (!values.enquiryType) {
    errors.enquiryType = 'Please select an enquiry type.';
  }

  const trimmedReq = values.projectRequirements.trim();
  if (!trimmedReq) {
    errors.projectRequirements = 'Please describe your project or service requirements.';
  } else if (trimmedReq.length < 20) {
    errors.projectRequirements =
      'Please provide a bit more context (at least 20 characters) so your enquiry is clear.';
  }

  return errors;
}

export type ContactSubmissionResult =
  | {
      status: 'delivered';
      referenceId: string;
      receivedAt: string;
    }
  | {
      status: 'unavailable';
      reason: string;
      preparedAt: string;
      draft: ContactFormValues;
    }
  | {
      status: 'error';
      message: string;
    };

/**
 * Clean submission service abstraction for future backend integration.
 *
 * No backend endpoint or email delivery service is currently configured in this
 * project. Configure `VITE_CONTACT_API_ENDPOINT` in a future deployment to send
 * real POST requests. Until then, this function transparently returns
 * `status: 'unavailable'` so the UI never falsely claims an enquiry was sent.
 */
export async function submitProjectEnquiry(
  values: ContactFormValues
): Promise<ContactSubmissionResult> {
  const endpoint = import.meta.env.VITE_CONTACT_API_ENDPOINT as string | undefined;

  const sanitisedPayload: ContactFormValues = {
    fullName: values.fullName.trim(),
    workEmail: values.workEmail.trim(),
    company: values.company.trim(),
    jobTitle: values.jobTitle.trim(),
    country: values.country.trim(),
    enquiryType: values.enquiryType,
    projectRequirements: values.projectRequirements.trim(),
    estimatedScale: values.estimatedScale.trim(),
    expectedTimeline: values.expectedTimeline.trim(),
    additionalInfo: values.additionalInfo.trim(),
  };

  if (!endpoint || endpoint.trim().length === 0) {
    // Short pause so processing / duplicate-submit guard states remain clear.
    await new Promise((resolve) => window.setTimeout(resolve, 450));
    return {
      status: 'unavailable',
      reason:
        'No backend submission endpoint or verified email service is connected to this application yet. Your enquiry has not been delivered or stored.',
      preparedAt: new Date().toISOString(),
      draft: sanitisedPayload,
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(sanitisedPayload),
    });

    if (!response.ok) {
      return {
        status: 'error',
        message: `The enquiry service responded with status ${response.status}. Your message was not confirmed as delivered.`,
      };
    }

    const data = (await response.json().catch(() => null)) as { referenceId?: string } | null;
    if (!data || typeof data.referenceId !== 'string') {
      return {
        status: 'error',
        message:
          'The server did not return a valid confirmation receipt. Please verify before assuming delivery.',
      };
    }

    return {
      status: 'delivered',
      referenceId: data.referenceId,
      receivedAt: new Date().toISOString(),
    };
  } catch {
    return {
      status: 'error',
      message: 'Unable to reach the configured enquiry service. Please check your connection and try again.',
    };
  }
}

export function formatEnquirySummaryText(values: ContactFormValues): string {
  const lines = [
    `Noventra Technologies — Project Enquiry Draft`,
    `Full name: ${values.fullName}`,
    `Work email: ${values.workEmail}`,
    `Company / organisation: ${values.company}`,
    `Job title: ${values.jobTitle || '(not provided)'}`,
    `Country: ${values.country}`,
    `Enquiry type: ${values.enquiryType}`,
    `Project / service requirements:\n${values.projectRequirements}`,
    `Estimated project scale: ${values.estimatedScale || '(not specified)'}`,
    `Expected timeline: ${values.expectedTimeline || '(not specified)'}`,
    `Additional information: ${values.additionalInfo || '(none)'}`,
  ];
  return lines.join('\n\n');
}
