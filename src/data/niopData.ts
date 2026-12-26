/**
 * Central structured content for the public-facing NIOP Platform application (#/niop).
 *
 * NIOP = Noventra Internal Operating Platform.
 *
 * Honesty & accuracy rule:
 * Only label a module 'Implemented' when actual project code and functionality exist
 * for that module. None of the internal NIOP backend, CRM, ATS, task engine, evaluation
 * engine, billing system, or execution runtime exist yet in this public site, so all
 * 12 internal modules are transparently labelled 'Planned'.
 */

export type NiopModuleStatus = 'Planned' | 'In development' | 'Implemented';

export type NiopIconKey =
  | 'key-round'
  | 'briefcase'
  | 'user-plus'
  | 'database'
  | 'list-checks'
  | 'shield-check'
  | 'folder-kanban'
  | 'cpu'
  | 'book-open'
  | 'wallet'
  | 'file-search'
  | 'box';

export type NiopArchitectureTier =
  | 'foundation'
  | 'business-core'
  | 'data-ops'
  | 'human-work'
  | 'evaluation'
  | 'delivery'
  | 'supporting';

export interface NiopModule {
  slug: string;
  number: string;
  name: string;
  shortName: string;
  icon: NiopIconKey;
  status: NiopModuleStatus;
  tier: NiopArchitectureTier;
  simpleExplanation: string;
  purpose: string;
  responsibilities: string[];
  informationManaged: string[];
  whyItMatters: string;
  connectedSlugs: string[];
  honestyNote?: string;
  publicLink?: { label: string; href: string };
}

export const NIOP_CHALLENGES: { title: string; description: string }[] = [
  {
    title: 'Projects managed in different places',
    description: 'When requirements, files, and progress notes sit in separate tools, teams lose shared context.',
  },
  {
    title: 'Scattered employee information',
    description: 'Without one organised directory, roles, onboarding status, and responsibilities become hard to track.',
  },
  {
    title: 'Data tasks needing coordination',
    description: 'Datasets move through multiple preparation and annotation stages that depend on clear hand-offs.',
  },
  {
    title: 'Quality checks needing records',
    description: 'Review findings, mistakes, and corrections should be written down so teams can learn and verify work.',
  },
  {
    title: 'Clients needing organised communication',
    description: 'Customer enquiries, agreements, deliverables, and updates benefit from clear project history.',
  },
  {
    title: 'Management needing visibility',
    description: 'Leaders need accurate summaries of active work, open bottlenecks, and resource demands.',
  },
  {
    title: 'Costs and resources needing monitoring',
    description: 'Operational expenses and effort should be tracked carefully alongside project scope.',
  },
  {
    title: 'Access and permissions needing control',
    description: 'Sensitive files and internal records should only be reachable by people who need them.',
  },
];

