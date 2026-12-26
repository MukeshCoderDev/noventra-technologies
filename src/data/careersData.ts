export type WorkArrangement = 'Remote' | 'Hybrid' | 'On-site';
export type EmploymentType = 'Full-time' | 'Part-time' | 'Contract' | 'Internship';
export type ExperienceLevel = 'Entry level' | 'Mid level' | 'Senior' | 'Lead / Specialist';

export type CareerDepartment =
  | 'Data Operations'
  | 'AI Evaluation'
  | 'Language Intelligence'
  | 'Engineering & Technology'
  | 'Research & Specialist Expertise'
  | 'Business & Operations';

export interface JobPosition {
  id: string;
  referenceId: string;
  title: string;
  department: CareerDepartment;
  location: string;
  workArrangement: WorkArrangement;
  employmentType: EmploymentType;
  experienceLevel: ExperienceLevel;
  shortDescription: string;
  overview: string;
  responsibilities: string[];
  requiredSkills: string[];
  preferredQualifications: string[];
  experienceRequirements: string[];
  askWorkAuthorisation?: boolean;
  publishedAt?: string;
}

/**
 * Central recruitment directory configuration.
 * Add, edit, publish, or remove verified roles here without rewriting any UI components.
 * Kept strictly empty until Noventra confirms active published vacancies.
 */
export const OPEN_POSITIONS: JobPosition[] = [];

export const CAREERS_DEPARTMENTS: CareerDepartment[] = [
  'Data Operations',
  'AI Evaluation',
  'Language Intelligence',
  'Engineering & Technology',
  'Research & Specialist Expertise',
  'Business & Operations',
];

export const WORK_ARRANGEMENTS: WorkArrangement[] = ['Remote', 'Hybrid', 'On-site'];
export const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-time',
  'Part-time',
  'Contract',
  'Internship',
];
export const EXPERIENCE_LEVELS: ExperienceLevel[] = [
  'Entry level',
  'Mid level',
  'Senior',
  'Lead / Specialist',
];

export interface WhyNoventraCard {
  number: string;
  title: string;
  description: string;
  icon: 'compass' | 'book' | 'globe' | 'award';
}

export const WHY_NOVENTRA_CARDS: WhyNoventraCard[] = [
  {
    number: '01',
    title: 'Build Something Meaningful',
    description:
      'Contribute to work that supports the development and improvement of AI systems.',
    icon: 'compass',
  },
  {
    number: '02',
    title: 'Learn and Grow',
    description:
      'Develop your skills by working with people across technology, data, research and operations.',
    icon: 'book',
  },
  {
    number: '03',
    title: 'Work Across Borders',
    description:
      'Collaborate with talented people and teams across different locations and cultures.',
    icon: 'globe',
  },
  {
    number: '04',
    title: 'Make Your Work Matter',
    description:
      'Bring your knowledge, ideas and experience to projects where careful work makes a difference.',
    icon: 'award',
  },
];

export interface CareerArea {
  department: CareerDepartment;
  number: string;
  summary: string;
  icon: 'database' | 'shield' | 'message' | 'cpu' | 'sparkles' | 'layers';
  roles: string[];
}

export const CAREER_AREAS: CareerArea[] = [
  {
    department: 'Data Operations',
    number: '01',
    summary: 'Structured datasets, careful annotation, and dependable quality workflows.',
    icon: 'database',
    roles: [
      'Data Annotators',
      'Image and Video Annotators',
      'Audio Annotators',
      'Transcription Specialists',
      'Data Quality Analysts',
      'Dataset Preparation Specialists',
    ],
  },
  {
    department: 'AI Evaluation',
    number: '02',
    summary: 'Thoughtful human review helping measure accuracy, safety, and reliability.',
    icon: 'shield',
    roles: [
      'AI Response Evaluators',
      'Human Feedback Specialists',
      'Model Evaluation Analysts',
      'AI Quality Reviewers',
      'Subject Matter Experts',
      'Research Analysts',
    ],
  },
  {
    department: 'Language Intelligence',
    number: '03',
    summary: 'Regional nuance, multilingual understanding, and clear human expression.',
    icon: 'message',
    roles: [
      'Language Specialists',
      'Translators',
      'Transcription Specialists',
      'Speech Data Contributors',
      'Regional Language Experts',
    ],
  },
  {
    department: 'Engineering & Technology',
    number: '04',
    summary: 'Systems, pipelines, and tools connecting human insight with AI workflows.',
    icon: 'cpu',
    roles: [
      'Software Engineers',
      'Python Developers',
      'AI and ML Engineers',
      'Data Engineers',
      'Platform Engineers',
      'Frontend and Backend Developers',
    ],
  },
  {
    department: 'Research & Specialist Expertise',
    number: '05',
    summary: 'Deep domain perspective across reasoning, vision, robotics, and multimodal work.',
    icon: 'sparkles',
    roles: [
      'AI Researchers',
      'Data Researchers',
      'Domain Experts',
      'Computer Vision Specialists',
      'Robotics and Multimodal Specialists',
    ],
  },
  {
    department: 'Business & Operations',
    number: '06',
    summary: 'Coordinating people, quality standards, partnerships, and global delivery.',
    icon: 'layers',
    roles: [
      'Project Managers',
      'Operations Specialists',
      'Quality Managers',
      'Talent Acquisition Specialists',
      'Business Development Specialists',
      'Client Operations Specialists',
    ],
  },
];

