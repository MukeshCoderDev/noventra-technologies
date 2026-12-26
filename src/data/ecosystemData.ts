import {
  CAPABILITY_MODULES,
  getCapabilityBySlug,
  type CapabilityModule,
} from './capabilitiesData';

/**
 * Central structured content for the public Global AI Ecosystem application (#/ecosystem).
 *
 * Content reuse rule: Module names, numbers, icons, statuses, services, simple explanations,
 * important licensing notes, and related links are read directly from CAPABILITY_MODULES in
 * ./capabilitiesData.ts so nothing is duplicated between applications.
 */

export type EcosystemLayerId =
  | 'data-sources'
  | 'data-intelligence'
  | 'human-intelligence'
  | 'ai-evaluation-quality'
  | 'data-engineering-ops'
  | 'delivery-improvement';

export type CrossCuttingId = 'language-intelligence' | 'ai-agent-multimodal-intelligence';

export type DiagramNodeId = EcosystemLayerId | CrossCuttingId;

export interface EcosystemModuleMeta {
  slug: string;
  purpose: string;
  ecosystemContribution: string;
  diagramLayerIds: DiagramNodeId[];
  isCrossCutting?: boolean;
}

export const ECOSYSTEM_MODULE_META: Record<string, EcosystemModuleMeta> = {
  'ai-data-intelligence': {
    slug: 'ai-data-intelligence',
    purpose:
      'Ensure AI projects start with relevant, well-organised, and properly authorised examples rather than noisy or undocumented files.',
    ecosystemContribution:
      'Forms the foundation layer of the ecosystem—preparing clean, permission-checked inputs before people annotate, evaluate, or deliver them.',
    diagramLayerIds: ['data-sources', 'data-intelligence'],
  },
  'human-intelligence': {
    slug: 'human-intelligence',
    purpose:
      'Bring careful human judgment, common sense, and domain context into workflows where automation alone can miss subtle errors.',
    ecosystemContribution:
      'Turns prepared data into reliable learning signals, annotations, and structured feedback that feed directly into evaluation and quality review.',
    diagramLayerIds: ['human-intelligence'],
  },
  'ai-evaluation-quality': {
    slug: 'ai-evaluation-quality',
    purpose:
      'Measure how accurately, safely, and usefully an AI system behaves before teams rely on it in the real world.',
    ecosystemContribution:
      'Acts as the quality checkpoint—surfacing recurring mistakes and passing clear improvement insights back to data preparation and engineering.',
    diagramLayerIds: ['ai-evaluation-quality', 'delivery-improvement'],
  },
  'language-intelligence': {
    slug: 'language-intelligence',
    purpose:
      'Help AI understand and communicate naturally across languages, dialects, accents, and everyday regional expressions.',
    ecosystemContribution:
      'Works across the ecosystem—connecting authorised speech and text sourcing, fluent human annotation, multilingual evaluation, and cultural review.',
    diagramLayerIds: ['language-intelligence'],
    isCrossCutting: true,
  },
  'data-engineering-operations': {
    slug: 'data-engineering-operations',
    purpose:
      'Keep files, formats, review queues, version records, and hand-offs dependable as projects move from start to finish.',
    ecosystemContribution:
      'Connects every stage behind the scenes—structuring batches, tracking quality checks, and packaging clean versioned deliverables.',
    diagramLayerIds: ['data-engineering-ops', 'delivery-improvement'],
  },
  'ai-agent-multimodal-intelligence': {
    slug: 'ai-agent-multimodal-intelligence',
    purpose:
      'Support AI systems that interpret images, video, audio, and timed actions alongside text.',
    ecosystemContribution:
      'Spans sourcing, preparation, annotation, and quality review whenever projects involve visual frames, scenes, sound, or multi-step tasks.',
    diagramLayerIds: ['ai-agent-multimodal-intelligence'],
    isCrossCutting: true,
  },
};

export interface ConnectedEcosystemModule {
  module: CapabilityModule;
  meta: EcosystemModuleMeta;
}

export function getEcosystemModules(): ConnectedEcosystemModule[] {
  return CAPABILITY_MODULES.map((module) => ({
    module,
    meta: ECOSYSTEM_MODULE_META[module.slug],
  })).filter((entry): entry is ConnectedEcosystemModule => Boolean(entry.meta));
}

export interface EcosystemLayerNode {
  id: EcosystemLayerId;
  order: string;
  label: string;
  shortDesc: string;
  whatHappens: string;
  whyItMatters: string;
  inputs: string[];
  outputs: string[];
  connectedSlugs: string[];
}