export const NIOP_MODULES: NiopModule[] = [
  {
    slug: 'company-identity-access',
    number: '01',
    name: 'Company Identity & Access',
    shortName: 'Identity & Access',
    icon: 'key-round',
    status: 'Planned',
    tier: 'foundation',
    simpleExplanation:
      'Think of this module as the front door and keycard system for NIOP—confirming who each person is and which rooms they are allowed to enter.',
    purpose: 'Manage company users, accounts, roles and access permissions.',
    responsibilities: [
      'User accounts',
      'Employee identities',
      'Role-based access',
      'Permissions',
      'Organisation structure',
      'Authentication integration',
      'Account lifecycle',
    ],
    informationManaged: [
      'Account identity records',
      'Assigned roles and teams',
      'Permission policies',
      'Account activation and deactivation history',
    ],
    whyItMatters:
      'Employees should only access the information and tools required for their responsibilities. Clear access control protects customer data and internal records.',
    connectedSlugs: ['audit-governance', 'talent-recruitment-engine', 'project-delivery-engine'],
  },
  {
    slug: 'client-commercial-management',
    number: '02',
    name: 'Client & Commercial Management',
    shortName: 'Clients',
    icon: 'briefcase',
    status: 'Planned',
    tier: 'business-core',
    simpleExplanation:
      'An organised notebook for every customer relationship—from the very first enquiry through signed project agreements.',
    purpose: 'Organise customer relationships and commercial activities.',
    responsibilities: [
      'Client records',
      'Business enquiries',
      'Opportunities',
      'Project proposals',
      'Agreements and documentation',
      'Commercial records',
      'Client relationship history',
    ],
    informationManaged: [
      'Organisation profiles and contacts',
      'Enquiry logs and scoping notes',
      'Proposal drafts and agreement records',
      'Commercial interaction history',
    ],
    whyItMatters:
      'Keeping customer discussions and commitments connected to project records prevents promises or requirements from getting lost between teams.',
    connectedSlugs: ['project-delivery-engine', 'finance-resource-governance', 'knowledge-document-management'],
    honestyNote:
      'Note: A functioning internal CRM or sales system does not already exist in this website.',
  },
  {
    slug: 'talent-recruitment-engine',
    number: '03',
    name: 'Talent & Recruitment Engine',
    shortName: 'Talent & Hiring',
    icon: 'user-plus',
    status: 'Planned',
    tier: 'business-core',
    simpleExplanation:
      'Helps Noventra hire thoughtfully, guide new team members through onboarding, and keep employee records organised.',
    purpose: 'Manage recruitment and the employee lifecycle.',
    responsibilities: [
      'Job openings',
      'Applications',
      'Candidate profiles',
      'Recruitment stages',
      'Assessments',
      'Interviews',
      'Hiring decisions',
      'Employee onboarding',
      'Employee records',
    ],
    informationManaged: [
      'Role descriptions and hiring stages',
      'Candidate profiles and interview notes',
      'Onboarding checklists',
      'Internal employee directory records',
    ],
    whyItMatters:
      'Great AI data work depends on skilled, well-supported people. Organised hiring and onboarding help contributors start clearly and safely.',
    connectedSlugs: ['company-identity-access', 'human-work-task-management', 'audit-governance'],
    honestyNote:
      'Conceptual connection only: The existing public Careers page (#/careers) is not yet connected to a live NIOP recruitment system.',
    publicLink: { label: 'View Public Careers Page', href: '#/careers' },
  },
  {
    slug: 'ai-data-operations-engine',
    number: '04',
    name: 'AI Data Operations Engine',
    shortName: 'AI Data Ops',
    icon: 'database',
    status: 'Planned',
    tier: 'data-ops',
    simpleExplanation:
      'The workspace plan for tracking datasets from source permission checks through preparation, labelling coordination, and delivery records.',
    purpose: 'Coordinate data-related projects and workflows.',
    responsibilities: [
      'Dataset records',
      'Data sourcing',
      'Data licensing information',
      'Data rights documentation',
      'Data preparation',
      'Annotation tasks',
      'Dataset organisation',
      'Project workflow coordination',
      'Data delivery records',
    ],
    informationManaged: [
      'Source inventories and rights records',
      'Dataset versions and schemas',
      'Preparation and annotation batch status',
      'Delivery documentation references',
    ],
    whyItMatters:
      'Data rights, ownership and permissions must be considered before any work begins. Keeping those records tied to every dataset reduces confusion and risk.',
    connectedSlugs: ['project-delivery-engine', 'human-work-task-management', 'ai-evaluation-quality-engine'],
  },
  {
    slug: 'human-work-task-management',
    number: '05',
    name: 'Human Work & Task Management',
    shortName: 'Human Work & Tasks',
    icon: 'list-checks',
    status: 'Planned',
    tier: 'human-work',
    simpleExplanation:
      'Breaks larger projects into clear, manageable tasks so employees and approved contributors always know what to do and what guidelines apply.',
    purpose: 'Organise work performed by employees and approved contributors.',
    responsibilities: [
      'Task allocation',
      'Work assignments',
      'Task progress',
      'Instructions and guidelines',
      'Review assignments',
      'Work history',
      'Operational coordination',
    ],
    informationManaged: [
      'Task queues and batch assignments',
      'Linked guideline versions',
      'Completion and review status',
      'Contributor work history',
    ],
    whyItMatters:
      'Clear task organisation supports consistent work and smooth hand-offs between contributors and reviewers.',
    connectedSlugs: ['talent-recruitment-engine', 'ai-data-operations-engine', 'ai-evaluation-quality-engine'],
    honestyNote:
      'NIOP is intended for internal Noventra operations and approved contributors—it is not designed as a public freelancer marketplace.',
  },
  {
    slug: 'ai-evaluation-quality-engine',
    number: '06',
    name: 'AI Evaluation & Quality Engine',
    shortName: 'Evaluation & Quality',
    icon: 'shield-check',
    status: 'Planned',
    tier: 'evaluation',
    simpleExplanation:
      'A planned place to organise quality checks, scoring checklists, reviewer findings, and lessons learned so mistakes are caught early.',
    purpose: 'Manage quality checks and evaluation activities.',
    responsibilities: [
      'Annotation quality review',
      'Evaluation guidelines',
      'Scoring frameworks',
      'Reviewer assignments',
      'Error records',
      'Quality reports',
      'Review history',
      'Continuous improvement records',
    ],
    informationManaged: [
      'Evaluation rubrics and checklists',
      'Error logs and reviewer notes',
      'Sample check records',
      'Quality summary reports',
    ],
    whyItMatters:
      'Recording quality checks transparently helps teams understand real strengths and weaknesses instead of guessing.',
    connectedSlugs: ['ai-data-operations-engine', 'human-work-task-management', 'project-delivery-engine'],
    honestyNote:
      'Note: A proprietary automated evaluation engine does not currently exist.',
  },
  {
    slug: 'project-delivery-engine',
    number: '07',
    name: 'Project & Delivery Engine',
    shortName: 'Project Delivery',
    icon: 'folder-kanban',
    status: 'Planned',
    tier: 'delivery',
    simpleExplanation:
      'Connects the dots from project start to final handover—tracking requirements, milestones, dependencies, and delivered files.',
    purpose: 'Coordinate projects from planning through delivery.',
    responsibilities: [
      'Project records',
      'Project requirements',
      'Milestones',
      'Tasks',
      'Dependencies',
      'Project progress',
      'Deliverables',
      'Customer handover',
      'Delivery documentation',
    ],
    informationManaged: [
      'Project scopes and requirements',
      'Milestone schedules and dependencies',
      'Handover checklists',
      'Delivered bundle records',
    ],
    whyItMatters:
      'Keeps every team aligned on what is due, what depends on what, and what still needs sign-off before delivery.',
    connectedSlugs: ['client-commercial-management', 'ai-data-operations-engine', 'finance-resource-governance'],
  },
  {
    slug: 'ai-gateway-agent-operations',
    number: '08',
    name: 'AI Gateway & Agent Operations',
    shortName: 'AI Gateway & Agents',
    icon: 'cpu',
    status: 'Planned',
    tier: 'supporting',
    simpleExplanation:
      'A planned control layer for any future approved AI tools or helper agents—tracking what they are allowed to access and how they are used.',
    purpose: 'Provide a controlled architectural foundation for future AI integrations and approved AI agents.',
    responsibilities: [
      'AI provider integrations',
      'Model access management',
      'AI request routing',
      'Usage records',
      'Agent permissions',
      'Agent activity records',
      'Policy controls',
      'Execution monitoring',
    ],
    informationManaged: [
      'Approved provider and model configurations',
      'Usage and policy records',
      'Agent permission rules',
      'Execution activity logs',
    ],
    whyItMatters:
      'If AI tools assist internal workflows in the future, they should operate under clear rules, permissions, and human oversight.',
    connectedSlugs: ['sandbox-execution-runtime', 'audit-governance', 'ai-evaluation-quality-engine'],
    honestyNote:
      'Planned architecture only: No live internal AI provider gateway or agent orchestration system is currently implemented.',
  },
  {
    slug: 'knowledge-document-management',
    number: '09',
    name: 'Knowledge & Document Management',
    shortName: 'Knowledge & Docs',
    icon: 'book-open',
    status: 'Planned',
    tier: 'supporting',
    simpleExplanation:
      'A shared company library for procedures, annotation guides, and updated project rules so everyone reads the latest version.',
    purpose: 'Organise the knowledge and documentation needed by the company.',
    responsibilities: [
      'Internal documentation',
      'Project guidelines',
      'Knowledge records',
      'Company procedures',
      'Version history',
      'Document access',
      'Searchable knowledge',
    ],
    informationManaged: [
      'Operating procedures and handbooks',
      'Versioned annotation guidelines',
      'Project reference notes',
      'Document access metadata',
    ],
    whyItMatters:
      'When guidelines live in scattered attachments, reviewers accidentally follow outdated rules. Central versioned docs reduce preventable errors.',
    connectedSlugs: ['human-work-task-management', 'project-delivery-engine', 'company-identity-access'],
  },
  {
    slug: 'finance-resource-governance',
    number: '10',
    name: 'Finance & Resource Governance',
    shortName: 'Finance & Resources',
    icon: 'wallet',
    status: 'Planned',
    tier: 'supporting',
    simpleExplanation:
      'Helps management understand how time, tools, and operational budgets are used across projects.',
    purpose: 'Help management understand operational costs and resource usage.',
    responsibilities: [
      'Project cost records',
      'Resource allocation',
      'Operational expenses',
      'Usage tracking',
      'Budget monitoring',
      'Financial reporting',
      'Approval workflows',
    ],
    informationManaged: [
      'Project budget and expense summaries',
      'Resource allocation records',
      'Approval decisions',
      'Operational usage totals',
    ],
    whyItMatters:
      'Clear visibility into effort and costs helps a growing business plan sustainably before committing to new projects.',
    connectedSlugs: ['client-commercial-management', 'project-delivery-engine', 'audit-governance'],
    honestyNote:
      'Note: NIOP does not currently perform accounting, banking, invoicing, or payment processing.',
  },
  {
    slug: 'audit-governance',
    number: '11',
    name: 'Audit & Governance',
    shortName: 'Audit & Governance',
    icon: 'file-search',
    status: 'Planned',
    tier: 'supporting',
    simpleExplanation:
      'Keeps a clear, traceable history of important actions—who approved a change, who accessed a file, and when key steps happened.',
    purpose: 'Provide visibility and accountability across the operating platform.',
    responsibilities: [
      'Audit records',
      'Activity history',
      'Access logs',
      'Approval records',
      'Policy management',
      'Security events',
      'Governance reporting',
    ],
    informationManaged: [
      'Timestamped activity records',
      'Access and approval histories',
      'Policy rule records',
      'Governance review summaries',
    ],
    whyItMatters:
      'Important company activities should be traceable so teams can answer questions honestly and catch unexpected behaviour quickly.',
    connectedSlugs: ['company-identity-access', 'finance-resource-governance', 'ai-gateway-agent-operations'],
  },
  {
    slug: 'sandbox-execution-runtime',
    number: '12',
    name: 'Sandbox & Execution Runtime',
    shortName: 'Sandbox Runtime',
    icon: 'box',
    status: 'Planned',
    tier: 'supporting',
    simpleExplanation:
      'A future separated safety area where approved automated tasks or AI agents can run under strict limits without touching sensitive company systems.',
    purpose: 'Provide a future controlled environment for approved AI agents and other authorised workloads.',
    responsibilities: [
      'Isolated execution environments',
      'Workload policies',
      'Resource controls',
      'Execution records',
      'Runtime monitoring',
      'Controlled integrations',
      'Disposable environments where appropriate',
    ],
    informationManaged: [
      'Workload policy definitions',
      'Resource boundary limits',
      'Execution logs and runtime status',
      'Approved integration permissions',
    ],
    whyItMatters:
      'Separating automated workloads from core records reduces the chance that a mistake affects broader company operations.',
    connectedSlugs: ['ai-gateway-agent-operations', 'audit-governance', 'company-identity-access'],
    honestyNote:
      'Future platform capability only: This public site does not include a browser-based coding IDE, does not run an execution runtime, and does not execute arbitrary user code.',
  },
];

