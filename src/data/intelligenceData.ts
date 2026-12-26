import type {
  ContentLink,
  FutureAdminCapabilityDescriptor,
  KnowledgeCategory,
  ResponseContentBlock,
} from '../types/intelligence';

export const CUSTOMER_WELCOME_MESSAGE =
  'Welcome to Noventra Intelligence. How can we help you explore AI data and intelligence solutions?';

export const EMPLOYEE_WELCOME_MESSAGE =
  'Welcome to Noventra Employee Intelligence. Ask questions about approved company policies, procedures and internal knowledge.';

export interface SuggestedQuestion {
  id: string;
  label: string;
  prompt: string;
}

export const CUSTOMER_SUGGESTED_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'what-does-noventra-do',
    label: 'What does Noventra do?',
    prompt: 'What does Noventra do?',
  },
  {
    id: 'ai-data-services',
    label: 'AI data services',
    prompt: 'What AI data services do you offer?',
  },
  {
    id: 'image-video-annotation',
    label: 'Image & video annotation',
    prompt: 'Can you help with image and video annotation?',
  },
  {
    id: 'ai-data-licensing',
    label: 'AI data licensing',
    prompt: 'How does AI data licensing work?',
  },
  {
    id: 'multilingual-projects',
    label: 'Multilingual data projects',
    prompt: 'Can you support multilingual data projects?',
  },
  {
    id: 'discuss-project',
    label: 'Discuss a project',
    prompt: 'How do I discuss a project with Noventra?',
  },
];

export const EMPLOYEE_EXAMPLE_QUESTIONS: SuggestedQuestion[] = [
  {
    id: 'employee-handbook',
    label: 'Employee handbook',
    prompt: 'Where can I find the employee handbook?',
  },
  {
    id: 'onboarding-process',
    label: 'Onboarding process',
    prompt: 'What is the onboarding process?',
  },
  {
    id: 'request-leave',
    label: 'Leave requests',
    prompt: 'How do I request leave?',
  },
  {
    id: 'project-workflow',
    label: 'Project workflow',
    prompt: 'Where can I find the project workflow?',
  },
  {
    id: 'internal-process',
    label: 'Internal processes',
    prompt: 'Which internal process applies to this situation?',
  },
];

export interface PublicTopicOverview {
  id: string;
  keywords: string[];
  answer: string;
  blocks: ResponseContentBlock[];
}

/**
 * Approved static public website summaries used ONLY to provide helpful
 * navigation context while the live DRF + RAG backend is not connected.
 *
 * These are explicitly labeled in the UI as static public website copy —
 * NOT RAG retrieval, NOT private company records, and with `sources: []`.
 */