export interface HiringStep {
  step: string;
  label: string;
  title: string;
  description: string;
}

export const HIRING_STEPS: HiringStep[] = [
  {
    step: '01',
    label: 'Step 1',
    title: 'Explore',
    description: 'Find an opportunity that matches your interests and skills.',
  },
  {
    step: '02',
    label: 'Step 2',
    title: 'Apply',
    description: 'Submit your application and share your experience.',
  },
  {
    step: '03',
    label: 'Step 3',
    title: 'Application Review',
    description: 'Our recruitment team reviews your application against the role requirements.',
  },
  {
    step: '04',
    label: 'Step 4',
    title: 'Skill Assessment',
    description: 'Depending on the role, we may ask you to complete a practical task or assessment.',
  },
  {
    step: '05',
    label: 'Step 5',
    title: 'Conversation',
    description: 'Meet the relevant team members and discuss your experience, ideas and the role.',
  },
  {
    step: '06',
    label: 'Step 6',
    title: 'Decision',
    description: 'We communicate the outcome and explain the next steps.',
  },
];

export interface ValueCard {
  number: string;
  title: string;
  description: string;
}

export const CORE_VALUES: ValueCard[] = [
  {
    number: '01',
    title: 'Curiosity',
    description: 'We enjoy learning and asking good questions.',
  },
  {
    number: '02',
    title: 'Ownership',
    description: 'We take responsibility for our work.',
  },
  {
    number: '03',
    title: 'Quality',
    description: 'We care about getting the details right.',
  },
  {
    number: '04',
    title: 'Integrity',
    description: 'We communicate honestly and act responsibly.',
  },
  {
    number: '05',
    title: 'Collaboration',
    description: 'We respect different perspectives.',
  },
  {
    number: '06',
    title: 'Continuous Learning',
    description: 'We improve through feedback and experience.',
  },
];

export interface LifeStory {
  id: string;
  category: string;
  title: string;
  caption: string;
  imageSrc: string;
  imageAlt: string;
  objectPosition?: string;
}