export const ECOSYSTEM_LAYERS: EcosystemLayerNode[] = [
  {
    id: 'data-sources',
    order: '01',
    label: 'Data Sources',
    shortDesc: 'Identify suitable, authorised source material.',
    whatHappens:
      'Teams identify the text, image, audio, or video material needed for a project and verify ownership, consent, and written usage permissions before anything enters a workflow.',
    whyItMatters:
      'An AI system built on unverified or unauthorised source data creates legal, ethical, and reliability problems from the very beginning.',
    inputs: [
      'Project goals and target use cases',
      'Candidate text, image, audio, or video sources',
      'Ownership, consent, and usage-rights information',
    ],
    outputs: [
      'Rights-checked source inventory',
      'Written permission and usage-scope notes',
      'Approved raw material ready for preparation',
    ],
    connectedSlugs: ['ai-data-intelligence'],
  },
  {
    id: 'data-intelligence',
    order: '02',
    label: 'Data Intelligence',
    shortDesc: 'Clean, curate, and structure raw inputs.',
    whatHappens:
      'Raw files are sorted, cleaned of duplicates or broken records, checked against basic rules, and organised with clear naming and labelling guidelines.',
    whyItMatters:
      'Messy or unbalanced datasets waste reviewer time and confuse AI models, even when skilled people review the outputs later.',
    inputs: [
      'Authorised raw files and source records',
      'Project definitions and target categories',
      'Data formatting and privacy guidelines',
    ],
    outputs: [
      'Clean, curated working batches',
      'Draft labelling instructions and category definitions',
      'Initial dataset documentation',
    ],
    connectedSlugs: ['ai-data-intelligence', 'data-engineering-operations'],
  },
  {
    id: 'human-intelligence',
    order: '03',
    label: 'Human Intelligence',
    shortDesc: 'Apply human judgment, labels, and context.',
    whatHappens:
      'Trained contributors read, watch, listen, annotate, or compare examples using clear written instructions—recording nuanced observations and flagging confusing edge cases.',
    whyItMatters:
      'Automated tools can process volume quickly, but people bring common sense, tone awareness, and careful reasoning that software cannot replace.',
    inputs: [
      'Curated data batches',
      'Clear written task guidelines and sample references',
      'Language or subject-matter requirements',
    ],
    outputs: [
      'Annotated examples and structured human labels',
      'Side-by-side comparisons and reviewer feedback notes',
      'Documented edge cases for guideline updates',
    ],
    connectedSlugs: ['human-intelligence', 'language-intelligence'],
  },
  {
    id: 'ai-evaluation-quality',
    order: '04',
    label: 'AI Evaluation & Quality',
    shortDesc: 'Test AI outputs and inspect quality carefully.',
    whatHappens:
      'Completed annotations and AI system outputs are reviewed against shared checklists and rubrics to check accuracy, clarity, safety, and consistency.',
    whyItMatters:
      'Catching mistakes and weak patterns early helps teams understand what works reliably and what needs further attention before release.',
    inputs: [
      'Annotated batches or generated AI outputs',
      'Scoring rubrics and expected quality standards',
      'Realistic test questions and hard edge cases',
    ],
    outputs: [
      'Quality-checked records and review sign-offs',
      'Categorised error notes showing repeated failure patterns',
      'Plain-language evaluation summary notes',
    ],
    connectedSlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    id: 'data-engineering-ops',
    order: '05',
    label: 'Data Engineering & Operations',
    shortDesc: 'Coordinate workflows, checks, and packaging.',
    whatHappens:
      'Files move through organised steps with consistent formats, version labels, batch tracking, and systematic format checks so nothing is lost or mismatched.',
    whyItMatters:
      'Reliable operations prevent bottlenecks, keep guidelines aligned across contributors, and ensure exported datasets load cleanly into downstream tools.',
    inputs: [
      'Reviewed annotations and evaluation outputs',
      'Required output schemas (such as JSON or CSV)',
      'Project schedules and milestone priorities',
    ],
    outputs: [
      'Validated, cleanly formatted dataset packages',
      'Version history and schema documentation',
      'Clear batch progress and hand-off notes',
    ],
    connectedSlugs: ['data-engineering-operations'],
  },
  {
    id: 'delivery-improvement',
    order: '06',
    label: 'Delivery & Continuous Improvement',
    shortDesc: 'Hand off clearly and learn for the next cycle.',
    whatHappens:
      'Approved packages and plain-language summaries are handed over to the requesting team. Lessons learned from real mistakes feed back into updated rules and future datasets.',
    whyItMatters:
      'AI quality is rarely finished in one pass. Continuous feedback helps every future iteration become clearer, more accurate, and better aligned with real users.',
    inputs: [
      'Final validated dataset packages and quality summaries',
      'Open questions and known dataset limitations',
      'Feedback from downstream AI testing',
    ],
    outputs: [
      'Documented release bundle ready for client use',
      'Refined annotation and evaluation guidelines',
      'Recommendations for the next dataset or testing cycle',
    ],
    connectedSlugs: ['data-engineering-operations', 'ai-evaluation-quality', 'ai-data-intelligence'],
  },
];

