import {
  getCapabilityBySlug,
  type CapabilityStatus,
} from './capabilitiesData';

/**
 * Central structured content for the public Solutions & Use Cases application (#/solutions).
 *
 * Single source of truth rule:
 * Capability names, statuses, and links are resolved directly from ./capabilitiesData.ts
 * rather than duplicated here. Every solution and industry entry represents planned or
 * developing service structures—not completed client engagements or certified guarantees.
 */

export type SolutionIconKey =
  | 'image'
  | 'video'
  | 'mic'
  | 'languages'
  | 'shield-check'
  | 'folder-kanban';

export interface PlainLanguageTerm {
  term: string;
  meaning: string;
}

export interface SolutionWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface SolutionCategory {
  slug: string;
  number: string;
  name: string;
  shortSummary: string;
  icon: SolutionIconKey;
  status: CapabilityStatus;
  customerChallenge: string;
  whyItMatters: string;
  howNoventraHelps: string[];
  workflow: SolutionWorkflowStep[];
  humanExpertise: string;
  technologyAndProcesses: string;
  deliverables: string[];
  qualityConsiderations: string[];
  plainTerms: PlainLanguageTerm[];
  importantNote?: string;
  relatedCapabilitySlugs: string[];
  relatedSolutionSlugs: string[];
}

