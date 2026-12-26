export type CapabilityStatus = 'Available' | 'In development' | 'Planned';

export type CapabilityIconKey =
  | 'database'
  | 'users'
  | 'shield'
  | 'message'
  | 'layers'
  | 'eye';

export interface CapabilityService {
  name: string;
  explanation: string;
  status: CapabilityStatus;
}

export interface CapabilityWorkflowStep {
  step: string;
  title: string;
  detail: string;
}

export interface CapabilityModule {
  slug: string;
  number: string;
  name: string;
  shortTagline: string;
  icon: CapabilityIconKey;
  status: CapabilityStatus;
  simpleExplanation: string;
  businessProblem: string;
  importantNote?: string;
  services: CapabilityService[];
  workflow: CapabilityWorkflowStep[];
  deliverables: string[];
  useCases: string[];
  qualityConsiderations: string[];
  relatedSlugs: string[];
}

/**
 * Central AI Capabilities directory data.
 * Update titles, descriptions, services, workflows, deliverables, related modules,
 * and confirmation statuses here without rewriting UI components.
 *
 * Honesty note: No capability is labelled 'Available' until Noventra confirms
 * it as a live public service offering.
 */
export const CAPABILITY_MODULES: CapabilityModule[] = [
  {
    slug: 'ai-data-intelligence',
    number: '01',
    name: 'AI Data Intelligence',
    shortTagline: 'Useful, properly sourced, and carefully prepared data for AI systems.',
    icon: 'database',
    status: 'In development',
    simpleExplanation:
      'An AI system learns from examples. If the examples are messy, unclear, or collected without permission, the AI makes mistakes. AI Data Intelligence means finding the right examples, checking permission to use them, organising them clearly, and labelling what is inside them.',
    businessProblem:
      'Many AI projects stall because teams rely on scattered, noisy, or improperly documented datasets that create unreliable behaviour and legal risk.',
    importantNote:
      'Data licensing requires appropriate ownership, permissions, and usage rights. Source material should never be used for AI training or evaluation unless the rights holder has authorised that specific use.',
    services: [
      {
        name: 'Data collection',
        explanation: 'Gathering relevant text, image, audio, or video examples aligned with a project goal.',
        status: 'In development',
      },
      {
        name: 'Dataset preparation',
        explanation: 'Cleaning duplicates, fixing formatting issues, and structuring raw files so software can read them.',
        status: 'In development',
      },
      {
        name: 'Data sourcing',
        explanation: 'Identifying suitable, lawful sources for the specific subjects an AI system needs to learn.',
        status: 'In development',
      },
      {
        name: 'Data licensing and rights management',
        explanation: 'Checking ownership, written permissions, consent, and allowed usage terms before data enters a workflow.',
        status: 'In development',
      },
      {
        name: 'Dataset curation',
        explanation: 'Selecting balanced, high-value examples and removing low-quality or irrelevant items.',
        status: 'In development',
      },
      {
        name: 'Data labelling',
        explanation: 'Adding clear tags, categories, or structured answers so an AI system knows what each example shows.',
        status: 'In development',
      },
      {
        name: 'Data validation',
        explanation: 'Checking completed records against written rules to catch missing, inconsistent, or incorrect entries.',
        status: 'In development',
      },
      {
        name: 'Data provenance',
        explanation: 'Keeping a clear record of where each file came from, who approved it, and how it was processed.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Define dataset needs', detail: 'Clarify what questions the AI needs to answer and what formats are required.' },
      { step: '02', title: 'Source & verify rights', detail: 'Confirm ownership, permissions, and allowed usage before collecting or accepting files.' },
      { step: '03', title: 'Prepare & curate', detail: 'Clean, group, and remove poor-quality or duplicate items from the raw material.' },
      { step: '04', title: 'Label & validate', detail: 'Apply clear labels following written instructions and verify accuracy against quality checks.' },
    ],
    deliverables: [
      'Structured, labelled dataset files (such as JSON or CSV)',
      'Clear written labelling instructions and category definitions',
      'Rights, permission, and source documentation checklist',
      'Summary of validation checks and known dataset limitations',
    ],
    useCases: [
      'Teaching a search tool to sort product photos by category',
      'Preparing authorised customer-support questions for classification',
      'Building clean reference sets before testing a new AI assistant',
    ],
    qualityConsiderations: [
      'Written rules should explain edge cases clearly so two reviewers give the same label.',
      'Sensitive personal details should be removed or protected when not required.',
      'Permission records should match the exact ways the client plans to use the dataset.',
    ],
    relatedSlugs: ['human-intelligence', 'data-engineering-operations', 'ai-agent-multimodal-intelligence'],
  },
  {
    slug: 'human-intelligence',
    number: '02',
    name: 'Human Intelligence',
    shortTagline: 'Thoughtful people bringing judgment, context, and care to AI work.',
    icon: 'users',
    status: 'In development',
    simpleExplanation:
      'Computers are fast at spotting patterns, but people understand common sense, fairness, tone, and real-world meaning. Human Intelligence brings skilled people into AI workflows so machines receive careful examples and honest feedback.',
    businessProblem:
      'Fully automated checks often miss subtle mistakes, misleading wording, cultural context, or domain-specific errors that require human judgment.',
    services: [
      {
        name: 'Human annotation',
        explanation: 'People reading, listening to, or watching content to add accurate labels and notes.',
        status: 'In development',
      },
      {
        name: 'Expert review',
        explanation: 'Experienced reviewers checking complex answers where general knowledge is not enough.',
        status: 'In development',
      },
      {
        name: 'Human feedback',
        explanation: 'Comparing AI outputs and explaining which answer is clearer, safer, or more helpful.',
        status: 'In development',
      },
      {
        name: 'Domain specialists',
        explanation: 'Contributors with practical background in specific subjects assisting on specialised tasks.',
        status: 'Planned',
      },
      {
        name: 'Human-in-the-loop workflows',
        explanation: 'Designing clear steps where people check uncertain AI outputs before they reach users.',
        status: 'In development',
      },
      {
        name: 'Quality review',
        explanation: 'A second set of trained eyes checking completed work to catch mistakes early.',
        status: 'In development',
      },
      {
        name: 'Specialist knowledge contributions',
        explanation: 'Writing clear reference explanations and example answers to guide model improvement.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Align on task guidelines', detail: 'Write plain, unambiguous instructions with good and bad examples.' },
      { step: '02', title: 'Match contributor skills', detail: 'Assign tasks based on language, subject knowledge, and demonstrated care.' },
      { step: '03', title: 'Review & feedback', detail: 'Contributors annotate or compare outputs and note confusing edge cases.' },
      { step: '04', title: 'Secondary quality check', detail: 'Reviewers inspect samples and refine guidelines where people disagree.' },
    ],
    deliverables: [
      'Human-annotated records and side-by-side preference comparisons',
      'Written reviewer notes explaining subtle errors or ambiguous items',
      'Updated guideline clarifications based on real edge cases',
      'Adjudicated reference sets checked by multiple reviewers',
    ],
    useCases: [
      'Comparing two draft AI explanations to identify the clearer answer',
      'Checking whether generated educational summaries stay factually faithful',
      'Reviewing uncertain automated classifications before publication',
    ],
    qualityConsiderations: [
      'Instructions should be tested on a small sample before scaling up.',
      'Agreement between independent reviewers helps reveal unclear task rules.',
      'Fair task pacing supports careful reading instead of rushed guessing.',
    ],
    relatedSlugs: ['ai-data-intelligence', 'ai-evaluation-quality', 'language-intelligence'],
  },
  {
    slug: 'ai-evaluation-quality',
    number: '03',
    name: 'AI Evaluation & Quality',
    shortTagline: 'Structured testing and human review to see how well AI really works.',
    icon: 'shield',
    status: 'In development',
    simpleExplanation:
      'Before people rely on an AI system, teams need to test it honestly. AI Evaluation & Quality means asking realistic questions, checking the answers against clear rules, finding where mistakes happen, and writing simple reports explaining what needs work.',
    businessProblem:
      'An AI system can sound confident even when it gives an incorrect, incomplete, or unsafe response. Without structured testing, teams cannot see real weaknesses before release.',
    importantNote:
      'Noventra focuses on structured human-guided testing and clear reporting methods and does not claim to offer unconfirmed proprietary automated evaluation platforms.',
    services: [
      {
        name: 'AI response evaluation',
        explanation: 'Reviewing individual AI replies for clarity, relevance, helpfulness, and factual grounding.',
        status: 'In development',
      },
      {
        name: 'Model output review',
        explanation: 'Inspecting generated text, summaries, or structured outputs across test scenarios.',
        status: 'In development',
      },
      {
        name: 'Accuracy assessment',
        explanation: 'Checking whether answers match verified reference material or clear task instructions.',
        status: 'In development',
      },
      {
        name: 'Rubric-based scoring',
        explanation: 'Grading outputs using a shared checklist so every reviewer applies the same standards.',
        status: 'In development',
      },
      {
        name: 'Safety and quality review',
        explanation: 'Checking for harmful, misleading, biased, or inappropriate suggestions.',
        status: 'In development',
      },
      {
        name: 'Human feedback',
        explanation: 'Capturing clear written reasons explaining why a response succeeded or fell short.',
        status: 'In development',
      },
      {
        name: 'Error analysis',
        explanation: 'Grouping repeated mistakes to show which topics or instructions cause the most trouble.',
        status: 'In development',
      },
      {
        name: 'Evaluation reporting',
        explanation: 'Summarising findings in plain language so product and technical teams can decide next steps.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Select test scenarios', detail: 'Agree on realistic prompts and edge cases that matter most to users.' },
      { step: '02', title: 'Build a scoring rubric', detail: 'Define simple criteria such as accuracy, usefulness, tone, and safety.' },
      { step: '03', title: 'Evaluate & log errors', detail: 'Review outputs carefully, score each item, and explain every failure.' },
      { step: '04', title: 'Summarise findings', detail: 'Organise recurring patterns into clear, actionable quality notes.' },
    ],
    deliverables: [
      'Structured evaluation scorecards tied to clear rubrics',
      'Categorised error log with concrete examples of failure modes',
      'Reviewer feedback summaries highlighting strengths and gaps',
      'Plain-language quality overview for release discussions',
    ],
    useCases: [
      'Testing a new AI helpdesk assistant before opening it to customers',
      'Comparing two versions of an AI prompt to verify which gives fewer errors',
      'Checking whether a summarisation tool drops important facts from long notes',
    ],
    qualityConsiderations: [
      'Evaluations should include hard edge cases, not only easy sample prompts.',
      'Rubrics should keep grading criteria distinct so teams can see exactly what failed.',
      'Human reviewers should cite source evidence when marking a claim inaccurate.',
    ],
    relatedSlugs: ['human-intelligence', 'language-intelligence', 'ai-data-intelligence'],
  },
  {
    slug: 'language-intelligence',
    number: '04',
    name: 'Language Intelligence',
    shortTagline: 'Natural transcription, translation, speech data, and regional nuance.',
    icon: 'message',
    status: 'In development',
    simpleExplanation:
      'People speak in hundreds of languages, accents, and everyday expressions. Language Intelligence helps AI systems hear, read, translate, and respond naturally—not just word-for-word, but with the right local meaning and respect.',
    businessProblem:
      'Tools trained mainly on one language or dialect frequently misunderstand local names, polite phrasing, mixed-language speech, and regional context.',
    services: [
      {
        name: 'Transcription',
        explanation: 'Writing down spoken audio accurately, including speakers, pauses, and unclear sections.',
        status: 'In development',
      },
      {
        name: 'Translation',
        explanation: 'Converting text from one language into another while keeping tone and meaning faithful.',
        status: 'In development',
      },
      {
        name: 'Speech data',
        explanation: 'Organising and checking authorised spoken recordings for clarity and speaker metadata.',
        status: 'Planned',
      },
      {
        name: 'Multilingual annotation',
        explanation: 'Labelling text or audio across multiple languages using consistent project rules.',
        status: 'In development',
      },
      {
        name: 'Language quality review',
        explanation: 'Checking translated or AI-written text for grammar, natural phrasing, and accuracy.',
        status: 'In development',
      },
      {
        name: 'Regional language expertise',
        explanation: 'Contributing cultural context, idioms, and everyday expressions specific to a region.',
        status: 'Planned',
      },
      {
        name: 'Audio and text evaluation',
        explanation: 'Testing how well voice or text tools handle pronunciation, intent, and local phrasing.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Confirm language scope', detail: 'Define target languages, dialects, script standards, and tone rules.' },
      { step: '02', title: 'Transcribe, translate, or label', detail: 'Fluent contributors work carefully from authorised audio or text files.' },
      { step: '03', title: 'Cultural & accuracy review', detail: 'A reviewer checks spelling, meaning, nuance, and respectful phrasing.' },
      { step: '04', title: 'Deliver clean language files', detail: 'Export organised transcripts, aligned pairs, or evaluation notes.' },
    ],
    deliverables: [
      'Time-aligned transcripts or verified text files',
      'Reviewed translations with glossary consistency notes',
      'Multilingual annotation and tone-review sheets',
      'Feedback notes flagging dialect or phrasing edge cases',
    ],
    useCases: [
      'Transcribing authorised educational videos with accurate punctuation',
      'Checking whether an AI assistant sounds natural in regional languages',
      'Preparing multilingual question-and-answer pairs for evaluation',
    ],
    qualityConsiderations: [
      'Native or fluent speakers should review nuance—literal word swaps often sound awkward.',
      'Code-switching (mixing two languages in one sentence) needs clear transcription rules.',
      'Formatting standards for dates, numbers, and names should be agreed upfront.',
    ],
    relatedSlugs: ['human-intelligence', 'ai-evaluation-quality', 'ai-data-intelligence'],
  },
  {
    slug: 'data-engineering-operations',
    number: '05',
    name: 'Data Engineering & Operations',
    shortTagline: 'Organised pipelines, quality control, and dependable project coordination.',
    icon: 'layers',
    status: 'In development',
    simpleExplanation:
      'Even great people need clear systems to work together smoothly. Data Engineering & Operations organises how files move from start to finish—preparing formats, tracking quality checks, coordinating steps, and delivering neat final datasets.',
    businessProblem:
      'Without organised workflows, AI data projects get bogged down in mismatched spreadsheets, lost file versions, unclear review status, and delayed hand-offs.',
    services: [
      {
        name: 'Data preparation pipelines',
        explanation: 'Repeatable steps that clean, check, and format incoming files consistently.',
        status: 'Planned',
      },
      {
        name: 'Data transformation',
        explanation: 'Converting data between structured formats so downstream AI tools can load it cleanly.',
        status: 'In development',
      },
      {
        name: 'Dataset organisation',
        explanation: 'Grouping files with clear naming, version notes, and folder structures.',
        status: 'In development',
      },
      {
        name: 'Quality control',
        explanation: 'Checking batches systematically to spot missing fields, format errors, or drift.',
        status: 'In development',
      },
      {
        name: 'Workflow management',
        explanation: 'Coordinating how tasks move between preparation, human review, and final checks.',
        status: 'In development',
      },
      {
        name: 'Data delivery',
        explanation: 'Packaging approved files in agreed formats with simple documentation.',
        status: 'In development',
      },
      {
        name: 'Project coordination',
        explanation: 'Keeping requirements, questions, and milestones clear across teams.',
        status: 'In development',
      },
      {
        name: 'Operational reporting',
        explanation: 'Sharing clear status summaries of progress, open questions, and review outcomes.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Map file flow & schema', detail: 'Agree on expected input formats, output fields, and naming rules.' },
      { step: '02', title: 'Prepare & structure batches', detail: 'Clean incoming records and split work into clear, reviewable batches.' },
      { step: '03', title: 'Track review & QA', detail: 'Monitor completion, flag unclear items, and verify format checks pass.' },
      { step: '04', title: 'Package & document', detail: 'Deliver versioned dataset bundles with simple hand-off documentation.' },
    ],
    deliverables: [
      'Cleanly formatted, versioned dataset packages',
      'Data schema and field-definition documentation',
      'Batch quality-check summary notes',
      'Clear project coordination and hand-off checklist',
    ],
    useCases: [
      'Turning scattered raw documents into one consistent JSON structure',
      'Managing multi-stage annotation and review batches cleanly',
      'Checking every exported file for missing tags before model training',
    ],
    qualityConsiderations: [
      'Every exported batch should carry a version label so teams can trace updates.',
      'Automated schema checks help catch typos and missing fields before human review.',
      'Clear escalation paths keep ambiguous items from holding up whole batches.',
    ],
    relatedSlugs: ['ai-data-intelligence', 'ai-evaluation-quality', 'ai-agent-multimodal-intelligence'],
  },
  {
    slug: 'ai-agent-multimodal-intelligence',
    number: '06',
    name: 'AI Agent & Multimodal Intelligence',
    shortTagline: 'Helping AI understand images, video, audio, and timed real-world events.',
    icon: 'eye',
    status: 'Planned',
    simpleExplanation:
      'People do not only read text—we look at pictures, watch videos, listen to sounds, and follow actions over time. Multimodal Intelligence prepares visual, audio, and video examples so AI systems can learn to recognise objects, scenes, and events step by step.',
    businessProblem:
      'Vision, audio, and agent systems fail when training examples lack accurate labels for where objects appear, how they move across frames, or when events start and end.',
    importantNote:
      'This module represents planned and developing capability areas. Specific multimodal services should be confirmed during project scoping rather than assumed as live offerings.',
    services: [
      {
        name: 'Image understanding',
        explanation: 'Labelling what objects, scenes, text, or relationships appear inside still photographs.',
        status: 'In development',
      },
      {
        name: 'Video understanding',
        explanation: 'Describing actions, scenes, and important moments unfolding across video clips.',
        status: 'Planned',
      },
      {
        name: 'Audio understanding',
        explanation: 'Identifying speech, background sounds, tone, or specific audio cues.',
        status: 'Planned',
      },
      {
        name: 'Multimodal datasets',
        explanation: 'Combining text, image, audio, or video together into one linked example.',
        status: 'Planned',
      },
      {
        name: 'Object detection annotation',
        explanation: 'Marking each relevant item in an image and naming what category it belongs to.',
        status: 'In development',
      },
      {
        name: 'Bounding boxes',
        explanation: 'Drawing a neat rectangle around an object so an AI can learn its exact position.',
        status: 'In development',
      },
      {
        name: 'Image segmentation',
        explanation: 'Tracing the exact outline of an object, pixel by pixel, instead of just a box.',
        status: 'Planned',
      },
      {
        name: 'Video segmentation',
        explanation: 'Video segmentation means dividing a long video into smaller parts so an AI system can understand what happens in each part.',
        status: 'Planned',
      },
      {
        name: 'Object tracking',
        explanation: 'Following the same moving object from frame to frame across a video clip.',
        status: 'Planned',
      },
      {
        name: 'Temporal annotation',
        explanation: 'Marking the exact start time and end time when an action or event happens.',
        status: 'Planned',
      },
    ],
    workflow: [
      { step: '01', title: 'Confirm rights & format', detail: 'Verify permission to process media and agree on frame rate and labels.' },
      { step: '02', title: 'Split scenes & timeline', detail: 'Break long clips into clear segments and note key time boundaries.' },
      { step: '03', title: 'Annotate & track objects', detail: 'Draw bounding boxes, outlines, or track moving items across frames.' },
      { step: '04', title: 'Review & structure export', detail: 'Check frame alignment and export structured timeline JSON records.' },
    ],
    deliverables: [
      'Structured image or video annotation files (e.g., bounding-box coordinates)',
      'Scene-boundary and timestamp logs for temporal events',
      'Object-tracking IDs linking the same item across consecutive frames',
      'Reviewed sample frames with clear annotation documentation',
    ],
    useCases: [
      'Helping a visual model locate everyday items inside authorised photos',
      'Dividing long instructional videos into labelled step-by-step chapters',
      'Linking spoken narration timestamps with on-screen events',
    ],
    qualityConsiderations: [
      'Bounding boxes should fit tightly around objects without cutting off key parts.',
      'Tracking IDs should stay consistent even if an object briefly passes behind something else.',
      'Media files must be rights-cleared and checked for privacy concerns before labelling.',
    ],
    relatedSlugs: ['ai-data-intelligence', 'language-intelligence', 'data-engineering-operations'],
  },
];