export interface CrossCuttingNode {
  id: CrossCuttingId;
  order: string;
  label: string;
  shortDesc: string;
  spansLayerIds: EcosystemLayerId[];
  spansSummary: string;
  whatHappens: string;
  whyItMatters: string;
  inputs: string[];
  outputs: string[];
  connectedSlugs: string[];
}

export const CROSS_CUTTING_NODES: CrossCuttingNode[] = [
  {
    id: 'language-intelligence',
    order: 'C1',
    label: 'Language Intelligence',
    shortDesc: 'Spans sourcing, annotation, review & evaluation across languages.',
    spansLayerIds: ['data-sources', 'data-intelligence', 'human-intelligence', 'ai-evaluation-quality', 'delivery-improvement'],
    spansSummary: 'Connects across Data Sources, Preparation, Human Intelligence, Evaluation, and Delivery.',
    whatHappens:
      'Whenever text or spoken audio involves one or more languages, dialects, or regional expressions, Language Intelligence embeds transcription, translation, multilingual annotation, and cultural phrasing checks directly across the workflow.',
    whyItMatters:
      'Literal word-for-word processing misses tone, idioms, polite phrasing, and mixed-language speech. Connecting language expertise across stages keeps AI respectful and accurate for real communities.',
    inputs: [
      'Authorised multilingual text or audio recordings',
      'Target languages, dialects, and tone requirements',
      'Project glossaries and naming standards',
    ],
    outputs: [
      'Time-aligned transcripts and reviewed translations',
      'Multilingual labels and tone-review notes',
      'Dialect and cultural edge-case feedback',
    ],
    connectedSlugs: ['language-intelligence', 'human-intelligence', 'ai-evaluation-quality'],
  },
  {
    id: 'ai-agent-multimodal-intelligence',
    order: 'C2',
    label: 'AI Agent & Multimodal Intelligence',
    shortDesc: 'Spans media sourcing, framing, tracking & structured export.',
    spansLayerIds: ['data-sources', 'data-intelligence', 'human-intelligence', 'ai-evaluation-quality', 'data-engineering-ops'],
    spansSummary: 'Connects across Data Sources, Data Intelligence, Human Intelligence, Evaluation, and Engineering.',
    whatHappens:
      'When an AI project involves images, video, audio, or step-by-step tasks rather than plain text alone, Multimodal Intelligence guides scene splitting, bounding boxes, object tracking, timestamp annotation, and media quality checks across those stages.',
    whyItMatters:
      'Visual and audio models depend on precise spatial and timeline information. Embedding multimodal methods across the ecosystem keeps labels consistent from raw clip through final structured export.',
    inputs: [
      'Rights-cleared images, video clips, or audio files',
      'Frame rates, label categories, and timing rules',
      'Task instructions linking media and actions',
    ],
    outputs: [
      'Bounding-box coordinates and scene boundaries',
      'Persistent object-tracking IDs across frames',
      'Structured timeline records ready for review and export',
    ],
    connectedSlugs: ['ai-agent-multimodal-intelligence', 'ai-data-intelligence', 'data-engineering-operations'],
  },
];

export interface EcosystemJourneyStep {
  stepNumber: number;
  code: string;
  label: string;
  title: string;
  summary: string;
  whatHappens: string;
  outputProduced: string;
  connectedSlugs: string[];
}

/**
 * Hypothetical educational example showing how capabilities work together.
 * Clearly NOT a completed Noventra client project.
 */