export const SOLUTION_CATEGORIES: SolutionCategory[] = [
  {
    slug: 'image-data-annotation',
    number: '01',
    name: 'Image Data Annotation',
    shortSummary: 'Accurate labels, boxes, and outlines that help AI understand what appears inside images.',
    icon: 'image',
    status: 'In development',
    customerChallenge:
      'An AI company wants to teach its system to recognise objects in images, but the images need accurate labels before the model can learn reliably.',
    whyItMatters:
      'When images are unlabelled or labelled inconsistently, visual AI systems confuse similar items, miss important objects, or make unreliable predictions on everyday photos.',
    howNoventraHelps: [
      'Image labelling',
      'Bounding box annotation',
      'Image classification',
      'Object identification',
      'Polygon annotation',
      'Image segmentation',
      'Human review',
      'Annotation quality checks',
    ],
    workflow: [
      {
        step: '01',
        title: 'Agree on image categories and rules',
        detail: 'Define exactly which objects matter, what each label name means, and how to handle unclear or partly hidden items.',
      },
      {
        step: '02',
        title: 'Verify rights and prepare image batches',
        detail: 'Confirm permission to work with the images, check image clarity, and split files into manageable review batches.',
      },
      {
        step: '03',
        title: 'Apply human labels, boxes, or outlines',
        detail: 'Trained contributors classify photos, draw tight rectangles or exact outlines, and mark edge cases for review.',
      },
      {
        step: '04',
        title: 'Review quality and structure exports',
        detail: 'A second reviewer inspects samples for missed items and consistency before packaging clean structured files.',
      },
    ],
    humanExpertise:
      'Careful visual annotators and quality reviewers apply written guidelines, catch subtle differences between similar objects, and flag ambiguous photos instead of guessing.',
    technologyAndProcesses:
      'Structured file formats (such as JSON or CSV), clear folder naming, batch review checklists, and format validation checks ensure exported label coordinates align accurately with each image.',
    deliverables: [
      'Labelled images',
      'Structured annotation files',
      'Quality-reviewed datasets',
      'Annotation documentation',
    ],
    qualityConsiderations: [
      'Boxes and outlines should fit neatly around the target object without cutting off important edges.',
      'Edge cases (blurry, cropped, or overlapping items) need clear written examples before scaling.',
      'Independent sample checks help confirm different reviewers apply the same standard.',
    ],
    plainTerms: [
      {
        term: 'Bounding box',
        meaning: 'A simple rectangle drawn around an object so software knows its location inside an image.',
      },
      {
        term: 'Polygon annotation',
        meaning: 'Tracing straight-line dots around an object to follow its shape more closely than a box.',
      },
      {
        term: 'Image segmentation',
        meaning: 'Separating an image into labelled areas by outlining exact shapes pixel by pixel.',
      },
    ],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'ai-agent-multimodal-intelligence', 'human-intelligence'],
    relatedSolutionSlugs: ['video-data-intelligence', 'dataset-preparation-operations'],
  },
  {
    slug: 'video-data-intelligence',
    number: '02',
    name: 'Video Data Intelligence',
    shortSummary: 'Frame-level labelling, scene division, and object tracking so AI understands motion over time.',
    icon: 'video',
    status: 'Planned',
    customerChallenge:
      'A company wants an AI system to understand what happens in videos—including moving objects, scene changes, and actions over time.',
    whyItMatters:
      'A video is much more complex than a single photo. Without consistent labels across frames, an AI system may lose track of moving items or misunderstand when an event starts and finishes.',
    howNoventraHelps: [
      'Video annotation',
      'Frame-level labelling',
      'Video segmentation',
      'Object detection',
      'Object tracking',
      'Temporal annotation',
      'Event identification',
      'Human quality review',
    ],
    workflow: [
      {
        step: '01',
        title: 'Confirm video permissions and frame rules',
        detail: 'Verify rights to process the recordings and agree on frame rate, event definitions, and label categories.',
      },
      {
        step: '02',
        title: 'Segment recordings into clear scenes',
        detail: 'Divide long clips into smaller sections so each distinct moment or action can be examined clearly.',
      },
      {
        step: '03',
        title: 'Annotate and track moving objects',
        detail: 'Label objects inside frames, mark event start and end times, and keep persistent IDs on moving items.',
      },
      {
        step: '04',
        title: 'Replay review and structured export',
        detail: 'Reviewers watch annotated sequences to catch switched IDs, timing slips, or missed objects before export.',
      },
    ],
    humanExpertise:
      'Video annotators and reviewers bring patience and visual continuity judgment—recognising when a moving item briefly disappears behind something else and comes back into view.',
    technologyAndProcesses:
      'Consistent timeline timestamps, frame-index validation, persistent object-ID conventions, and structured video metadata packaging keep annotations aligned with the original clips.',
    deliverables: [
      'Annotated video frames',
      'Structured video labels',
      'Object tracking annotations',
      'Segmented video datasets',
      'Quality review reports',
    ],
    qualityConsiderations: [
      'Object-tracking IDs should remain steady across consecutive frames and short obstructions.',
      'Start and end timestamps for events should follow consistent visual cues.',
      'Video material must be reviewed for permissions and privacy before annotation begins.',
    ],
    plainTerms: [
      {
        term: 'Video segmentation',
        meaning: 'Dividing a long video into smaller meaningful parts so software can understand what happens in each section.',
      },
      {
        term: 'Object tracking',
        meaning: 'Giving a moving item one lasting ID number so software knows it is the exact same object from frame to frame.',
      },
      {
        term: 'Temporal annotation',
        meaning: 'Marking the exact start time and end time when an action or event takes place in a clip.',
      },
    ],
    importantNote:
      'Video Data Intelligence is currently listed as Planned. Specific scope, tools, and readiness should be confirmed during project scoping.',
    relatedCapabilitySlugs: ['ai-agent-multimodal-intelligence', 'human-intelligence', 'data-engineering-operations'],
    relatedSolutionSlugs: ['image-data-annotation', 'audio-speech-data'],
  },
  {
    slug: 'audio-speech-data',
    number: '03',
    name: 'Audio & Speech Data',
    shortSummary: 'Careful transcription, speaker markers, and quality checks for voice and sound understanding.',
    icon: 'mic',
    status: 'In development',
    customerChallenge:
      'A company wants to improve speech recognition or audio understanding, but spoken recordings vary widely in accents, background noise, pauses, and speakers.',
    whyItMatters:
      'Speech tools learn directly from text-and-audio examples. Sloppy transcripts, missed punctuation, or wrong language tags cause voice assistants and captioning tools to misunderstand real people.',
    howNoventraHelps: [
      'Audio transcription',
      'Speech annotation',
      'Speaker identification where appropriate',
      'Audio segmentation',
      'Language identification',
      'Speech quality review',
      'Human transcription verification',
    ],
    workflow: [
      {
        step: '01',
        title: 'Confirm consent and transcription guidelines',
        detail: 'Check recording permissions and agree on formatting rules for punctuation, pauses, filler words, and speaker labels.',
      },
      {
        step: '02',
        title: 'Segment audio into clear sections',
        detail: 'Split longer recordings into short, time-aligned clips so listeners can transcribe accurately.',
      },
      {
        step: '03',
        title: 'Transcribe, tag languages, and note speakers',
        detail: 'Fluent listeners write down spoken content, label languages or accents, and mark speaker turns where authorised.',
      },
      {
        step: '04',
        title: 'Verify transcripts and deliver structured files',
        detail: 'A second reviewer listens back to confirm spelling, timing, and unclear segments before packaging final records.',
      },
    ],
    humanExpertise:
      'Attentive listeners and language-fluent reviewers handle accents, fast speech, overlapping voices, names, and everyday phrasing where automated speech tools often make mistakes.',
    technologyAndProcesses:
      'Time-aligned text formats, speaker-turn conventions, clip-length checks, and structured audio-to-text mapping keep transcripts easy to load into downstream tools.',
    deliverables: [
      'Transcribed audio',
      'Structured speech annotations',
      'Segmented audio datasets',
      'Language-labelled datasets',
      'Quality-reviewed text and audio records',
    ],
    qualityConsiderations: [
      'Clear rules should explain how to mark inaudible words, background noise, and mixed-language sentences.',
      'Consistent spelling for names, numbers, and dates improves transcript usefulness.',
      'Voice recordings often contain personal information and require clear consent and permission documentation.',
    ],
    plainTerms: [
      {
        term: 'Audio segmentation',
        meaning: 'Breaking a long recording into short time-stamped clips, often by sentence or speaker turn.',
      },
      {
        term: 'Speaker identification',
        meaning: 'Labelling which speaker is talking during each part of a recording (such as Speaker A or Speaker B) when appropriate and authorised.',
      },
    ],
    importantNote:
      'Voice data must be collected and processed only with appropriate ownership, participant consent, and usage rights.',
    relatedCapabilitySlugs: ['language-intelligence', 'ai-data-intelligence', 'human-intelligence'],
    relatedSolutionSlugs: ['language-multilingual-intelligence', 'video-data-intelligence'],
  },
  {
    slug: 'language-multilingual-intelligence',
    number: '04',
    name: 'Language & Multilingual Intelligence',
    shortSummary: 'Translation, cultural context, and multilingual review so AI works naturally across regions.',
    icon: 'languages',
    status: 'In development',
    customerChallenge:
      'An AI system needs to understand different languages, dialects, and regional expressions—not just literal word-for-word translations.',
    whyItMatters:
      'Software trained mostly in one language frequently misinterprets local idioms, polite phrasing, mixed-language sentences, and cultural context, creating frustrating or disrespectful experiences.',
    howNoventraHelps: [
      'Translation',
      'Multilingual annotation',
      'Language quality review',
      'Regional language expertise',
      'Text classification',
      'Speech and language data preparation',
      'Human feedback',
    ],
    workflow: [
      {
        step: '01',
        title: 'Define target languages, dialects, and tone',
        detail: 'Clarify which regions, writing scripts, formality levels, and terminology glossaries apply to the project.',
      },
      {
        step: '02',
        title: 'Translate, classify, or annotate text',
        detail: 'Fluent contributors adapt meaning naturally or apply consistent labels across each target language.',
      },
      {
        step: '03',
        title: 'Review phrasing and cultural appropriateness',
        detail: 'Independent language reviewers inspect grammar, natural flow, local names, and subtle tone differences.',
      },
      {
        step: '04',
        title: 'Organise parallel records and notes',
        detail: 'Export aligned multilingual datasets together with glossary notes and edge-case feedback.',
      },
    ],
    humanExpertise:
      'Fluent and regionally knowledgeable language reviewers bring everyday cultural awareness that automated translation tools cannot reliably capture.',
    technologyAndProcesses:
      'Consistent encoding standards (UTF-8), aligned source-and-target pairs, glossary checklists, and structured evaluation sheets maintain accuracy across multiple scripts.',
    deliverables: [
      'Multilingual datasets',
      'Reviewed translations',
      'Language-labelled records',
      'Structured language evaluation results',
    ],
    qualityConsiderations: [
      'Meaning and tone should sound natural to a real speaker rather than stiff word-by-word swaps.',
      'Code-switching (mixing two languages in one message) needs clear instructions upfront.',
      'Regional variations in spelling, dates, and polite address should be agreed before work starts.',
    ],
    plainTerms: [
      {
        term: 'Multilingual annotation',
        meaning: 'Adding clear labels or notes to text or audio written in several different languages using the same project rules.',
      },
      {
        term: 'Text classification',
        meaning: 'Sorting written messages or documents into useful categories, such as topic, intent, or language.',
      },
    ],
    relatedCapabilitySlugs: ['language-intelligence', 'human-intelligence', 'ai-evaluation-quality'],
    relatedSolutionSlugs: ['audio-speech-data', 'ai-evaluation-human-feedback'],
  },
  {
    slug: 'ai-evaluation-human-feedback',
    number: '05',
    name: 'AI Evaluation & Human Feedback',
    shortSummary: 'Structured testing, clear rubrics, and human review to inspect how well AI answers really perform.',
    icon: 'shield-check',
    status: 'In development',
    customerChallenge:
      'An AI model generates answers, but the company needs to understand whether those answers are accurate, useful, safe, and appropriate before people rely on them.',
    whyItMatters:
      'AI models can sound very confident even when they invent facts, miss key instructions, or produce misleading advice. Structured human evaluation surfaces real weaknesses honestly.',
    howNoventraHelps: [
      'AI response evaluation',
      'Human feedback',
      'Rubric-based scoring',
      'Model output review',
      'Error identification',
      'Quality assessment',
      'Safety and consistency review',
    ],
    workflow: [
      {
        step: '01',
        title: 'Choose realistic test prompts and scenarios',
        detail: 'Select ordinary questions plus tricky edge cases that reflect how real users interact with the AI.',
      },
      {
        step: '02',
        title: 'Define a clear scoring rubric',
        detail: 'Agree on simple, measurable criteria such as accuracy, usefulness, clarity, tone, and safety.',
      },
      {
        step: '03',
        title: 'Review responses and document errors',
        detail: 'Human reviewers grade outputs against the rubric, note factual mistakes, and explain why an answer fell short.',
      },
      {
        step: '04',
        title: 'Group patterns into plain-language reports',
        detail: 'Summarise recurring error categories and examples so product and engineering teams know what to improve.',
      },
    ],
    humanExpertise:
      'Careful human evaluators and subject reviewers examine whether an answer genuinely addresses the question, stays faithful to source evidence, and maintains a responsible tone.',
    technologyAndProcesses:
      'Standardised scoring sheets, structured error-category tags, side-by-side comparison records, and organised evaluation summaries keep findings transparent and repeatable.',
    deliverables: [
      'Evaluation records',
      'Scored AI responses',
      'Reviewer feedback',
      'Error reports',
      'Quality assessment documentation',
    ],
    qualityConsiderations: [
      'Test sets should include hard edge cases—not only easy example prompts.',
      'Separate grading criteria (accuracy vs. tone vs. safety) make failure patterns easier to fix.',
      'Reviewers should document brief reasoning or source evidence when flagging an error.',
    ],
    plainTerms: [
      {
        term: 'Rubric-based scoring',
        meaning: 'Grading AI answers with a shared checklist of clear rules so every reviewer judges work fairly using the same standards.',
      },
      {
        term: 'Error identification',
        meaning: 'Spotting and grouping repeated mistakes—such as wrong facts or missed instructions—so teams know what to fix first.',
      },
    ],
    importantNote:
      'Noventra focuses on structured human-guided evaluation methods and does not claim unconfirmed proprietary automated testing platforms or guaranteed benchmark scores.',
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'human-intelligence', 'language-intelligence'],
    relatedSolutionSlugs: ['language-multilingual-intelligence', 'dataset-preparation-operations'],
  },
  {
    slug: 'dataset-preparation-operations',
    number: '06',
    name: 'Dataset Preparation & Operations',
    shortSummary: 'Organising, cleaning, checking rights, and packaging raw data into dependable structured datasets.',
    icon: 'folder-kanban',
    status: 'In development',
    customerChallenge:
      'An organisation has raw data scattered across files or sources, and needs it organised, permission-checked, cleaned, and verified before it can be used effectively.',
    whyItMatters:
      'Even great AI tools and skilled reviewers struggle when input files are duplicated, badly formatted, inconsistently named, or lacking clear documentation of where they came from.',
    howNoventraHelps: [
      'Data collection',
      'Dataset preparation',
      'Data cleaning',
      'Data curation',
      'Data validation',
      'Data rights and permissions review',
      'Workflow management',
      'Quality control',
      'Structured data delivery',
    ],
    workflow: [
      {
        step: '01',
        title: 'Inspect raw data and target format',
        detail: 'Understand what files currently exist, what issues appear, and what final format the team requires.',
      },
      {
        step: '02',
        title: 'Review rights, consent, and usage scope',
        detail: 'Document ownership and written permissions before including any third-party or sensitive material.',
      },
      {
        step: '03',
        title: 'Clean, deduplicate, and organise batches',
        detail: 'Remove broken or repeated items, apply consistent naming rules, and structure files into trackable batches.',
      },
      {
        step: '04',
        title: 'Validate structure and deliver documentation',
        detail: 'Check completed outputs for missing fields, label dataset versions, and attach a plain-language guide.',
      },
    ],
    humanExpertise:
      'Data operations coordinators and reviewers track requirements, clarify ambiguous records, verify rights documentation, and keep hand-offs clear across teams.',
    technologyAndProcesses:
      'Repeatable formatting steps, schema validation checks, consistent version naming, batch progress checklists, and structured export packaging (such as JSON or CSV).',
    deliverables: [
      'Prepared datasets',
      'Organised data records',
      'Data quality reports',
      'Documentation',
      'Structured project deliverables',
    ],
    qualityConsiderations: [
      'Every dataset batch should carry clear version labels and known-limitation notes.',
      'Automated format checks catch missing fields or typos before downstream use.',
      'Third-party content should never enter a dataset without confirmed permission and lawful basis.',
    ],
    plainTerms: [
      {
        term: 'Data curation',
        meaning: 'Carefully choosing useful, balanced examples and leaving out noisy, duplicate, or irrelevant files.',
      },
      {
        term: 'Data validation',
        meaning: 'Checking completed files against written rules to catch missing details, formatting typos, or broken entries.',
      },
    ],
    importantNote:
      'Noventra does not claim ownership or unrestricted rights to third-party data. All data collection and licensing must respect ownership, consent, contractual permissions, and applicable law.',
    relatedCapabilitySlugs: ['data-engineering-operations', 'ai-data-intelligence', 'ai-evaluation-quality'],
    relatedSolutionSlugs: ['image-data-annotation', 'ai-evaluation-human-feedback'],
  },
];

