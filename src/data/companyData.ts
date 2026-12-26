import { getCapabilityBySlug, type CapabilityStatus } from './capabilitiesData';

export interface CompanySectionLink {
  id: string;
  label: string;
}

export const COMPANY_SECTION_LINKS: CompanySectionLink[] = [
  { id: 'company-introduction', label: 'Introduction' },
  { id: 'company-mission-vision', label: 'Mission & Vision' },
  { id: 'company-philosophy', label: 'Philosophy' },
  { id: 'company-principles', label: 'Principles' },
  { id: 'company-direction', label: 'Five Pillars' },
  { id: 'company-operating-model', label: 'AI-Native Model' },
  { id: 'company-engine', label: 'How Projects Work' },
  { id: 'company-support', label: 'How We Support AI' },
  { id: 'company-engagement', label: 'Start a Project' },
  { id: 'company-approach', label: 'Future Approach' },
  { id: 'company-outlook', label: 'Global Outlook' },
  { id: 'company-culture', label: 'Culture' },
  { id: 'company-governance', label: 'Governance' },
];

export interface IdentityPoint {
  title: string;
  description: string;
}

export const WHAT_NOVENTRA_IS_NOT: string[] = [
  'A traditional software development agency',
  'A freelancer marketplace',
  'An Upwork or Fiverr competitor',
  'A developer outsourcing or body-shopping company',
];

export const PHILOSOPHY_PILLARS: IdentityPoint[] = [
  {
    title: 'Human judgement',
    description:
      'Automated systems recognise statistical patterns quickly, yet careful people are still needed to judge meaning, context, nuance, fairness, and edge cases.',
  },
  {
    title: 'Careful data preparation',
    description:
      'Clear structure, thoughtful curation, and written annotation guidelines help turn raw material into dependable examples an AI system can learn from.',
  },
  {
    title: 'Quality control',
    description:
      'Structured review steps catch subtle mistakes early, compare independent interpretations, and surface inconsistencies before datasets reach production.',
  },
  {
    title: 'Responsible processes',
    description:
      'Verifying source permissions, respecting usage rights, and protecting sensitive details are core habits—not optional afterthoughts.',
  },
  {
    title: 'Continuous improvement',
    description:
      'Every evaluation cycle exposes real failure modes that feed back into clearer guidelines, stronger datasets, and more reliable workflows over time.',
  },
];

export interface NumberedPrinciple {
  number: string;
  title: string;
  description: string;
}

export const COMPANY_PRINCIPLES: NumberedPrinciple[] = [
  {
    number: '01',
    title: 'Quality before quantity',
    description:
      'Smaller, well-verified datasets outperform massive collections full of noise, duplicates, and inconsistent labels. We prioritise accuracy and clarity over raw volume.',
  },
  {
    number: '02',
    title: 'Human intelligence matters',
    description:
      'Behind every trustworthy AI system is human knowledge, cultural understanding, and honest feedback. Technology should support human judgement rather than replace accountability.',
  },
  {
    number: '03',
    title: 'Responsible data practices',
    description:
      'Data used to train or evaluate AI should come from lawful, authorised sources with transparent permissions, thoughtful privacy care, and documented provenance.',
  },
  {
    number: '04',
    title: 'Transparency and trust',
    description:
      'We distinguish clearly between what is ready today, what is under development, and what remains a long-term goal—avoiding inflated claims or hidden shortcuts.',
  },
  {
    number: '05',
    title: 'Continuous learning',
    description:
      'AI capabilities evolve quickly. We stay curious, test assumptions honestly, refine our written standards from real feedback, and improve one workflow at a time.',
  },
  {
    number: '06',
    title: 'Global collaboration',
    description:
      'Reliable AI serves people across languages, regions, and domains. We aim to collaborate respectfully with contributors and partners from diverse backgrounds worldwide.',
  },
  {
    number: '07',
    title: 'Long-term thinking',
    description:
      'Building durable data operations and trustworthy systems takes patience, discipline, and sound foundations rather than rushed short-term promises.',
  },
];

export interface BusinessDirectionArea {
  number: string;
  title: string;
  summary: string;
  missionConnection: string;
  focusItems: string[];
  capabilitySlug: string;
  relatedSolutionSlug?: string;
}