export const HYPOTHETICAL_VIDEO_JOURNEY: EcosystemJourneyStep[] = [
  {
    stepNumber: 1,
    code: 'STEP 1 — AUTHORISED DATA',
    label: 'Authorised Data',
    title: 'Confirm permission before opening any video',
    summary: 'Start with a short sample video clip whose owner has given clear written permission for AI dataset preparation.',
    whatHappens:
      'Before anyone labels a single frame, the source, duration, ownership record, and allowed usage terms are verified and logged so the entire project rests on lawful, documented material.',
    outputProduced: 'Verified source log and confirmed usage-rights record',
    connectedSlugs: ['ai-data-intelligence'],
  },
  {
    stepNumber: 2,
    code: 'STEP 2 — DATA PREPARATION',
    label: 'Data Preparation',
    title: 'Organise the clip and agree on simple rules',
    summary: 'Check video quality, pick clear naming conventions, and write plain-language instructions listing which objects matter.',
    whatHappens:
      'Raw files are converted to a consistent working format, checked for missing frames or unreadable segments, and paired with a clear list of target objects (for example: bicycle, pedestrian, road sign) and example images.',
    outputProduced: 'Clean working video batch plus written labelling guide',
    connectedSlugs: ['ai-data-intelligence', 'data-engineering-operations'],
  },
  {
    stepNumber: 3,
    code: 'STEP 3 — HUMAN ANNOTATION',
    label: 'Human Annotation',
    title: 'Skilled people inspect frames and label objects',
    summary: 'Trained contributors carefully review scenes, mark target objects, and note unclear or partly hidden items.',
    whatHappens:
      'Instead of relying blindly on guesswork, human annotators look at what is genuinely happening in the frame, apply the agreed category tags, draw neat boxes around visible objects, and flag tricky situations for review.',
    outputProduced: 'Initial frame labels, object tags, and edge-case notes',
    connectedSlugs: ['human-intelligence', 'ai-agent-multimodal-intelligence'],
  },
  {
    stepNumber: 4,
    code: 'STEP 4 — VIDEO SEGMENTATION',
    label: 'Video Segmentation',
    title: 'Divide the longer clip into meaningful parts',
    summary: 'Break the timeline into smaller, easy-to-follow scenes so the AI can understand what happens in each moment.',
    whatHappens:
      'A continuous recording is split by clear visual or action boundaries—for instance, separating "quiet road before crossing" from "bicycle entering intersection"—along with exact start and end timestamps.',
    outputProduced: 'Timeline scene markers with start and end timestamps',
    connectedSlugs: ['ai-agent-multimodal-intelligence', 'language-intelligence'],
  },
  {
    stepNumber: 5,
    code: 'STEP 5 — OBJECT TRACKING',
    label: 'Object Tracking',
    title: 'Follow the same object from frame to frame',
    summary: 'Assign one lasting ID number to each moving object so it is recognised as the same item throughout the scene.',
    whatHappens:
      'If a bicycle rolls across twenty frames, keeping a consistent ID (such as "Bicycle #1") teaches the AI system that all twenty boxes represent one moving object—even if it briefly passes behind a signpost.',
    outputProduced: 'Persistent object-tracking IDs linked across frames',
    connectedSlugs: ['ai-agent-multimodal-intelligence', 'human-intelligence'],
  },
  {
    stepNumber: 6,
    code: 'STEP 6 — QUALITY REVIEW',
    label: 'Quality Review',
    title: 'Inspect accuracy, box fit, and consistency',
    summary: 'A second reviewer replays the annotated video to catch missed objects, loose boxes, or switched tracking IDs.',
    whatHappens:
      'Using a clear checklist, the reviewer checks whether labels match the written rules, timestamps align with real scene changes, and sensitive details are handled appropriately. Corrections are documented cleanly.',
    outputProduced: 'Quality-check notes and approved annotation set',
    connectedSlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    stepNumber: 7,
    code: 'STEP 7 — STRUCTURED DELIVERY',
    label: 'Structured Delivery',
    title: 'Package files cleanly with simple documentation',
    summary: 'Export scenes, object boxes, and tracking IDs into one organised file format that software can load reliably.',
    whatHappens:
      'Engineering and operations checks confirm no fields are missing, assign a clear version label, and include a concise README document explaining every category, coordinate format, and known limitation.',
    outputProduced: 'Versioned structured dataset (e.g. JSON) plus README guide',
    connectedSlugs: ['data-engineering-operations'],
  },
  {
    stepNumber: 8,
    code: 'STEP 8 — FEEDBACK AND IMPROVEMENT',
    label: 'Feedback and Improvement',
    title: 'Learn from real results to strengthen the next batch',
    summary: 'Review where confusion happened and update the rules so future video datasets are even clearer and more consistent.',
    whatHappens:
      'Questions discovered during annotation and testing—such as how to label a partly blocked bicycle at dusk—are added to the instruction guide so the next cycle avoids repeating the same mistakes.',
    outputProduced: 'Updated guideline notes and next-cycle improvement log',
    connectedSlugs: ['ai-evaluation-quality', 'data-engineering-operations'],
  },
];