export interface IndustryUseCase {
  id: string;
  name: string;
  summary: string;
  potentialNeeds: string[];
  disclaimer?: string;
  relatedSolutionSlugs: string[];
  relatedCapabilitySlugs: string[];
}

export const INDUSTRY_USE_CASES: IndustryUseCase[] = [
  {
    id: 'autonomous-systems-robotics',
    name: 'Autonomous Systems & Robotics',
    summary:
      'Supporting visual and spatial dataset workflows where machines need careful examples of objects, scenes, and movement.',
    potentialNeeds: [
      'Image annotation',
      'Object detection',
      'Video tracking',
      'Scene understanding',
      'Multimodal datasets',
    ],
    relatedSolutionSlugs: ['image-data-annotation', 'video-data-intelligence'],
    relatedCapabilitySlugs: ['ai-agent-multimodal-intelligence', 'ai-data-intelligence'],
  },
  {
    id: 'healthcare-ai-research',
    name: 'Healthcare AI Research',
    summary:
      'Supporting non-clinical dataset preparation, careful documentation, and structured quality checks for authorised research datasets.',
    potentialNeeds: [
      'Carefully authorised data preparation',
      'Specialist annotation',
      'Data quality review',
      'Research dataset organisation',
    ],
    disclaimer:
      'Important: Noventra does not provide clinical services, medical diagnosis, or certified healthcare data processing.',
    relatedSolutionSlugs: ['dataset-preparation-operations', 'ai-evaluation-human-feedback'],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'human-intelligence'],
  },
  {
    id: 'retail-ecommerce',
    name: 'Retail & E-Commerce',
    summary:
      'Helping teams organise product photos, categories, and catalogue information so search and recommendation features work clearly.',
    potentialNeeds: [
      'Product image classification',
      'Object recognition',
      'Image labelling',
      'Product dataset preparation',
    ],
    relatedSolutionSlugs: ['image-data-annotation', 'dataset-preparation-operations'],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'data-engineering-operations'],
  },
  {
    id: 'speech-language-technology',
    name: 'Speech & Language Technology',
    summary:
      'Preparing authorised spoken recordings, transcripts, and multilingual examples so voice and text tools serve diverse speakers naturally.',
    potentialNeeds: [
      'Speech transcription',
      'Multilingual data',
      'Language annotation',
      'Audio segmentation',
      'Human language review',
    ],
    relatedSolutionSlugs: ['audio-speech-data', 'language-multilingual-intelligence'],
    relatedCapabilitySlugs: ['language-intelligence', 'human-intelligence'],
  },
  {
    id: 'generative-ai',
    name: 'Generative AI',
    summary:
      'Structuring human feedback, rubric-based evaluation, and clean multimodal inputs to assess how well generated responses behave.',
    potentialNeeds: [
      'Human feedback',
      'AI response evaluation',
      'Rubric-based scoring',
      'Multimodal data preparation',
      'Model output quality review',
    ],
    relatedSolutionSlugs: ['ai-evaluation-human-feedback', 'dataset-preparation-operations'],
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    id: 'research-education',
    name: 'Research & Education',
    summary:
      'Assisting academic and educational teams with tidy datasets, documented annotation rules, and structured review workflows.',
    potentialNeeds: [
      'Dataset preparation',
      'Data annotation',
      'Research data organisation',
      'Human review',
      'Evaluation support',
    ],
    relatedSolutionSlugs: ['dataset-preparation-operations', 'ai-evaluation-human-feedback'],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'ai-evaluation-quality'],
  },
];