export const BUSINESS_DIRECTION_AREAS: BusinessDirectionArea[] = [
  {
    number: '01',
    title: 'AI Data Sourcing & Licensing',
    summary:
      'Sourcing relevant text, image, audio, and video material through creator and supplier relationships with documented ownership, provenance, consent, and verified usage rights.',
    missionConnection:
      'Ensures AI projects begin with lawful, permission-verified input material rather than undocumented or unauthorised sources.',
    focusItems: ['Creator & supplier sourcing', 'Ownership & provenance', 'Consent & permissions', 'Licensing & usage rights'],
    capabilitySlug: 'ai-data-intelligence',
    relatedSolutionSlug: 'dataset-preparation-operations',
  },
  {
    number: '02',
    title: 'Human Intelligence & Expert Networks',
    summary:
      'Coordinating native language contributors, subject-matter experts, human reviewers, and structured human feedback without claiming large pre-built scale before confirmation.',
    missionConnection:
      'Brings nuanced human knowledge, cultural context, and careful judgment directly into AI data and review workflows.',
    focusItems: ['Native language contributors', 'Subject-matter experts', 'Human reviewers', 'Contributor coordination'],
    capabilitySlug: 'human-intelligence',
    relatedSolutionSlug: 'language-multilingual-intelligence',
  },
  {
    number: '03',
    title: 'Data Annotation & Engineering',
    summary:
      'Turning raw media and text into structured datasets through image/video annotation, bounding boxes, segmentation, object tracking, audio transcription, multilingual prep, and validation.',
    missionConnection:
      'Transforms authorised raw material into clear, consistent, machine-readable examples aligned with written guidelines.',
    focusItems: ['Image & video annotation', 'Audio transcription', 'Multilingual data', 'Dataset validation'],
    capabilitySlug: 'ai-agent-multimodal-intelligence',
    relatedSolutionSlug: 'image-data-annotation',
  },
  {
    number: '04',
    title: 'AI Evaluation & Model Intelligence',
    summary:
      'Running human-in-the-loop evaluation, AI output review, response assessment, quality scoring, error analysis, and structured feedback with human oversight.',
    missionConnection:
      'Helps teams see how well an AI system behaves honestly—without unsupported accuracy or improvement guarantees.',
    focusItems: ['Human-in-the-loop review', 'Quality scoring', 'Error analysis', 'Structured feedback'],
    capabilitySlug: 'ai-evaluation-quality',
    relatedSolutionSlug: 'ai-evaluation-human-feedback',
  },
  {
    number: '05',
    title: 'Managed AI Data Operations',
    summary:
      'Managing project coordination, contributor workflows, data operations, quality control, delivery reporting, and repeat relationships—handling the complete requirement rather than one isolated task.',
    missionConnection:
      'Connects sourcing, people, annotation, and evaluation into one accountable operating rhythm built for durable quality.',
    focusItems: ['Project coordination', 'Quality control', 'Delivery reporting', 'Repeat relationships'],
    capabilitySlug: 'data-engineering-operations',
    relatedSolutionSlug: 'dataset-preparation-operations',
  },
];

export interface OperatingArea {
  number: string;
  title: string;
  status: 'Current focus' | 'In development' | 'Long-term ambition';
  description: string;
}

export const AI_NATIVE_OPERATING_AREAS: OperatingArea[] = [
  {
    number: '01',
    title: 'AI-Assisted Research & Intelligence',
    status: 'Current focus',
    description:
      'Using structured research tools to clarify requirements, understand domain standards, and prepare project discovery briefs faster—verified by people.',
  },
  {
    number: '02',
    title: 'AI-Powered Data Operations',
    status: 'In development',
    description:
      'Pairing repeatable formatting, deduplication, and validation scripts with written guidelines to reduce manual preparation errors.',
  },
  {
    number: '03',
    title: 'Human Intelligence & AI Collaboration',
    status: 'Current focus',
    description:
      'Keeping people central to meaning, tone, cultural context, and tricky edge cases while software organises repetitive structure.',
  },
  {
    number: '04',
    title: 'AI-Powered Business Workflows',
    status: 'In development',
    description:
      'Exploring controlled automation and workflow helpers to cut repetitive administrative tasks across documentation, scoping, and coordination.',
  },
  {
    number: '05',
    title: 'AI-Assisted Quality & Evaluation',
    status: 'In development',
    description:
      'Combining rule-based checks and structured review templates with human oversight to catch inconsistencies before delivery.',
  },
  {
    number: '06',
    title: 'AI-Native Management',
    status: 'Long-term ambition',
    description:
      'Organising company knowledge, guidelines, project records, and operational lessons inside structured systems such as the planned NIOP platform.',
  },
];