export const LIFE_STORIES: LifeStory[] = [
  {
    id: 'research-discovery',
    category: 'Research & Discovery',
    title: 'Asking better questions before building.',
    caption: 'Illustrative scene of researchers examining outputs and testing assumptions together.',
    imageSrc: '/assets/noventra/slide2-team.png',
    imageAlt: 'Illustrative image of specialists examining AI research on a laptop and tablet',
    objectPosition: 'object-right-top',
  },
  {
    id: 'data-ai-work',
    category: 'Data & AI Work',
    title: 'Careful preparation behind reliable systems.',
    caption: 'Illustrative scene representing structured data review and quality focus.',
    imageSrc: '/assets/noventra/slide3-team.png',
    imageAlt: 'Illustrative image of people collaborating around a laptop in a bright studio',
    objectPosition: 'object-right-top',
  },
  {
    id: 'engineering-collaboration',
    category: 'Engineering Collaboration',
    title: 'People and systems working in rhythm.',
    caption: 'Illustrative scene representing cross-functional technical teamwork.',
    imageSrc: '/assets/noventra/slide1-team.png',
    imageAlt: 'Illustrative image of diverse professionals working together with laptops',
    objectPosition: 'object-right-top',
  },
  {
    id: 'language-diversity',
    category: 'Language & Cultural Diversity',
    title: 'Nuance that reflects how people really communicate.',
    caption: 'Illustrative scene highlighting multilingual perspective and inclusive review.',
    imageSrc: '/assets/noventra/slide5-team.png',
    imageAlt: 'Illustrative image of specialists discussing ideas across perspectives',
    objectPosition: 'object-right-top',
  },
  {
    id: 'remote-teamwork',
    category: 'Remote Teamwork',
    title: 'Connected workflows across time zones.',
    caption: 'Illustrative scene representing thoughtful remote and distributed collaboration.',
    imageSrc: '/assets/noventra/slide2-team.png',
    imageAlt: 'Illustrative image of professionals reviewing digital notes together',
    objectPosition: 'object-center',
  },
  {
    id: 'learning-problem-solving',
    category: 'Learning & Problem-Solving',
    title: 'Improving through feedback and practical work.',
    caption: 'Illustrative scene representing shared curiosity and continuous skill growth.',
    imageSrc: '/assets/noventra/slide3-team.png',
    imageAlt: 'Illustrative image of team members leaning in to solve a problem together',
    objectPosition: 'object-center',
  },
];

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const CAREERS_FAQ: FaqItem[] = [
  {
    id: 'other-country',
    question: 'Can I apply from another country?',
    answer:
      'Eligibility varies by role, project requirements, and local regulations. Each published role will clearly note any location or work-authorisation requirements once posted.',
  },
  {
    id: 'remote-available',
    question: 'Are remote opportunities available?',
    answer:
      'Some future roles may support remote or hybrid work arrangements while others may be on-site. Arrangement details will always be confirmed inside each published vacancy.',
  },
  {
    id: 'without-degree',
    question: 'Can I apply without a university degree?',
    answer:
      'We do not make university degrees mandatory for every role. Where appropriate, we evaluate candidates based on relevant skills, experience, practical ability, independent projects, portfolios, or open-source work.',
  },
  {
    id: 'multiple-roles',
    question: 'Can I apply for more than one role?',
    answer:
      'Yes, you may consider multiple roles when your skills closely match each requirement. When vacancies are open, sharing a focused application for each relevant role helps teams review accurately.',
  },
  {
    id: 'after-submit',
    question: 'What happens after I submit my application?',
    answer:
      'Once live recruitment channels are connected, applications are reviewed against role requirements. Note that this page is currently in frontend preview mode, so submissions entered here are not yet transmitted.',
  },
  {
    id: 'practical-assessment',
    question: 'Will I need to complete a practical assessment?',
    answer:
      'Depending on the role, candidates may be invited to complete a practical task or assessment to demonstrate relevant skills. Exact steps are communicated per role.',
  },
  {
    id: 'talent-community',
    question: 'Can I join the talent community without applying for a vacancy?',
    answer:
      'Yes. The Global Talent Community is separate from applying for a specific open position. Sharing your background does not guarantee an interview or offer, though you may be contacted if a suitable opportunity opens.',
  },
  {
    id: 'application-fees',
    question: 'Does Noventra charge application fees?',
    answer:
      'No. Noventra will never ask candidates to pay a fee to apply for a role, complete an assessment, or secure an interview. Never share banking passwords or financial credentials.',
  },
];

export interface ApplicationPayload {
  fullName: string;
  email: string;
  phoneCountryCode: string;
  phoneNumber: string;
  country: string;
  city: string;
  positionTitle: string;
  positionReferenceId?: string;
  department: string;
  yearsExperience: string;
  currentRole: string;
  mainSkills: string;
  languagesSpoken: string;
  resumeFileName: string | null;
  resumeFileSizeBytes: number | null;
  linkedInUrl: string;
  githubUrl: string;
  portfolioUrl: string;
  introduction: string;
  whyNoventra: string;
  preferredWorkArrangement: string;
  availability: string;
  preferredEmploymentType: string;
  timeZone: string;
  workAuthorisation?: string;
  privacyConsent: boolean;
}

export interface TalentCommunityPayload {
  fullName: string;
  email: string;
  country: string;
  areaOfInterest: string;
  skillsSummary: string;
  portfolioOrLinkedIn: string;
  privacyConsent: boolean;
}

export interface SubmissionResult {
  mode: 'frontend-preview';
  delivered: false;
  message: string;
}

/**
 * Integration boundary for a future ATS or recruitment API.
 * Intentionally does NOT fake delivery and does NOT write sensitive candidate data to localStorage.
 */
export async function submitApplicationPreview(
  _payload: ApplicationPayload
): Promise<SubmissionResult> {
  return {
    mode: 'frontend-preview',
    delivered: false,
    message:
      'Your application passed local validation in frontend preview mode. No backend recruitment service is connected yet, so no information or resume was transmitted or stored.',
  };
}

/**
 * Integration boundary for a future Talent Community API.
 * Intentionally does NOT fake delivery and does NOT write personal data to localStorage.
 */
export async function submitTalentCommunityPreview(
  _payload: TalentCommunityPayload
): Promise<SubmissionResult> {
  return {
    mode: 'frontend-preview',
    delivered: false,
    message:
      'Your profile details passed local validation in frontend preview mode. No backend talent database is connected yet, so your details were not transmitted or stored.',
  };
}