export interface NiopLifecycleStep {
  stepNumber: number;
  code: string;
  title: string;
  description: string;
  moduleSlugs: string[];
}

export const NIOP_LIFECYCLE_STEPS: NiopLifecycleStep[] = [
  {
    stepNumber: 1,
    code: 'STEP 1',
    title: 'Client Record',
    description: 'The client and enquiry are recorded with context and contact details.',
    moduleSlugs: ['client-commercial-management'],
  },
  {
    stepNumber: 2,
    code: 'STEP 2',
    title: 'Project Creation',
    description: 'The project requirements and agreed scope are documented.',
    moduleSlugs: ['project-delivery-engine'],
  },
  {
    stepNumber: 3,
    code: 'STEP 3',
    title: 'Data Review',
    description: 'Video data sources, rights and permissions are recorded before work begins.',
    moduleSlugs: ['ai-data-operations-engine', 'audit-governance'],
  },
  {
    stepNumber: 4,
    code: 'STEP 4',
    title: 'Workflow Planning',
    description: 'The required video annotation process and guidelines are planned.',
    moduleSlugs: ['ai-data-operations-engine', 'knowledge-document-management'],
  },
  {
    stepNumber: 5,
    code: 'STEP 5',
    title: 'Talent and Task Allocation',
    description: 'Appropriate contributors and structured tasks are assigned.',
    moduleSlugs: ['talent-recruitment-engine', 'human-work-task-management'],
  },
  {
    stepNumber: 6,
    code: 'STEP 6',
    title: 'Data Work',
    description: 'The required video annotation activities are completed following agreed guides.',
    moduleSlugs: ['human-work-task-management', 'ai-data-operations-engine'],
  },
  {
    stepNumber: 7,
    code: 'STEP 7',
    title: 'Quality Review',
    description: 'Completed work is checked against the agreed guidelines and errors are noted.',
    moduleSlugs: ['ai-evaluation-quality-engine'],
  },
  {
    stepNumber: 8,
    code: 'STEP 8',
    title: 'Delivery',
    description: 'Approved project deliverables and documentation are prepared for handover.',
    moduleSlugs: ['project-delivery-engine', 'ai-data-operations-engine'],
  },
  {
    stepNumber: 9,
    code: 'STEP 9',
    title: 'Governance and Records',
    description: 'Relevant activities, costs, approvals, and project records are maintained.',
    moduleSlugs: ['audit-governance', 'finance-resource-governance'],
  },
];