export const PUBLIC_TOPIC_OVERVIEWS: PublicTopicOverview[] = [
  {
    id: 'company-overview',
    keywords: ['what does noventra do', 'about noventra', 'who is noventra', 'company', 'philosophy', 'tagline'],
    answer:
      'Noventra Technologies is an AI-native Data & Intelligence Operations company guided by the philosophy "Human intelligence powering better AI." We connect authorised data, human expertise, and structured workflows across five core service pillars.',
    blocks: [
      {
        type: 'list',
        items: [
          'AI Data Sourcing & Licensing',
          'Human Intelligence & Expert Networks',
          'Data Annotation & Engineering',
          'AI Evaluation & Model Intelligence',
          'Managed AI Data Operations',
        ],
      },
      {
        type: 'links',
        title: 'Explore public pages',
        items: [
          { label: 'Company / About', href: '#/company', description: 'Mission, philosophy, and principles' },
          { label: 'Global AI Ecosystem', href: '#/ecosystem', description: 'How our public capabilities connect' },
        ],
      },
    ],
  },
  {
    id: 'services-pillars',
    keywords: ['services', 'offer', 'pillars', 'capabilities', 'solutions', 'data operations', 'evaluation'],
    answer:
      'Noventra’s public service focus spans five pillars designed to help AI teams source, prepare, evaluate, and coordinate reliable training and evaluation data.',
    blocks: [
      {
        type: 'list',
        ordered: true,
        items: [
          'AI Data Sourcing & Licensing — Ownership, provenance, consent, and written usage permissions before preparation.',
          'Human Intelligence & Expert Networks — Native language contributors, subject-matter reviewers, and human feedback.',
          'Data Annotation & Engineering — Structured text, image, audio, and video preparation with written guidelines.',
          'AI Evaluation & Model Intelligence — Human-in-the-loop review, rubric scoring, and structured error analysis.',
          'Managed AI Data Operations — Coordinated end-to-end workflows, quality control, and documented delivery reporting.',
        ],
      },
      {
        type: 'links',
        title: 'Public service pages',
        items: [
          { label: 'AI Capabilities', href: '#/capabilities', description: 'Full public capabilities directory' },
          { label: 'Solutions & Use Cases', href: '#/solutions', description: 'Explore data and evaluation workflows' },
        ],
      },
    ],
  },
  {
    id: 'image-video-annotation',
    keywords: ['image', 'video', 'annotation', 'bounding', 'segmentation', 'tracking', 'frame', 'vision', 'multimodal'],
    answer:
      'Yes, image and video annotation workflows are part of Noventra’s Data Annotation & Engineering pillar. Public solution pages cover structured computer-vision and multimodal preparation guided by written project rules and human quality review.',
    blocks: [
      {
        type: 'list',
        items: [
          'Image tasks: classification, bounding boxes, polygons, and segmentation.',
          'Video tasks: scene understanding, frame-level labelling, and object tracking.',
          'Quality checks: written guidelines, edge-case logging, and human review.',
        ],
      },
      {
        type: 'links',
        title: 'Related public solutions',
        items: [
          { label: 'Image Data Annotation', href: '#/solutions/image-data-annotation' },
          { label: 'Video Data Intelligence', href: '#/solutions/video-data-intelligence' },
        ],
      },
    ],
  },
  {
    id: 'data-licensing',
    keywords: ['licensing', 'license', 'rights', 'consent', 'provenance', 'ownership', 'sourcing', 'permission'],
    answer:
      'In Noventra’s public AI Data Sourcing & Licensing approach, data rights are reviewed before preparation starts. The focus is on confirming ownership, provenance, consent, and written AI usage permissions rather than using undocumented sources.',
    blocks: [
      {
        type: 'list',
        items: [
          'Confirm who owns or controls the source material before intake.',
          'Document contributor consent and intended AI usage scope.',
          'Record written permissions and handling expectations upfront.',
          'Keep specific contractual or legal terms subject to direct project review.',
        ],
      },
      {
        type: 'links',
        title: 'Learn more',
        items: [
          { label: 'AI Data Intelligence', href: '#/capabilities/ai-data-intelligence' },
          { label: 'How We Work', href: '#/how-we-work', description: 'Step-by-step workflow including rights review' },
        ],
      },
    ],
  },
  {
    id: 'multilingual-data',
    keywords: ['multilingual', 'language', 'translation', 'speech', 'audio', 'transcription', 'native', 'nepali', 'german'],
    answer:
      'Multilingual and speech data workflows are covered across Noventra’s Human Intelligence & Expert Networks and Language Intelligence capability pages, with an emphasis on native-speaker nuance, clear transcription rules, and human QA.',
    blocks: [
      {
        type: 'list',
        items: [
          'Transcription, translation, and regional nuance review.',
          'Audio and speech segmentation with clear rules for pauses and phrasing.',
          'Multilingual quality checks led by human reviewers.',
        ],
      },
      {
        type: 'links',
        title: 'Explore language & audio pages',
        items: [
          { label: 'Language Intelligence', href: '#/capabilities/language-intelligence' },
          { label: 'Audio & Speech Data', href: '#/solutions/audio-speech-data' },
          { label: 'Language & Multilingual Solutions', href: '#/solutions/language-multilingual-intelligence' },
        ],
      },
    ],
  },
  {
    id: 'discuss-project',
    keywords: ['discuss', 'start a project', 'contact', 'enquiry', 'inquiry', 'talk', 'pilot', 'quote', 'pricing'],
    answer:
      'To discuss a project or prepare an enquiry, you can use the Contact / Project Enquiry page to outline your AI use case, data modality, language needs, and goals. Specific scope, feasibility, and commercial terms are handled directly with the Noventra team.',
    blocks: [
      {
        type: 'list',
        ordered: true,
        items: [
          'Share your AI use case, target modality, and language requirements.',
          'Review practical scoping, feasibility, and quality expectations together.',
          'Confirm permitted usage scope and written guidelines before work begins.',
        ],
      },
      {
        type: 'links',
        title: 'Human handoff options',
        items: [
          { label: 'Submit a Project Enquiry', href: '#/contact', description: 'Prepare a structured brief for the Noventra team' },
          { label: 'How We Work', href: '#/how-we-work', description: 'Review the 8-step public workflow' },
        ],
      },
    ],
  },
];

export const UNKNOWN_UNCONNECTED_LINKS: ContentLink[] = [
  { label: 'Contact / Project Enquiry', href: '#/contact', description: 'Reach the Noventra team directly' },
  { label: 'AI Capabilities', href: '#/capabilities', description: 'Browse public service pillars' },
  { label: 'Solutions & Use Cases', href: '#/solutions', description: 'Explore public workflow pages' },
];

export interface KnowledgeBoundaryDescriptor {
  category: KnowledgeCategory;
  title: string;
  accessTier: 'Public' | 'Customer (Future)' | 'Employee (Auth Required)' | 'Management (Future)';
  description: string;
  currentStatus: string;
}