export interface AudienceGroup {
  title: string;
  description: string;
}

export const WHO_WE_WORK_WITH: AudienceGroup[] = [
  {
    title: 'AI Companies',
    description: 'Organisations designing core models or AI-first software that need structured data and thoughtful human evaluation.',
  },
  {
    title: 'Machine Learning Teams',
    description: 'Applied engineering groups turning real-world examples into cleaner training, validation, and testing datasets.',
  },
  {
    title: 'Technology Companies',
    description: 'Product teams adding search, language, vision, or assistant features who want clear quality checks before launch.',
  },
  {
    title: 'Research Organisations',
    description: 'Academic and independent researchers exploring careful dataset design, language coverage, and transparent evaluation.',
  },
  {
    title: 'Enterprises Developing AI Products',
    description: 'Established organisations planning internal or customer-facing AI workflows with documented permissions and human oversight.',
  },
  {
    title: 'Organisations Preparing Large Datasets',
    description: 'Teams that hold authorised text, image, audio, or video collections and need organised curation and labelling workflows.',
  },
  {
    title: 'Teams Evaluating AI Systems',
    description: 'Quality and safety reviewers looking for structured rubrics, error analysis, and clear human feedback reports.',
  },
];

export interface EcosystemPrinciple {
  number: string;
  title: string;
  description: string;
}

export const ECOSYSTEM_PRINCIPLES: EcosystemPrinciple[] = [
  {
    number: '01',
    title: 'Connected Capabilities',
    description:
      'Data preparation, human annotation, language nuance, evaluation, and operations are designed to inform one another rather than sit in separate silos.',
  },
  {
    number: '02',
    title: 'Human Intelligence',
    description:
      'Skilled people stay central to understanding meaning, fairness, cultural context, and tricky edge cases that automated checks often miss.',
  },
  {
    number: '03',
    title: 'Quality Throughout the Workflow',
    description:
      'Quality is not treated as a quick check at the very end—clear instructions, edge-case reviews, and structured verification happen at every stage.',
  },
  {
    number: '04',
    title: 'Responsible Data Practices',
    description:
      'Data sourcing and licensing emphasise proper ownership, written permissions, usage rights, and privacy awareness before work begins.',
  },
  {
    number: '05',
    title: 'Continuous Improvement',
    description:
      'Every mistake found during review becomes a concrete lesson that clarifies guidelines and strengthens future iterations.',
  },
];

export interface RelatedDestination {
  id: string;
  title: string;
  description: string;
  href?: string;
  status: 'Active' | 'Planned';
  actionLabel: string;
  note?: string;
}

export const RELATED_DESTINATIONS: RelatedDestination[] = [
  {
    id: 'capabilities',
    title: 'AI Capabilities',
    description: 'Explore detailed service breakdowns, workflows, deliverables, and development statuses across all six capability modules.',
    href: '#/capabilities',
    status: 'Active',
    actionLabel: 'Open AI Capabilities',
  },
  {
    id: 'solutions',
    title: 'Solutions & Use Cases',
    description: 'Explore six AI data solution categories, industry use cases, and the interactive customer challenge explorer.',
    href: '#/solutions',
    status: 'Active',
    actionLabel: 'Open Solutions & Use Cases',
  },
  {
    id: 'how-we-work',
    title: 'How We Work',
    description: 'Walk through the interactive eight-step process from requirements and rights review to delivery and feedback.',
    href: '#/how-we-work',
    status: 'Active',
    actionLabel: 'Open How We Work',
  },
  {
    id: 'niop',
    title: 'NIOP Platform',
    description: 'Explore our planned internal operating platform vision, 12 modules, and high-level direction.',
    href: '#/niop',
    status: 'Active',
    actionLabel: 'Explore the NIOP Platform',
  },
  {
    id: 'careers',
    title: 'Careers',
    description: 'Learn about Noventra values, hiring principles, capability areas, and our talent community.',
    href: '#/careers',
    status: 'Active',
    actionLabel: 'Visit Careers',
  },
  {
    id: 'contact',
    title: 'Contact',
    description: 'Start a conversation with our team to discuss data, language, multimodal, or evaluation planning.',
    href: '#contact',
    status: 'Active',
    actionLabel: 'Talk to Our Team',
  },
];

export function resolveCapabilityName(slug: string): string {
  return getCapabilityBySlug(slug)?.name ?? slug;
}
