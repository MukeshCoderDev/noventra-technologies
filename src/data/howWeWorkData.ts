import { getCapabilityBySlug } from './capabilitiesData';
import { getSolutionBySlug } from './solutionsData';

/**
 * Central structured content for the public How We Work application (#/how-we-work).
 *
 * Single source of truth rule:
 * Capability names and solution names are resolved directly from ./capabilitiesData.ts
 * and ./solutionsData.ts rather than duplicated here. Every workflow example and
 * engagement structure is framed honestly without invented metrics, certifications,
 * workforce counts, or completed client claims.
 */

export interface HowWeWorkStep {
  stepNumber: number;
  code: string;
  label: string;
  headline: string;
  explanation: string;
  activities: string[];
  whyItMatters: string;
  customerOutput: string;
  honestyNote?: string;
  relatedCapabilitySlugs: string[];
  relatedSolutionSlugs: string[];
}

export const WORKFLOW_STEPS: HowWeWorkStep[] = [
  {
    stepNumber: 1,
    code: '01',
    label: 'Understand Your Requirements',
    headline: 'First, We Listen.',
    explanation:
      'We begin by understanding what the customer wants to build, what problem they are trying to solve and what type of data or human expertise they need.',
    activities: [
      'Understand the business objective.',
      'Identify the AI data challenge.',
      'Understand the data types involved.',
      'Discuss project expectations.',
      'Identify important requirements.',
    ],
    whyItMatters:
      'Starting with a clear conversation prevents wasted effort later. Even simple projects go wrong when teams jump into labelling before agreeing on the actual goal.',
    customerOutput: 'A clearer understanding of the project requirements.',
    relatedCapabilitySlugs: ['ai-data-intelligence', 'human-intelligence'],
    relatedSolutionSlugs: ['dataset-preparation-operations'],
  },
  {
    stepNumber: 2,
    code: '02',
    label: 'Project Discovery & Scoping',
    headline: 'Define the Work Before Starting.',
    explanation:
      'We explore the project in more detail and identify the work that may be required.',
    activities: [
      'Define project scope.',
      'Identify expected deliverables.',
      'Discuss data volume and formats.',
      'Identify complexity.',
      'Identify required expertise.',
      'Discuss timelines and dependencies.',
    ],
    whyItMatters:
      'Writing down what is included—and what still depends on other decisions—helps both sides avoid misunderstandings before any data work begins.',
    customerOutput: 'A proposed project scope and delivery approach.',
    honestyNote:
      'Important: We do not promise a quotation or fixed timeline before assessing the actual project requirements.',
    relatedCapabilitySlugs: ['data-engineering-operations', 'ai-data-intelligence'],
    relatedSolutionSlugs: ['dataset-preparation-operations'],
  },
  {
    stepNumber: 3,
    code: '03',
    label: 'Data Rights & Requirements Review',
    headline: 'Understand the Data Before Using It.',
    explanation:
      'Before working with data, we need to understand where it comes from, whether it can be used and what rules apply.',
    activities: [
      'Review data sources.',
      'Identify ownership and permissions.',
      'Discuss licensing requirements.',
      'Identify sensitive information where relevant.',
      'Establish handling requirements.',
      'Record applicable project restrictions.',
    ],
    whyItMatters:
      'Good AI work depends on responsible data foundations. Checking permissions upfront helps protect people, respect ownership, and reduce legal risk.',
    customerOutput: 'Documented data requirements and identified permission considerations.',
    honestyNote:
      'Important: Noventra never automatically assumes or holds rights to customer or third-party data. Permission and usage terms must be established before processing.',
    relatedCapabilitySlugs: ['ai-data-intelligence'],
    relatedSolutionSlugs: ['dataset-preparation-operations', 'audio-speech-data'],
  },
  {
    stepNumber: 4,
    code: '04',
    label: 'Workflow Design',
    headline: 'Plan How the Work Will Be Done.',
    explanation:
      'We design a process that fits the project instead of using the same process for every customer.',
    activities: [
      'Choose the appropriate workflow.',
      'Define annotation guidelines.',
      'Define quality requirements.',
      'Identify human review requirements.',
      'Define data formats.',
      'Establish communication and reporting processes.',
    ],
    whyItMatters:
      'Clear written instructions and agreed file formats mean contributors know what to look for and customers receive outputs they can actually use.',
    customerOutput: 'An agreed workflow and project execution plan.',
    relatedCapabilitySlugs: ['data-engineering-operations', 'ai-evaluation-quality'],
    relatedSolutionSlugs: ['image-data-annotation', 'ai-evaluation-human-feedback'],
  },
  {
    stepNumber: 5,
    code: '05',
    label: 'Human Intelligence & Data Work',
    headline: 'People Bring Understanding to the Data.',
    explanation:
      'Depending on the project, trained contributors and appropriate specialists may work on preparing, labelling, reviewing or evaluating data.',
    activities: [
      'Image annotation.',
      'Video annotation.',
      'Audio transcription.',
      'Language annotation.',
      'Dataset preparation.',
      'Bounding boxes.',
      'Segmentation.',
      'Object tracking.',
      'Human feedback.',
      'AI response evaluation.',
    ],
    whyItMatters:
      'Software can organise files quickly, but thoughtful human judgment helps interpret context, edge cases, language nuance, and real-world meaning.',
    customerOutput: 'Completed data work ready for structured quality review.',
    honestyNote:
      'Only activities relevant to the selected project are included—not every project requires all activities listed above.',
    relatedCapabilitySlugs: [
      'human-intelligence',
      'language-intelligence',
      'ai-agent-multimodal-intelligence',
    ],
    relatedSolutionSlugs: [
      'image-data-annotation',
      'video-data-intelligence',
      'audio-speech-data',
      'language-multilingual-intelligence',
    ],
  },
  {
    stepNumber: 6,
    code: '06',
    label: 'Quality Review',
    headline: 'Check the Work Before Delivery.',
    explanation:
      'Completing the task is not enough. The work must also be reviewed against the agreed project requirements.',
    activities: [
      'Review samples and completed work.',
      'Identify errors.',
      'Check annotation consistency.',
      'Apply agreed quality criteria.',
      'Correct identified issues.',
      'Document review findings.',
    ],
    whyItMatters:
      'A dedicated review pass catches honest mistakes, highlights unclear rules, and helps ensure outputs are consistent before handover.',
    customerOutput: 'Work reviewed against the agreed quality process.',
    honestyNote:
      'Honesty note: We do not promise 100% accuracy or invented accuracy percentages. Quality is evaluated against agreed project criteria.',
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'human-intelligence'],
    relatedSolutionSlugs: ['ai-evaluation-human-feedback'],
  },
  {
    stepNumber: 7,
    code: '07',
    label: 'Delivery & Handover',
    headline: 'Deliver Work in the Agreed Format.',
    explanation:
      'After the required checks, the project outputs are prepared for delivery according to the agreed scope.',
    activities: [
      'Organise completed datasets.',
      'Prepare agreed file formats.',
      'Provide relevant documentation.',
      'Share agreed reports.',
      'Complete project handover.',
    ],
    whyItMatters:
      'Clean organisation, readable documentation, and consistent file structures make it straightforward for the customer team to put the results to work.',
    customerOutput: 'The agreed project deliverables.',
    honestyNote:
      'Delivery methods and formats are agreed per project without assuming automated platform integrations.',
    relatedCapabilitySlugs: ['data-engineering-operations'],
    relatedSolutionSlugs: ['dataset-preparation-operations'],
  },
  {
    stepNumber: 8,
    code: '08',
    label: 'Feedback & Continuous Improvement',
    headline: 'Learn, Improve and Move Forward.',
    explanation:
      'After delivery, feedback can help identify what worked, what needs improvement and what should happen next.',
    activities: [
      'Review customer feedback.',
      'Discuss quality findings.',
      'Identify workflow improvements.',
      'Review additional requirements.',
      'Plan possible next stages.',
    ],
    whyItMatters:
      'Real-world feedback turns every finished stage into practical lessons that make future instructions and datasets clearer.',
    customerOutput: 'A clearer path for future improvements or additional work.',
    honestyNote:
      'Ongoing managed services are not automatically included in every engagement—they are only planned where mutually agreed.',
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'data-engineering-operations'],
    relatedSolutionSlugs: ['ai-evaluation-human-feedback', 'dataset-preparation-operations'],
  },
];