export interface ConnectedStage {
  number: string;
  title: string;
  shortDesc: string;
  detail: string;
  relatedSlugs: string[];
}

export const CONNECTED_WORKFLOW_STAGES: ConnectedStage[] = [
  {
    number: '01',
    title: 'Data Sourcing',
    shortDesc: 'Identify useful, lawful input data.',
    detail:
      'Every project begins by identifying what text, audio, image, or video examples are needed to address the task responsibly.',
    relatedSlugs: ['ai-data-intelligence'],
  },
  {
    number: '02',
    title: 'Rights & Permission Check',
    shortDesc: 'Verify ownership and usage terms.',
    detail:
      'Confirm that files have appropriate ownership, consent, and written permission for the intended AI purpose before any work begins.',
    relatedSlugs: ['ai-data-intelligence'],
  },
  {
    number: '03',
    title: 'Data Preparation',
    shortDesc: 'Clean, organise, and format files.',
    detail:
      'Remove duplicates, fix broken formatting, split long media if needed, and arrange files into clean working batches.',
    relatedSlugs: ['data-engineering-operations', 'ai-data-intelligence'],
  },
  {
    number: '04',
    title: 'Human Annotation',
    shortDesc: 'Apply careful human labels & context.',
    detail:
      'Trained people add tags, transcripts, bounding boxes, translations, or explanations following clear written guidelines.',
    relatedSlugs: ['human-intelligence', 'language-intelligence', 'ai-agent-multimodal-intelligence'],
  },
  {
    number: '05',
    title: 'AI Evaluation',
    shortDesc: 'Test model outputs against rubrics.',
    detail:
      'Review AI answers on realistic prompts, score accuracy and safety, and log recurring patterns where the system struggles.',
    relatedSlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    number: '06',
    title: 'Quality Review',
    shortDesc: 'Check samples for accuracy & consistency.',
    detail:
      'A second review layer inspects work, resolves ambiguous edge cases, and ensures guidelines were applied consistently.',
    relatedSlugs: ['ai-evaluation-quality', 'human-intelligence'],
  },
  {
    number: '07',
    title: 'Dataset Delivery',
    shortDesc: 'Package clean, versioned outputs.',
    detail:
      'Export approved datasets in agreed structured formats with clear documentation, version labels, and summary notes.',
    relatedSlugs: ['data-engineering-operations'],
  },
  {
    number: '08',
    title: 'Continuous Improvement',
    shortDesc: 'Refine rules & data over time.',
    detail:
      'Use lessons learned from real errors and reviewer feedback to clarify instructions and strengthen the next iteration.',
    relatedSlugs: ['ai-evaluation-quality', 'data-engineering-operations'],
  },
];