export interface ChallengeExplorerOption {
  id: string;
  prompt: string;
  recommendedSolutionSlug: string | null;
  summary: string;
  possibleWorkflow: string[];
  relatedCapabilitySlugs: string[];
  ctaLabel: string;
}

export const CHALLENGE_EXPLORER_OPTIONS: ChallengeExplorerOption[] = [
  {
    id: 'images-labelled',
    prompt: 'I need images labelled.',
    recommendedSolutionSlug: 'image-data-annotation',
    summary:
      'Image Data Annotation covers classification, bounding boxes, polygons, segmentation, and quality checks on authorised photos.',
    possibleWorkflow: [
      'Define object labels and edge-case rules',
      'Check image permissions and organise batches',
      'Annotate images and review samples for consistency',
      'Deliver structured annotation files with documentation',
    ],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'ai-agent-multimodal-intelligence'],
    ctaLabel: 'Discuss an Image Annotation Project',
  },
  {
    id: 'objects-tracked-videos',
    prompt: 'I need objects tracked in videos.',
    recommendedSolutionSlug: 'video-data-intelligence',
    summary:
      'Video Data Intelligence focuses on dividing clips into scenes, labelling objects per frame, and maintaining consistent tracking IDs across motion.',
    possibleWorkflow: [
      'Confirm video rights, frame rate, and target objects',
      'Split long recordings into smaller scenes',
      'Apply bounding boxes, timestamps, and persistent tracking IDs',
      'Replay-check sequences and package structured video records',
    ],
    relatedCapabilitySlugs: ['ai-agent-multimodal-intelligence', 'human-intelligence'],
    ctaLabel: 'Discuss a Video Data Project',
  },
  {
    id: 'audio-transcribed',
    prompt: 'I need audio transcribed.',
    recommendedSolutionSlug: 'audio-speech-data',
    summary:
      'Audio & Speech Data covers time-aligned transcription, speaker labels where authorised, audio segmentation, and human accuracy review.',
    possibleWorkflow: [
      'Confirm consent and transcription style rules',
      'Segment longer audio into clear time-stamped clips',
      'Transcribe speech and mark language or speaker turns',
      'Verify text against audio and export structured records',
    ],
    relatedCapabilitySlugs: ['language-intelligence', 'ai-data-intelligence'],
    ctaLabel: 'Discuss an Audio & Speech Project',
  },
  {
    id: 'multilingual-data',
    prompt: 'I need multilingual data.',
    recommendedSolutionSlug: 'language-multilingual-intelligence',
    summary:
      'Language & Multilingual Intelligence supports natural translation, multilingual annotation, regional nuance, and phrasing quality checks.',
    possibleWorkflow: [
      'Confirm target languages, dialects, and tone expectations',
      'Translate, classify, or annotate source text and speech',
      'Review phrasing and cultural context with fluent reviewers',
      'Deliver aligned multilingual records with glossary notes',
    ],
    relatedCapabilitySlugs: ['language-intelligence', 'human-intelligence'],
    ctaLabel: 'Discuss a Multilingual Project',
  },
  {
    id: 'ai-responses-evaluated',
    prompt: 'I need AI responses evaluated.',
    recommendedSolutionSlug: 'ai-evaluation-human-feedback',
    summary:
      'AI Evaluation & Human Feedback uses shared scoring rubrics and careful human review to check accuracy, clarity, usefulness, and safety.',
    possibleWorkflow: [
      'Select realistic test prompts and tricky edge cases',
      'Write a simple scoring rubric with clear criteria',
      'Grade AI answers and document recurring error patterns',
      'Deliver structured scorecards and plain-language summaries',
    ],
    relatedCapabilitySlugs: ['ai-evaluation-quality', 'human-intelligence'],
    ctaLabel: 'Discuss an AI Evaluation Project',
  },
  {
    id: 'dataset-prepared',
    prompt: 'I need a dataset prepared.',
    recommendedSolutionSlug: 'dataset-preparation-operations',
    summary:
      'Dataset Preparation & Operations turns scattered raw material into cleaned, rights-checked, well-organised, versioned deliverables.',
    possibleWorkflow: [
      'Review existing files and required final structure',
      'Verify ownership, consent, and allowed usage terms',
      'Clean duplicates, format entries, and organise batches',
      'Validate records and package files with clear documentation',
    ],
    relatedCapabilitySlugs: ['data-engineering-operations', 'ai-data-intelligence'],
    ctaLabel: 'Discuss a Dataset Preparation Project',
  },
  {
    id: 'human-reviewers',
    prompt: 'I need human reviewers.',
    recommendedSolutionSlug: 'ai-evaluation-human-feedback',
    summary:
      'Human-in-the-loop review pairs clear written guidelines with attentive people to check annotations, translations, or AI outputs.',
    possibleWorkflow: [
      'Clarify what reviewers need to inspect and flag',
      'Create a concise review checklist with clear examples',
      'Review outputs carefully and record reasons for corrections',
      'Feed recurring findings back to improve project guidelines',
    ],
    relatedCapabilitySlugs: ['human-intelligence', 'ai-evaluation-quality'],
    ctaLabel: 'Discuss Human Review Support',
  },
  {
    id: 'not-sure-where-to-start',
    prompt: 'I am not sure where to start.',
    recommendedSolutionSlug: null,
    summary:
      'Many teams start with a goal before they have a formal data specification. We can begin by understanding what your AI system should do, what material you already hold, and what quality questions matter most.',
    possibleWorkflow: [
      'Describe the problem your AI project aims to solve',
      'Identify whether text, image, audio, video, or evaluation fits best',
      'Check data ownership, permissions, and readiness before starting',
      'Map out a small, clearly documented scoping outline',
    ],
    relatedCapabilitySlugs: ['ai-data-intelligence', 'human-intelligence', 'ai-evaluation-quality'],
    ctaLabel: 'Start an Initial Scoping Conversation',
  },
];