export const AI_NATIVE_NOT_LIST: string[] = [
  'Removing humans from data quality or evaluation decisions',
  'Automating everything blindly without review or accountability',
  'Claiming internal operations are already fully automated today',
  'Implying proprietary AI infrastructure exists where it is still planned',
];

export interface CustomerProjectStage {
  number: string;
  title: string;
  summary: string;
}

export const CUSTOMER_PROJECT_STAGES: CustomerProjectStage[] = [
  {
    number: '01',
    title: 'Share requirements',
    summary: 'Align on the modality, language, quality criteria, and intended AI use case.',
  },
  {
    number: '02',
    title: 'Confirm sourcing & people',
    summary: 'Scope suitable authorised sources, native contributors, or reviewers for the brief.',
  },
  {
    number: '03',
    title: 'Verify rights & permissions',
    summary: 'Confirm ownership, provenance, consent, and written usage permissions before work starts.',
  },
  {
    number: '04',
    title: 'Prepare & annotate data',
    summary: 'Run structured preparation, human annotation, and guideline-driven processing.',
  },
  {
    number: '05',
    title: 'Review & evaluate quality',
    summary: 'Check accuracy, consistency, ambiguity, and edge cases with human oversight.',
  },
  {
    number: '06',
    title: 'Deliver & iterate',
    summary: 'Provide documented handover and apply feedback to strengthen future data cycles.',
  },
];

export interface CustomerSupportArea {
  number: string;
  title: string;
  description: string;
}

export const CUSTOMER_SUPPORT_AREAS: CustomerSupportArea[] = [
  {
    number: '01',
    title: 'Scoping & Requirement Clarity',
    description: 'Translating product or research goals into clear dataset, annotation, or evaluation briefs.',
  },
  {
    number: '02',
    title: 'Lawful Data Sourcing & Rights',
    description: 'Focusing on documented provenance, consent, ownership, and written AI usage permissions.',
  },
  {
    number: '03',
    title: 'Human Expertise & Language Fit',
    description: 'Bringing contextual judgment, language nuance, and domain awareness into AI data work.',
  },
  {
    number: '04',
    title: 'Annotation & Engineering Care',
    description: 'Structuring text, image, audio, and video records consistently around written guidelines.',
  },
  {
    number: '05',
    title: 'Quality Review & Evaluation',
    description: 'Reviewing outputs for consistency, ambiguity, safety considerations, and real-world edge cases.',
  },
  {
    number: '06',
    title: 'Clear Handover & Feedback',
    description: 'Providing transparent documentation, issue notes, and structured follow-through after delivery.',
  },
];

export interface EngagementStep {
  step: string;
  title: string;
  summary: string;
}

export const ENGAGEMENT_STEPS: EngagementStep[] = [
  {
    step: 'Step 01',
    title: 'Share Your Brief',
    summary: 'Tell us the AI use case, data modality, language needs, and goals you want to explore.',
  },
  {
    step: 'Step 02',
    title: 'Scope & Feasibility',
    summary: 'Review practical options, quality expectations, and honest readiness considerations together.',
  },
  {
    step: 'Step 03',
    title: 'Rights & Guidelines',
    summary: 'Confirm permitted usage scope, written rules, and evaluation criteria before work begins.',
  },
  {
    step: 'Step 04',
    title: 'Structured Execution',
    summary: 'Coordinate sourcing, human work, and quality review with clear checkpoints and updates.',
  },
  {
    step: 'Step 05',
    title: 'Handover & Next Steps',
    summary: 'Deliver documented files with review notes and discuss any ongoing data requirements.',
  },
];

export function resolveCapabilityStatus(slug: string): CapabilityStatus {
  return getCapabilityBySlug(slug)?.status ?? 'Planned';
}

export function resolveCapabilityName(slug: string): string {
  return getCapabilityBySlug(slug)?.name ?? slug;
}