export interface VideoExampleStep {
  step: number;
  code: string;
  title: string;
  explanation: string;
  outputLabel: string;
  visualType:
    | 'receive'
    | 'scenes'
    | 'transcript'
    | 'identify'
    | 'boxes'
    | 'track'
    | 'review'
    | 'export';
}

export const VIDEO_ANNOTATION_STEPS: VideoExampleStep[] = [
  {
    step: 1,
    code: '01',
    title: 'Receive an authorised video',
    explanation:
      'Start with a video clip that has confirmed permission to be processed. Record its source, length, and allowed usage before opening it for annotation.',
    outputLabel: 'Verified source record · Rights confirmed',
    visualType: 'receive',
  },
  {
    step: 2,
    code: '02',
    title: 'Divide the video into relevant scenes',
    explanation:
      'Break a longer video into smaller, clear parts (like "scene A: street crossing" and "scene B: turning corner") so each moment can be understood separately.',
    outputLabel: 'Scene markers: 00:00–00:12, 00:12–00:26',
    visualType: 'scenes',
  },
  {
    step: 3,
    code: '03',
    title: 'Transcribe speech when required',
    explanation:
      'If people talk in the video, write down what is said and match each line to the right moment on the timeline.',
    outputLabel: 'Time-aligned transcript lines',
    visualType: 'transcript',
  },
  {
    step: 4,
    code: '04',
    title: 'Identify objects',
    explanation:
      'Look closely at the frames and list the objects that matter for the project—for example, a bicycle, a pedestrian, or a traffic sign.',
    outputLabel: 'Object categories: bicycle, pedestrian, sign',
    visualType: 'identify',
  },
  {
    step: 5,
    code: '05',
    title: 'Draw bounding boxes around relevant objects',
    explanation:
      'Draw a neat rectangle tightly around each chosen object so a computer can learn exactly where that object sits inside the picture.',
    outputLabel: 'Box coordinates (x, y, width, height)',
    visualType: 'boxes',
  },
  {
    step: 6,
    code: '06',
    title: 'Track objects across video frames',
    explanation:
      'Give each moving object one lasting ID number so the AI understands that the bicycle in frame 1 is the exact same bicycle moving in frame 20.',
    outputLabel: 'Persistent track IDs: Bike #1, Person #2',
    visualType: 'track',
  },
  {
    step: 7,
    code: '07',
    title: 'Review annotations for quality',
    explanation:
      'A reviewer replays the annotated clip to check that boxes fit neatly, track IDs stay consistent, transcripts match speech, and nothing important was missed.',
    outputLabel: 'Quality checklist signed off',
    visualType: 'review',
  },
  {
    step: 8,
    code: '08',
    title: 'Prepare the structured dataset for delivery',
    explanation:
      'Export the finished scenes, transcripts, boxes, and tracking IDs in one clean structured file with simple documentation explaining every label.',
    outputLabel: 'Clean structured JSON + README guide',
    visualType: 'export',
  },
];

export function getCapabilityBySlug(slug: string): CapabilityModule | undefined {
  return CAPABILITY_MODULES.find((item) => item.slug === slug);
}