export interface DeliveryWorkflowStep {
  step: string;
  label: string;
  description: string;
}

export const SOLUTION_DELIVERY_STEPS: DeliveryWorkflowStep[] = [
  {
    step: '01',
    label: 'Customer Requirements',
    description: 'Understand the goal, data types, target users, and practical constraints of the project.',
  },
  {
    step: '02',
    label: 'Project Scope',
    description: 'Clarify what is included, what outputs are expected, and which capabilities fit best.',
  },
  {
    step: '03',
    label: 'Data and Rights Review',
    description: 'Verify ownership, written permissions, consent, and allowed usage terms before work starts.',
  },
  {
    step: '04',
    label: 'Workflow Design',
    description: 'Write plain-language guidelines, agree on examples, and organise review checkpoints.',
  },
  {
    step: '05',
    label: 'Human Data Work',
    description: 'Trained contributors label, transcribe, translate, organise, or evaluate assigned batches.',
  },
  {
    step: '06',
    label: 'Quality Review',
    description: 'Inspect samples carefully against the agreed checklist and document any corrections.',
  },
  {
    step: '07',
    label: 'Structured Delivery',
    description: 'Package approved files in the agreed format with clear version labels and simple documentation.',
  },
  {
    step: '08',
    label: 'Feedback and Improvement',
    description: 'Capture lessons from real edge cases to refine guidelines for future cycles.',
  },
];