export interface ProjectWorkflowExample {
  id: string;
  code: string;
  title: string;
  summary: string;
  steps: string[];
  relatedSolutionSlug: string;
  relatedCapabilitySlugs: string[];
}

export const PROJECT_WORKFLOW_EXAMPLES: ProjectWorkflowExample[] = [
  {
    id: 'image-annotation-example',
    code: 'EXAMPLE A',
    title: 'Image Annotation Project',
    summary: 'How an illustrative image labelling project moves from requirements to structured output.',
    steps: [
      'Understand image recognition requirements.',
      'Review image sources and permissions.',
      'Define annotation labels and guidelines.',
      'Assign the appropriate annotation work.',
      'Review labels and bounding boxes.',
      'Prepare the structured dataset.',
    ],
    relatedSolutionSlug: 'image-data-annotation',
    relatedCapabilitySlugs: ['ai-data-intelligence', 'human-intelligence'],
  },
  {
    id: 'video-tracking-example',
    code: 'EXAMPLE B',
    title: 'Video Object Tracking Project',
    summary: 'How an illustrative moving-object video project could be organised and checked.',
    steps: [
      'Understand what objects need to be tracked.',
      'Review authorised video data.',
      'Define frame and tracking guidelines.',
      'Perform relevant video annotation.',
      'Review tracking consistency.',
      'Prepare the agreed output.',
    ],
    relatedSolutionSlug: 'video-data-intelligence',
    relatedCapabilitySlugs: ['ai-agent-multimodal-intelligence', 'human-intelligence'],
  },
  {
    id: 'audio-transcription-example',
    code: 'EXAMPLE C',
    title: 'Audio Transcription Project',
    summary: 'How an illustrative spoken-audio transcription project can be scoped and reviewed.',
    steps: [
      'Understand languages and transcription requirements.',
      'Review audio data and permissions.',
      'Define transcription rules.',
      'Perform transcription.',
      'Review accuracy and consistency.',
      'Deliver structured transcription records.',
    ],
    relatedSolutionSlug: 'audio-speech-data',
    relatedCapabilitySlugs: ['language-intelligence', 'human-intelligence'],
  },
  {
    id: 'ai-evaluation-example',
    code: 'EXAMPLE D',
    title: 'AI Response Evaluation Project',
    summary: 'How an illustrative human evaluation project reviews and reports on model answers.',
    steps: [
      'Understand the AI system and evaluation objective.',
      'Define evaluation criteria.',
      'Prepare scoring guidelines.',
      'Conduct human evaluation.',
      'Review consistency and findings.',
      'Prepare evaluation reports.',
    ],
    relatedSolutionSlug: 'ai-evaluation-human-feedback',
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    id: 'germany-nepali-voice-example',
    code: 'EXAMPLE E',
    title: 'Voice AI Speech Data (Germany / Nepali)',
    summary:
      'Illustrative end-to-end scenario: a company in Germany building a voice AI product needing authorised Nepali-language speech recordings, native speakers, transcripts, review, and reporting.',
    steps: [
      'Scope voice AI product goals, dialect needs, audio specs, and timeline.',
      'Confirm speaker consent, recording ownership, and permitted AI usage rights.',
      'Coordinate native Nepali speakers to contribute authorised recordings.',
      'Produce accurate transcripts covering pauses and mixed-language phrasing.',
      'Run human quality review for audio clarity and transcript accuracy.',
      'Package validated audio-transcript pairs with clear documentation.',
      'Share consistent delivery reporting and capture feedback for repeat batches.',
    ],
    relatedSolutionSlug: 'audio-speech-data',
    relatedCapabilitySlugs: ['language-intelligence', 'human-intelligence', 'data-engineering-operations'],
  },
];