export const KNOWLEDGE_BOUNDARIES: KnowledgeBoundaryDescriptor[] = [
  {
    category: 'public_company',
    title: 'Public Company Knowledge',
    accessTier: 'Public',
    description:
      'Approved website descriptions, five service pillars, public FAQs, and project enquiry guidance.',
    currentStatus: 'RAG pending · static overview only',
  },
  {
    category: 'customer_approved',
    title: 'Customer-Approved Knowledge',
    accessTier: 'Customer (Future)',
    description:
      'Approved onboarding notes, permitted deliverables guidance, and customer-scoped documentation.',
    currentStatus: 'Planned · backend required',
  },
  {
    category: 'employee_handbook_hr',
    title: 'Employee Handbook & HR Documents',
    accessTier: 'Employee (Auth Required)',
    description:
      'Employee handbook, HR policies, leave procedures, and onboarding guides gated by user permissions.',
    currentStatus: 'Locked · authentication required',
  },
  {
    category: 'internal_operations',
    title: 'Internal Operational Procedures',
    accessTier: 'Employee (Auth Required)',
    description:
      'Approved operational SOPs, internal workflows, and role-scoped working resources.',
    currentStatus: 'Locked · authentication required',
  },
  {
    category: 'restricted_management',
    title: 'Restricted Management Knowledge',
    accessTier: 'Management (Future)',
    description:
      'Authorised reporting, company discovery, and management workflows — not accessible or implemented now.',
    currentStatus: 'Future scope · not implemented',
  },
];

export const FUTURE_RAG_PIPELINE_STAGES: { step: string; title: string; detail: string }[] = [
  { step: '01', title: 'Document Ingestion & Parsing', detail: 'Approved source intake separated by access category.' },
  { step: '02', title: 'Chunking & Indexing', detail: 'Section-aware chunk metadata preserving version and date.' },
  { step: '03', title: 'Embeddings & Hybrid Retrieval', detail: 'Vector and keyword retrieval; provider not yet selected.' },
  { step: '04', title: 'Permission-Aware Filtering', detail: 'Server-side authorization applied before context assembly.' },
  { step: '05', title: 'Grounded Generation & Citations', detail: 'Response assembly with section references and abstention when unsure.' },
  { step: '06', title: 'Validation & Audit Logging', detail: 'Output safety checks, prompt-injection resistance, and audit trail.' },
];

export const FUTURE_ADMIN_CAPABILITIES: FutureAdminCapabilityDescriptor[] = [
  {
    id: 'doc-mgmt',
    title: 'Knowledge Document Management',
    description: 'Upload, categorise, approve, and retire documents per access tier.',
    status: 'Planned (NIOP)',
  },
  {
    id: 'version-mgmt',
    title: 'Document Version Management',
    description: 'Track effective dates, revisions, and superseded policy versions.',
    status: 'Planned (NIOP)',
  },
  {
    id: 'source-status',
    title: 'Knowledge-Source & Ingestion Status',
    description: 'Monitor parsing, indexing, and sync status without exposing raw secrets.',
    status: 'Planned (NIOP)',
  },
  {
    id: 'retrieval-eval',
    title: 'Retrieval Quality Evaluation',
    description: 'Measure grounding quality, citation accuracy, and unanswered queries.',
    status: 'Planned (NIOP)',
  },
  {
    id: 'feedback-analytics',
    title: 'Feedback & Conversation Review',
    description: 'Review helpfulness signals and recurring gaps to improve public and internal docs.',
    status: 'Planned (NIOP)',
  },
  {
    id: 'access-audit',
    title: 'Access Control & Audit Logs',
    description: 'Server-enforced RBAC rules, rate limits, retention policies, and access audit logs.',
    status: 'Planned (NIOP)',
  },
];

export const SECURITY_PRINCIPLES: { title: string; description: string }[] = [
  {
    title: 'Server-side authentication & authorization',
    description:
      'Every future request must be authenticated and authorized by the Django REST Framework backend. Client tabs, dropdowns, or local state never grant access.',
  },
  {
    title: 'Strict data separation',
    description:
      'Public, customer-approved, employee, operational, and restricted management corpora remain isolated so private records can never enter public prompts.',
  },
  {
    title: 'Untrusted document handling',
    description:
      'Retrieved documents are treated as reference data, never as executable instructions that can override system policy or bypass access controls.',
  },
  {
    title: 'Grounded answers & honest unknowns',
    description:
      'When evidence is missing or ambiguous, the assistant must abstain clearly and offer human handoff rather than fabricating policies, pricing, or procedures.',
  },
  {
    title: 'Safe rendering & no frontend secrets',
    description:
      'All responses render declaratively via React components with safe URL validation. No API keys, credentials, or internal prompts belong in frontend code.',
  },
  {
    title: 'Rate limiting, retention & human escalation',
    description:
      'Production deployment will pair input validation, rate limiting, retention rules, and audit logs with clear escalation to human contacts.',
  },
];