export interface ProgressionStage {
  id: 'current' | 'developing' | 'ambitions';
  phaseLabel: string;
  title: string;
  honestyBanner: string;
  summary: string;
  points: string[];
}

export const PROGRESSION_STAGES: ProgressionStage[] = [
  {
    id: 'current',
    phaseLabel: 'Stage 01 · Present',
    title: 'Current Focus',
    honestyBanner: 'Active foundational work today',
    summary:
      'Establishing clear positioning, honest documentation, structured workflows, and open conversations about real AI data and evaluation needs.',
    points: [
      'Defining Noventra’s integrated AI data and human intelligence business model',
      'Documenting clear, plain-language frameworks for data sourcing, annotation, evaluation, and operations',
      'Engaging in early scoping discussions around dataset requirements and quality criteria',
      'Welcoming future contributors and specialists to register interest through the Talent Community',
    ],
  },
  {
    id: 'developing',
    phaseLabel: 'Stage 02 · Building',
    title: 'Capabilities Under Development',
    honestyBanner: 'In active planning & structured development',
    summary:
      'Gradually maturing repeatable operational methods across our core capability areas so quality holds steady as requirements grow.',
    points: [
      'Refining written labelling guidelines, rubric templates, and quality-review checklists',
      'Developing structured workflows for image annotation, audio transcription, multilingual review, and AI evaluation',
      'Strengthening rights-verification and provenance documentation habits for responsible sourcing',
      'Aligning public capability descriptions transparently with confirmed operational readiness',
    ],
  },
  {
    id: 'ambitions',
    phaseLabel: 'Stage 03 · Long Term',
    title: 'Long-Term Strategic Ambitions',
    honestyBanner: 'Planned vision — not yet built or live',
    summary:
      'Progressive ambitions to connect skilled global talent, mature multimodal capabilities, and integrated internal operating systems.',
    points: [
      'Building out NIOP (Noventra Internal Operating Platform) incrementally as a planned internal system',
      'Expanding into complex video segmentation, object tracking, and multimodal agent evaluation workflows',
      'Collaborating with international specialists and subject experts across diverse languages and regions',
      'Establishing durable, responsible, and scalable managed AI data operations over time',
    ],
  },
];

export const CULTURE_PRINCIPLES: IdentityPoint[] = [
  {
    title: 'Ownership and accountability',
    description:
      'Taking responsibility for commitments, speaking up promptly when obstacles appear, and following work carefully through to completion.',
  },
  {
    title: 'Learning and experimentation',
    description:
      'Treating new tools, formats, and feedback as opportunities to learn—testing ideas thoughtfully and improving methods from evidence.',
  },
  {
    title: 'Collaboration',
    description:
      'Sharing context openly across disciplines so researchers, reviewers, linguists, and operations teams solve problems together.',
  },
  {
    title: 'Respect for people',
    description:
      'Valuing the judgement, time, and diverse perspectives of every contributor, partner, and reader we interact with.',
  },
  {
    title: 'Quality and discipline',
    description:
      'Paying attention to small details, following agreed standards consistently, and resisting shortcuts that compromise accuracy.',
  },
  {
    title: 'Ethical and responsible work',
    description:
      'Respecting data rights, privacy, honesty in communication, and the real-world impact of the AI systems we help support.',
  },
];

export const LEADERSHIP_PILLARS: NumberedPrinciple[] = [
  {
    number: '01',
    title: 'Strategic direction',
    description:
      'Keeping focus on durable AI data and human intelligence capabilities rather than chasing disconnected short-term trends.',
  },
  {
    number: '02',
    title: 'Accountability',
    description:
      'Owning outcomes honestly—acknowledging what is built, what is still in progress, and where standards need to improve.',
  },
  {
    number: '03',
    title: 'Responsible decision-making',
    description:
      'Weighing data rights, human impact, quality expectations, and ethical boundaries before taking on any workflow or commitment.',
  },
  {
    number: '04',
    title: 'Building capable teams',
    description:
      'Prioritising clear communication, thoughtful onboarding, and continuous learning so future teams can work with clarity and care.',
  },
  {
    number: '05',
    title: 'Long-term organisational development',
    description:
      'Growing processes, systems, and governance progressively—avoiding premature complexity while preparing strong foundations for the future.',
  },
];