export const COMMUNICATION_PRINCIPLES: string[] = [
  'Understand requirements before starting.',
  'Agree on scope and expectations.',
  'Communicate project progress through agreed channels.',
  'Raise questions when requirements are unclear.',
  'Discuss quality findings.',
  'Keep customers informed about relevant changes.',
];

export interface PrincipleItem {
  number: string;
  title: string;
  description: string;
}

export const HOW_WE_WORK_QUALITY_PRINCIPLES: PrincipleItem[] = [
  {
    number: '01',
    title: 'Clear Guidelines',
    description: 'People need clear instructions to perform data work consistently.',
  },
  {
    number: '02',
    title: 'Human Review',
    description: 'Appropriate human review helps identify mistakes and improve quality.',
  },
  {
    number: '03',
    title: 'Documented Requirements',
    description: 'Project expectations should be understood and recorded.',
  },
  {
    number: '04',
    title: 'Data Responsibility',
    description: 'Data ownership, permissions and handling requirements matter.',
  },
  {
    number: '05',
    title: 'Continuous Improvement',
    description: 'Feedback helps improve the process.',
  },
];

export const SECURITY_HANDLING_POINTS: string[] = [
  'Access limited according to project needs.',
  'Respect for data ownership and permissions.',
  'Appropriate handling of confidential information.',
  'Clear project requirements.',
  'Responsible data use.',
  'Relevant legal and contractual obligations.',
];