export interface QualityPrinciple {
  number: string;
  title: string;
  description: string;
}

export const QUALITY_PRACTICE_PRINCIPLES: QualityPrinciple[] = [
  {
    number: '01',
    title: 'Clear project instructions',
    description: 'Tasks should start with plain, written requirements so expectations are shared from day one.',
  },
  {
    number: '02',
    title: 'Defined annotation guidelines',
    description: 'Examples of correct labels and tricky edge cases help contributors make consistent decisions.',
  },
  {
    number: '03',
    title: 'Appropriate human review',
    description: 'Important decisions and ambiguous examples are reviewed by people rather than left to blind automation.',
  },
  {
    number: '04',
    title: 'Quality checks',
    description: 'Completed batches are checked systematically for format accuracy, missing fields, and guideline alignment.',
  },
  {
    number: '05',
    title: 'Error identification',
    description: 'Mistakes are grouped and recorded clearly so teams understand root causes rather than guessing.',
  },
  {
    number: '06',
    title: 'Documented deliverables',
    description: 'Exports include clear descriptions of file structure, labels, versions, and known limitations.',
  },
  {
    number: '07',
    title: 'Data rights and permission awareness',
    description: 'Third-party data should only be processed with appropriate ownership, consent, contractual rights, and lawful basis.',
  },
  {
    number: '08',
    title: 'Appropriate information security',
    description: 'Access should remain limited to what a project needs, following careful handling practices agreed during scoping.',
  },
];

export function getSolutionBySlug(slug: string): SolutionCategory | undefined {
  return SOLUTION_CATEGORIES.find((item) => item.slug === slug);
}

export function resolveSolutionName(slug: string): string {
  return getSolutionBySlug(slug)?.name ?? slug;
}

export function resolveCapabilityLabel(slug: string): string {
  return getCapabilityBySlug(slug)?.name ?? slug;
}
