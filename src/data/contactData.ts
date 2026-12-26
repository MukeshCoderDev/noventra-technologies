export const ENQUIRY_TYPES = [
  'AI Data Sourcing & Licensing',
  'Human Intelligence & Expert Networks',
  'Data Annotation & Engineering',
  'AI Evaluation & Model Intelligence',
  'Managed AI Data Operations',
  'Image and Video Annotation',
  'Audio & Transcription',
  'Multilingual Data',
  'Data Quality Assurance',
  'Partnership Enquiry',
  'General Business Enquiry',
] as const;

export type EnquiryType = (typeof ENQUIRY_TYPES)[number];

export const PROJECT_SCALE_OPTIONS = [
  'Exploratory pilot / small sample',
  'Single bounded dataset batch',
  'Multi-stage or recurring workflow',
  'Large-scale programme (scope to be discussed)',
  'Not yet decided',
] as const;

export const EXPECTED_TIMELINE_OPTIONS = [
  'Exploratory discussion only',
  'Flexible / planning stage',
  'Upcoming quarter',
  'Within the next few months',
  'To be confirmed during scoping',
] as const;

export interface ContactFormValues {
  fullName: string;
  workEmail: string;
  company: string;
  jobTitle: string;
  country: string;
  enquiryType: EnquiryType | '';
  projectRequirements: string;
  estimatedScale: string;
  expectedTimeline: string;
  additionalInfo: string;
}

export type ContactFormErrors = Partial<Record<keyof ContactFormValues, string>>;

export const INITIAL_CONTACT_VALUES: ContactFormValues = {
  fullName: '',
  workEmail: '',
  company: '',
  jobTitle: '',
  country: '',
  enquiryType: '',
  projectRequirements: '',
  estimatedScale: '',
  expectedTimeline: '',
  additionalInfo: '',
};

export interface EnquiryChannelItem {
  id: string;
  label: string;
  statusLabel: string;
  valueDisplay: string;
  description: string;
  isConfigured: boolean;
  href: string | null;
}

/**
 * Other enquiry channels.
 * Honesty note: No confirmed business phone number, WhatsApp, LinkedIn URL,
 * or verified office address exists in this project yet. Leave `isConfigured: false`
 * and `href: null` until official company details are confirmed.
 */
export const ENQUIRY_CHANNELS: EnquiryChannelItem[] = [
  {
    id: 'business-email',
    label: 'Business Email',
    statusLabel: 'Placeholder — confirmation pending',
    valueDisplay: '[Official business email to be confirmed]',
    description:
      'Reserved for Noventra’s confirmed business enquiry inbox once email routing is verified.',
    isConfigured: false,
    href: null,
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    statusLabel: 'Placeholder — not yet published',
    valueDisplay: '[Official WhatsApp channel not yet provided]',
    description:
      'No verified WhatsApp business number is published yet. Do not rely on unofficial numbers.',
    isConfigured: false,
    href: null,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    statusLabel: 'Placeholder — not yet published',
    valueDisplay: '[Official company LinkedIn URL to be added]',
    description:
      'Will link directly to Noventra Technologies’ verified company page once confirmed.',
    isConfigured: false,
    href: null,
  },
  {
    id: 'other-channels',
    label: 'Other Official Channels',
    statusLabel: 'Placeholder — awaiting details',
    valueDisplay: '[Additional verified channels / regions TBD]',
    description:
      'Registered office details and regional enquiry contacts will only be published after confirmation.',
    isConfigured: false,
    href: null,
  },
];

export interface ContactFAQItem {
  question: string;
  answer: string;
}

export const CONTACT_FAQS: ContactFAQItem[] = [
  {
    question: 'What types of AI data projects can organisations discuss with Noventra?',
    answer:
      'Organisations can reach out to discuss any of Noventra’s five business pillars—AI Data Sourcing & Licensing, Human Intelligence & Expert Networks, Data Annotation & Engineering, AI Evaluation & Model Intelligence, and Managed AI Data Operations—alongside specific image, video, audio, or multilingual requirements. Final scope and readiness are always confirmed individually.',
  },
  {
    question: 'Can organisations discuss custom annotation requirements?',
    answer:
      'Yes. You can share details about your data formats, desired categories, bounding box or segmentation needs, timeline markers, and quality expectations so we can assess whether requirements align with Noventra’s developing and planned capabilities.',
  },
  {
    question: 'Can Noventra discuss data licensing and sourcing?',
    answer:
      'Yes, you can submit a scoping enquiry regarding lawful data sourcing and rights-based dataset requirements. Noventra emphasises appropriate ownership, written permissions, and clear usage rights before any data enters a workflow. We do not claim pre-built licensed catalogues that are not confirmed.',
  },
  {
    question: 'Can organisations enquire about multilingual data?',
    answer:
      'Yes. Enquiries can describe target languages, dialects, transcription needs, translation review, or regional nuance requirements. Specific language availability is confirmed per project rather than guaranteed in advance.',
  },
  {
    question: 'How can a potential partner contact Noventra?',
    answer:
      'Select “Partnership Enquiry” in the project enquiry form above to describe the type of collaboration you have in mind. Please note that while no backend delivery service is connected to this frontend preview, the form validates and formats your draft cleanly for future submission.',
  },
  {
    question: 'What information should a project enquiry include?',
    answer:
      'Helpful details include the type of data (text, image, audio, or video), what you are trying to build or evaluate, target languages if relevant, any known data-rights or privacy considerations, and a rough sense of scope or timeline. Do not include confidential credentials, passwords, or sensitive personal data in an initial enquiry form.',
  },
];
