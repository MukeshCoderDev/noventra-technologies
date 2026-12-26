export type SlideTheme =
  | 'azure-light'
  | 'emerald-light'
  | 'editorial-cream'
  | 'ops-dark'
  | 'ecosystem-dark'
  | 'agent-cream';

export type CapabilityIconName =
  | 'grid'
  | 'users'
  | 'shield'
  | 'layers'
  | 'message'
  | 'bot'
  | 'database'
  | 'settings'
  | 'cpu'
  | 'globe'
  | 'eye'
  | 'mic'
  | 'wrench'
  | 'monitor-check'
  | 'file-text';

export interface StripItem {
  label: string;
  icon: CapabilityIconName;
  href: string;
  filterCategory?: 'all' | 'data' | 'evaluation' | 'operations';
}

export interface HeroSlide {
  id: string;
  order: number;
  label: string;
  theme: SlideTheme;
  isDark: boolean;
  kicker: string;
  headlineLead: string;
  headlineLine2Lead?: string;
  headlineAccent: string;
  headlineEnd?: string;
  description: string;
  primaryCta: {
    label: string;
    action: 'scroll' | 'story';
    target: string;
  };
  secondaryCta: {
    label: string;
    action: 'scroll' | 'story';
    target: string;
    hasPlayIcon?: boolean;
  };
  imageSrc?: string;
  imageAlt?: string;
  imageMaskClass?: string;
  visualType: 'photo' | 'operations-diagram' | 'agent-diagram';
  bottomBarVariant:
    | 'floating-white'
    | 'clean-light'
    | 'ivory-pillars'
    | 'dark-pipeline'
    | 'floating-dark'
    | 'ivory-multimodal';
  bottomItems: StripItem[];
}

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'company-vision',
    order: 1,
    label: 'Our Identity',
    theme: 'azure-light',
    isDark: false,
    kicker: 'Human intelligence powering better AI.',
    headlineLead: 'Human Intelligence.',
    headlineLine2Lead: 'Better Artificial',
    headlineAccent: 'Intelligence',
    headlineEnd: '.',
    description:
      'An AI-native Data & Intelligence Operations company combining authorised data, skilled people, and intelligent workflows to help teams build better AI.',
    primaryCta: {
      label: 'Explore Noventra',
      action: 'scroll',
      target: '#ecosystem',
    },
    secondaryCta: {
      label: 'Talk to Our Team',
      action: 'scroll',
      target: '#contact',
    },
    imageSrc: '/assets/noventra/slide1-team.png',
    imageAlt:
      'Four Noventra AI leaders collaborating around a laptop and tablet in a sunlit modern office with a subtle frosted world globe behind them',
    imageMaskClass: 'hero-mask-light',
    visualType: 'photo',
    bottomBarVariant: 'floating-white',
    bottomItems: [
      { label: 'AI Data Intelligence', icon: 'grid', href: '#capabilities', filterCategory: 'data' },
      { label: 'Human Intelligence', icon: 'users', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Evaluation', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Data Engineering & Operations', icon: 'layers', href: '#capabilities', filterCategory: 'operations' },
      { label: 'Language Intelligence', icon: 'message', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Agent & Multimodal Intelligence', icon: 'bot', href: '#capabilities', filterCategory: 'evaluation' },
    ],
  },
  {
    id: 'building-tomorrow',
    order: 2,
    label: 'Data Intelligence',
    theme: 'emerald-light',
    isDark: false,
    kicker: 'Data Intelligence.',
    headlineLead: 'Every Great AI System',
    headlineLine2Lead: 'Needs Great',
    headlineAccent: 'Data',
    headlineEnd: '.',
    description:
      'From images and videos to speech and text, we help AI companies collect, prepare and organise the data their systems need.',
    primaryCta: {
      label: 'Explore Data Intelligence',
      action: 'scroll',
      target: '#capabilities',
    },
    secondaryCta: {
      label: 'Discuss Your Project',
      action: 'scroll',
      target: '#contact',
    },
    imageSrc: '/assets/noventra/slide2-team.png',
    imageAlt:
      'Three Noventra AI researchers collaborating around a laptop and glass tablet in a sunlit modern studio with a subtle frosted world globe behind them',
    imageMaskClass: 'hero-mask-soft-left',
    visualType: 'photo',
    bottomBarVariant: 'clean-light',
    bottomItems: [
      { label: 'High-Quality Data', icon: 'database', href: '#capabilities', filterCategory: 'data' },
      { label: 'Human Intelligence', icon: 'users', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Evaluation', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Advanced Technology', icon: 'cpu', href: '#niop-platform', filterCategory: 'operations' },
    ],
  },
  {
    id: 'human-intelligence',
    order: 3,
    label: 'Human Intelligence',
    theme: 'editorial-cream',
    isDark: false,
    kicker: 'Human Intelligence.',
    headlineLead: 'People Bring Intelligence',
    headlineLine2Lead: 'That Machines',
    headlineAccent: 'Need',
    headlineEnd: '.',
    description:
      'We connect AI projects with skilled professionals, language specialists, researchers and subject experts who bring valuable human knowledge.',
    primaryCta: {
      label: 'Explore Human Intelligence',
      action: 'scroll',
      target: '#capabilities',
    },
    secondaryCta: {
      label: 'Work With Us',
      action: 'scroll',
      target: '#contact',
    },
    imageSrc: '/assets/noventra/slide3-team.png',
    imageAlt:
      'Three Noventra domain experts collaborating over a laptop with a Noventra mug and subtle frosted world globe behind them',
    imageMaskClass: 'hero-mask-soft-left',
    visualType: 'photo',
    bottomBarVariant: 'ivory-pillars',
    bottomItems: [
      { label: 'Data', icon: 'database', href: '#capabilities', filterCategory: 'data' },
      { label: 'People', icon: 'users', href: '#capabilities', filterCategory: 'data' },
      { label: 'Evaluation', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Operations', icon: 'settings', href: '#niop-platform', filterCategory: 'operations' },
    ],
  },
  {
    id: 'connected-operations',
    order: 4,
    label: 'AI Evaluation & Quality',
    theme: 'ops-dark',
    isDark: false,
    kicker: 'AI EVALUATION & QUALITY',
    headlineLead: "Don't Just Build AI.",
    headlineLine2Lead: 'Know How Well',
    headlineAccent: 'It Works',
    headlineEnd: '.',
    description:
      'We test AI systems, review their answers and find mistakes so companies can understand what works and what needs to improve.',
    primaryCta: {
      label: 'Explore AI Evaluation',
      action: 'scroll',
      target: '#capabilities',
    },
    secondaryCta: {
      label: 'Start a Conversation',
      action: 'scroll',
      target: '#contact',
    },
    visualType: 'operations-diagram',
    bottomBarVariant: 'dark-pipeline',
    bottomItems: [
      { label: 'AI Testing', icon: 'monitor-check', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Human Review', icon: 'users', href: '#capabilities', filterCategory: 'data' },
      { label: 'Quality Assessment', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Evaluation Reports', icon: 'file-text', href: '#capabilities', filterCategory: 'evaluation' },
    ],
  },
  {
    id: 'global-ecosystem',
    order: 5,
    label: 'Connected Intelligence Operations',
    theme: 'ecosystem-dark',
    isDark: false,
    kicker: 'Connected Intelligence Operations.',
    headlineLead: 'All the Right Intelligence.',
    headlineLine2Lead: 'Working',
    headlineAccent: 'Together',
    headlineEnd: '.',
    description:
      'Our AI-native operating direction connects data sourcing, human expertise, quality evaluation, and workflow coordination inside one organised ecosystem.',
    primaryCta: {
      label: 'Explore Our Ecosystem',
      action: 'scroll',
      target: '#ecosystem',
    },
    secondaryCta: {
      label: 'Discover NIOP',
      action: 'scroll',
      target: '#niop-platform',
    },
    imageSrc: '/assets/noventra/slide5-team.png',
    imageAlt:
      'Four Noventra AI specialists collaborating around a laptop in a bright warm office with a subtle frosted world globe behind them',
    imageMaskClass: 'hero-mask-dark',
    visualType: 'photo',
    bottomBarVariant: 'floating-dark',
    bottomItems: [
      { label: 'AI Data Intelligence', icon: 'cpu', href: '#capabilities', filterCategory: 'data' },
      { label: 'Human Intelligence', icon: 'users', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Evaluation', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Data Engineering & Operations', icon: 'layers', href: '#capabilities', filterCategory: 'operations' },
      { label: 'Language Intelligence', icon: 'message', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Agent & Multimodal Intelligence', icon: 'bot', href: '#capabilities', filterCategory: 'evaluation' },
    ],
  },
  {
    id: 'agent-multimodal',
    order: 6,
    label: 'Agent & Multimodal Intelligence',
    theme: 'agent-cream',
    isDark: false,
    kicker: 'Agent & Multimodal Intelligence.',
    headlineLead: 'Teach AI to Understand',
    headlineLine2Lead: 'the World and',
    headlineAccent: 'Take Action',
    headlineEnd: '.',
    description:
      'We help AI systems learn from images, video, audio and real-world tasks, so they can understand information and perform useful actions.',
    primaryCta: {
      label: 'Explore Agent Intelligence',
      action: 'scroll',
      target: '#capabilities',
    },
    secondaryCta: {
      label: 'Discuss a Project',
      action: 'scroll',
      target: '#contact',
    },
    visualType: 'agent-diagram',
    bottomBarVariant: 'ivory-multimodal',
    bottomItems: [
      { label: 'Visual Data', icon: 'eye', href: '#capabilities', filterCategory: 'data' },
      { label: 'Speech Intelligence', icon: 'mic', href: '#capabilities', filterCategory: 'data' },
      { label: 'AI Agent Training', icon: 'bot', href: '#capabilities', filterCategory: 'evaluation' },
      { label: 'Tool-Use Data', icon: 'wrench', href: '#capabilities', filterCategory: 'operations' },
      { label: 'Task Verification', icon: 'shield', href: '#capabilities', filterCategory: 'evaluation' },
    ],
  },
];

export interface NavItem {
  label: string;
  href: string;
  children?: { label: string; description: string; href: string }[];
}

export const NAV_ITEMS: NavItem[] = [
  {
    label: 'Ecosystem',
    href: '#/ecosystem',
    children: [
      { label: 'Global AI Ecosystem', description: 'Connected capabilities, diagram & walkthrough', href: '#/ecosystem' },
      { label: 'Noventra Intelligence', description: 'Public assistant & future employee platform', href: '#/intelligence' },
      { label: 'Homepage Overview', description: 'Quick summary section on the homepage', href: '#ecosystem' },
      { label: 'AI-Native Model', description: 'Operating principles & illustrative example', href: '#impact' },
    ],
  },
  {
    label: 'Capabilities',
    href: '#/capabilities',
    children: [
      { label: 'All Capabilities', description: 'Directory, workflow & video example', href: '#/capabilities' },
      { label: 'AI Data Intelligence', description: 'Sourcing, licensing, curation & labelling', href: '#/capabilities/ai-data-intelligence' },
      { label: 'Human Intelligence', description: 'Annotation, review & feedback workflows', href: '#/capabilities/human-intelligence' },
      { label: 'AI Evaluation & Quality', description: 'Testing, rubric scoring & error analysis', href: '#/capabilities/ai-evaluation-quality' },
      { label: 'Language Intelligence', description: 'Transcription, translation & multilingual QA', href: '#/capabilities/language-intelligence' },
      { label: 'Data Engineering & Operations', description: 'Pipelines, QA control & delivery', href: '#/capabilities/data-engineering-operations' },
      { label: 'Agent & Multimodal Intelligence', description: 'Vision, video, audio & tracking data', href: '#/capabilities/ai-agent-multimodal-intelligence' },
    ],
  },
  {
    label: 'Solutions',
    href: '#/solutions',
    children: [
      { label: 'All Solutions & Use Cases', description: 'Challenge explorer, industries & workflows', href: '#/solutions' },
      { label: 'Image Data Annotation', description: 'Classification, boxes, polygons & segmentation', href: '#/solutions/image-data-annotation' },
      { label: 'Video Data Intelligence', description: 'Scenes, frame labelling & object tracking', href: '#/solutions/video-data-intelligence' },
      { label: 'Audio & Speech Data', description: 'Transcription, segmentation & speech review', href: '#/solutions/audio-speech-data' },
      { label: 'Language & Multilingual', description: 'Translation, annotation & regional nuance', href: '#/solutions/language-multilingual-intelligence' },
      { label: 'AI Evaluation & Feedback', description: 'Rubric scoring, review & error reports', href: '#/solutions/ai-evaluation-human-feedback' },
      { label: 'Dataset Prep & Operations', description: 'Cleaning, rights review & delivery', href: '#/solutions/dataset-preparation-operations' },
    ],
  },
  {
    label: 'NIOP Platform',
    href: '#/niop',
  },
  {
    label: 'How We Work',
    href: '#/how-we-work',
    children: [
      { label: '8-Step Process', description: 'Interactive walkthrough from scoping to handover', href: '#/how-we-work' },
      { label: 'Homepage Summary', description: 'Delivery lifecycle section on the homepage', href: '#how-we-work' },
      { label: 'Illustrative Example', description: 'End-to-end voice AI speech scenario', href: '#impact' },
    ],
  },
  {
    label: 'Insights',
    href: '#/insights',
    children: [
      { label: 'Insights, Research & Media', description: 'Explore educational briefs, articles & videos', href: '#/insights' },
      { label: 'Why High-Quality Data Matters', description: 'Demo research brief on AI data quality', href: '#/insights/articles/why-high-quality-data-matters-for-ai' },
      { label: 'Video Annotation Primer', description: 'Demo brief on scenes & object tracking', href: '#/insights/articles/video-annotation-and-temporal-data-guide' },
      { label: 'Media & Video Library', description: 'Placeholder video slots ready for playback', href: '#/insights/videos/explaining-ai-data-workflows' },
    ],
  },
  {
    label: 'Company',
    href: '#/company',
    children: [
      { label: 'About Noventra', description: 'Mission, vision, philosophy & principles', href: '#/company' },
      { label: 'Careers', description: 'Join our global team and talent community', href: '#/careers' },
      { label: 'Talk to Our Team', description: 'Scope a pilot or project enquiry', href: '#/contact' },
    ],
  },
];

export interface CapabilityCard {
  id: string;
  number: string;
  category: 'data' | 'evaluation' | 'operations';
  title: string;
  description: string;
  highlights: string[];
  span?: 'wide' | 'normal';
  href: string;
}

/**
 * Five official business pillars for the AI-native Data & Intelligence Operations model.
 */
export const CAPABILITY_CARDS: CapabilityCard[] = [
  {
    id: 'ai-data-sourcing-licensing',
    number: '01',
    category: 'data',
    title: 'AI Data Sourcing & Licensing',
    description:
      'Creator and supplier relationships focused on data ownership, provenance, consent, written permissions, and verified usage rights before dataset preparation.',
    highlights: ['Ownership & provenance', 'Consent & permissions', 'Verified licensing'],
    span: 'wide',
    href: '#/capabilities/ai-data-intelligence',
  },
  {
    id: 'human-intelligence-expert-networks',
    number: '02',
    category: 'data',
    title: 'Human Intelligence & Expert Networks',
    description:
      'Coordinating native language contributors, subject-matter reviewers, and human feedback where lived context and careful judgment matter.',
    highlights: ['Native speakers', 'Domain review', 'Human feedback'],
    href: '#/capabilities/human-intelligence',
  },
  {
    id: 'data-annotation-engineering',
    number: '03',
    category: 'operations',
    title: 'Data Annotation & Engineering',
    description:
      'Image and video annotation, bounding boxes, segmentation, object tracking, audio transcription, multilingual preparation, and structured validation.',
    highlights: ['Image, video & audio', 'Multilingual prep', 'Data validation'],
    href: '#/capabilities/ai-agent-multimodal-intelligence',
  },
  {
    id: 'ai-evaluation-model-intelligence',
    number: '04',
    category: 'evaluation',
    title: 'AI Evaluation & Model Intelligence',
    description:
      'Human-in-the-loop output review, response assessment, rubric-based quality scoring, structured error analysis, and actionable feedback.',
    highlights: ['Rubric scoring', 'Error analysis', 'Human oversight'],
    href: '#/capabilities/ai-evaluation-quality',
  },
  {
    id: 'managed-ai-data-operations',
    number: '05',
    category: 'operations',
    title: 'Managed AI Data Operations',
    description:
      'End-to-end project coordination across contributors, quality control, delivery reporting, and repeat workflows—managing the complete requirement.',
    highlights: ['End-to-end coordination', 'Quality control', 'Delivery reporting'],
    href: '#/capabilities/data-engineering-operations',
  },
];

export const CUSTOMER_LIFECYCLE_STEPS = [
  {
    id: 'share-requirements',
    number: '01',
    title: 'Share Requirements',
    summary: 'Outline your AI data, language, annotation, or evaluation goals clearly.',
    detail:
      'Every project begins with a focused discovery conversation around the modality, language, quality criteria, and intended use of the data or evaluation work.',
    deliverables: ['Requirement brief', 'Target modality & scope', 'Readiness check'],
  },
  {
    id: 'confirm-sourcing-people',
    number: '02',
    title: 'Confirm Sourcing & People',
    summary: 'Align suitable data sources, native contributors, or domain reviewers to the brief.',
    detail:
      'Scope the right combination of lawful source material and human expertise for the language, context, and complexity required before execution begins.',
    deliverables: ['Source plan', 'Contributor approach', 'Clear guidelines'],
  },
  {
    id: 'verify-rights',
    number: '03',
    title: 'Verify Rights & Permissions',
    summary: 'Confirm ownership, provenance, consent, and written permissions upfront.',
    detail:
      'No data enters preparation unless usage rights, contractual permissions, and privacy handling expectations are documented for the intended AI purpose.',
    deliverables: ['Permission record', 'Usage scope notes', 'Handling checklist'],
  },
  {
    id: 'prepare-annotate',
    number: '04',
    title: 'Prepare & Annotate Data',
    summary: 'Execute structured preparation, labelling, and guideline-driven processing.',
    detail:
      'Organised workflows pair human judgment with practical AI-assisted preparation so datasets are structured consistently around agreed project criteria.',
    deliverables: ['Structured datasets', 'Guideline records', 'Edge-case log'],
  },
  {
    id: 'review-evaluate',
    number: '05',
    title: 'Review & Evaluate Quality',
    summary: 'Run human quality review and structured evaluation against agreed checks.',
    detail:
      'Careful review identifies errors, ambiguity, and nuanced edge cases before handover so deliverables stay clear, consistent, and traceable.',
    deliverables: ['Quality-checked files', 'Review summary', 'Issue notes'],
  },
  {
    id: 'deliver-iterate',
    number: '06',
    title: 'Deliver & Iterate',
    summary: 'Provide documented handover and fold feedback into future data cycles.',
    detail:
      'AI systems evolve continuously. Feedback from each delivery clarifies guidelines and informs future sourcing, annotation, or evaluation needs.',
    deliverables: ['Documented handover', 'Versioned README', 'Feedback review'],
  },
];

export const PUBLIC_STRUCTURE_HIGHLIGHTS = [
  { value: '05', label: 'Core service pillars across sourcing, people, annotation, evaluation, and operations' },
  { value: '06', label: 'Structured project steps from initial requirements through documented handover' },
  { value: '04', label: 'Core data modalities spanning text, image, audio, and video workflows' },
  { value: '01', label: 'Coordinated approach designed to manage the complete AI data requirement' },
];

export const AI_NATIVE_SUMMARY_POINTS = [
  {
    title: 'What AI-native means here',
    description:
      'Using AI-assisted research, workflow preparation, structured quality checks, and organised knowledge systems to support disciplined human-led operations.',
  },
  {
    title: 'What AI-native does not mean',
    description:
      'It does not mean removing humans, automating everything, claiming live internal infrastructure that is not yet built, or exaggerating proprietary software.',
  },
];

export const ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE = {
  label: 'Illustrative Example — Not a Completed Customer Project',
  domain: 'Voice AI Product · Germany · Nepali-Language Speech',
  headline:
    'Coordinating an end-to-end Nepali speech dataset request rather than supplying isolated tasks.',
  summary:
    'Hypothetical scenario: a company in Germany building a voice AI product needs authorised Nepali-language speech recordings, native Nepali speakers, accurate transcripts, human quality reviewers, and consistent delivery reporting.',
  steps: [
    'Scope voice product goals, dialect expectations, audio specs, and timeline',
    'Confirm speaker consent, recording ownership, and permitted AI usage rights',
    'Coordinate native Nepali speakers to contribute authorised recordings',
    'Transcribe speech accurately with rules for pauses and mixed-language phrasing',
    'Run human quality review checking audio clarity and transcript accuracy',
    'Package validated audio-transcript pairs with clear documentation',
    'Share structured delivery reporting and capture feedback for future batches',
  ],
  note: 'This example illustrates how Noventra plans to manage a complete requirement end to end. It is not an active client engagement or completed case study.',
};