export interface EngagementModel {
  id: string;
  label: string;
  title: string;
  description: string;
  bestSuitedFor: string;
}

export const ENGAGEMENT_MODELS: EngagementModel[] = [
  {
    id: 'project-based',
    label: 'Proposed Model 01',
    title: 'Project-Based Engagement',
    description:
      'Work defined around a particular project, scope and agreed deliverables.',
    bestSuitedFor:
      'Teams with a specific dataset, annotation batch, or evaluation review they want to scope clearly from start to finish.',
  },
  {
    id: 'ongoing-operations',
    label: 'Proposed Model 02',
    title: 'Ongoing Data Operations',
    description:
      'Potential recurring data preparation, annotation or review work where scope and operational arrangements are agreed.',
    bestSuitedFor:
      'Organisations planning repeated dataset updates or periodic quality reviews after an initial scope is established.',
  },
  {
    id: 'specialised-workflows',
    label: 'Proposed Model 03',
    title: 'Specialised Workflows',
    description:
      'A project requiring a particular combination of data expertise, human review and quality processes.',
    bestSuitedFor:
      'Projects blending multiple needs—such as multilingual review paired with rubric-based evaluation or multimodal preparation.',
  },
];

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export const HOW_WE_WORK_FAQS: FAQItem[] = [
  {
    id: 'start-project',
    question: 'How do we start a project with Noventra?',
    answer:
      'Start by sharing a brief outline of your AI data challenge through the project contact form. We begin with a conversation to understand your goals and determine whether Noventra’s capabilities are a suitable fit before discussing scope.',
  },
  {
    id: 'what-info',
    question: 'What information should we provide?',
    answer:
      'It helps to share what you are building, what type of data is involved (text, image, audio, or video), roughly what tasks or review you need, whether you already have permission to use the data, and any important expectations or constraints.',
  },
  {
    id: 'media-types',
    question: 'Can Noventra work with images, videos and audio?',
    answer:
      'Our Solutions and Capabilities directories cover image, video, and audio workflows—some labelled In development and some Planned (such as Video Data Intelligence). Actual readiness and scope are confirmed honestly during project discovery.',
  },
  {
    id: 'multiple-languages',
    question: 'Can a project include multiple languages?',
    answer:
      'Yes, multilingual requirements can be discussed during scoping under Language Intelligence. Language availability, regional coverage, and review depth depend on the specific languages requested and must be confirmed before committing to a project.',
  },
  {
    id: 'quality-review',
    question: 'How is data quality reviewed?',
    answer:
      'Quality is reviewed against agreed project instructions and criteria—checking samples, identifying errors, checking consistency, and documenting findings. We do not promise 100% accuracy or generic invented benchmarks.',
  },
  {
    id: 'customer-data',
    question: 'Can Noventra work with customer-provided data?',
    answer:
      'Yes, workflows can be scoped around authorised customer-provided data. Before any data work begins, ownership, permissions, handling expectations, and confidentiality requirements are reviewed and agreed.',
  },
  {
    id: 'data-permissions',
    question: 'How are data permissions considered?',
    answer:
      'We review where data comes from, who owns it, whether written consent or licensing applies, and what usage restrictions exist. Noventra never automatically assumes rights to customer or third-party data.',
  },
  {
    id: 'custom-workflow',
    question: 'Can the workflow be customised?',
    answer:
      'Yes. The eight-step process provides a clear structure, while individual guidelines, review checks, file formats, and communication steps are tailored to fit each project’s requirements.',
  },
  {
    id: 'ongoing-ops',
    question: 'Does Noventra provide ongoing data operations?',
    answer:
      'Ongoing Data Operations is proposed as an engagement structure where recurring work and operational arrangements are mutually agreed. It is not automatically included in every engagement and is confirmed during scoping.',
  },
];

export function resolveCapName(slug: string): string {
  return getCapabilityBySlug(slug)?.name ?? slug;
}

export function resolveSolName(slug: string): string {
  return getSolutionBySlug(slug)?.name ?? slug;
}