export interface NiopPrinciple {
  number: string;
  title: string;
  description: string;
}

export const NIOP_PRINCIPLES: NiopPrinciple[] = [
  {
    number: '01',
    title: 'Modular Architecture',
    description: 'Each major operating function should have a clear responsibility.',
  },
  {
    number: '02',
    title: 'Connected Data',
    description: 'Relevant information should be shared between authorised modules.',
  },
  {
    number: '03',
    title: 'Security and Access Control',
    description: 'Users should only have access to what they need.',
  },
  {
    number: '04',
    title: 'Auditability',
    description: 'Important activities should be traceable.',
  },
  {
    number: '05',
    title: 'Scalability',
    description: 'The platform should be developed in stages as business needs grow.',
  },
  {
    number: '06',
    title: 'Controlled AI Integration',
    description: 'AI systems and agents should operate within defined permissions and policies.',
  },
  {
    number: '07',
    title: 'Human Oversight',
    description: 'Important decisions and quality-sensitive workflows should retain appropriate human oversight.',
  },
];

export interface NiopCustomerBenefit {
  label: string;
  title: string;
  items: string[];
}

export const NIOP_CUSTOMER_BENEFITS: NiopCustomerBenefit[] = [
  {
    label: '01',
    title: 'Focused on Quality Data',
    items: [
      'Consistent dataset guidelines',
      'Traceable task records',
      'Structured review notes',
    ],
  },
  {
    label: '02',
    title: 'Human Accountability',
    items: [
      'People lead quality judgment',
      'Clear sign-off responsibilities',
      'Thoughtful edge-case escalation',
    ],
  },
  {
    label: '03',
    title: 'Rights & Provenance',
    items: [
      'Documented usage scope',
      'Consent tracking discipline',
      'Clear handling expectations',
    ],
  },
  {
    label: '04',
    title: 'Structured Reporting',
    items: [
      'Readable handover summaries',
      'Known-issue transparency',
      'Versioned documentation',
    ],
  },
  {
    label: '05',
    title: 'Clear Communication',
    items: [
      'Direct project checkpoints',
      'Honest scope adjustments',
      'Structured feedback loops',
    ],
  },
];

export interface NiopFAQItem {
  id: string;
  question: string;
  answer: string;
}

export const NIOP_FAQS: NiopFAQItem[] = [
  {
    id: 'what-does-niop-stand-for',
    question: 'What does NIOP stand for?',
    answer:
      'NIOP stands for Noventra Internal Operating Platform. It describes our planned internal software environment for coordinating company operations.',
  },
  {
    id: 'why-building-niop',
    question: 'Why is Noventra planning NIOP?',
    answer:
      'As an AI data and human intelligence company grows, managing projects, datasets, quality reviews, talent, and governance in disconnected spreadsheets and tools creates confusion. NIOP is intended to bring those workflows into one organised environment.',
  },
  {
    id: 'is-niop-available',
    question: 'Is NIOP already available?',
    answer:
      'No. NIOP is an evolving internal platform vision and development initiative. All twelve core internal modules described on this page are currently marked Planned.',
  },
  {
    id: 'is-niop-commercial',
    question: 'Is NIOP a commercial software product?',
    answer:
      'No. NIOP is not presented as a commercial SaaS product for external customers to buy. It is intended to be Noventra’s own internal operating platform.',
  },
  {
    id: 'what-operations-managed',
    question: 'What business operations is NIOP intended to manage?',
    answer:
      'NIOP is planned to coordinate identity and access, client records, recruitment and employees, AI data operations, human tasks, quality evaluation, project delivery, documentation, operational cost visibility, audit history, and future controlled AI integrations.',
  },
  {
    id: 'how-ai-connects',
    question: 'How will AI connect to NIOP?',
    answer:
      'Future approved AI tools are intended to connect through controlled permissions, policy limits, usage tracking, and isolated execution environments rather than unrestricted access.',
  },
  {
    id: 'human-involvement',
    question: 'Will people remain involved in important decisions?',
    answer:
      'Yes. Human oversight is a core architectural principle. Quality-sensitive evaluations, permissions, approvals, and key decisions are intended to retain clear human responsibility.',
  },
  {
    id: 'developed-in-stages',
    question: 'Will NIOP be built gradually over time?',
    answer:
      'Yes. NIOP is approached as a long-term internal initiative, guided by real operational needs and careful human oversight rather than rushing unverified claims.',
  },
  {
    id: 'internal-architecture-privacy',
    question: 'Are NIOP technical implementation details published publicly?',
    answer:
      'No. NIOP is separate from this public website. Internal technical stack choices, engineering plans, internal schedules, and operational workflows are kept private.',
  },
];

export function getNiopModuleBySlug(slug: string): NiopModule | undefined {
  return NIOP_MODULES.find((item) => item.slug === slug);
}

export function resolveNiopModuleName(slug: string): string {
  return getNiopModuleBySlug(slug)?.shortName ?? slug;
}
