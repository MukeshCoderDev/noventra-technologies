/**
 * CMS-ready content store for Noventra's Insights / Research / Media application.
 *
 * Content is deliberately separated from presentation components so this module
 * can later be replaced by a headless CMS or backend API without rewriting UI code.
 *
 * HONESTY & TRANSPARENCY NOTE:
 * All entries below are clearly marked `isDemo: true` demonstration/educational items.
 * They do not represent published Noventra original research studies, real-world
 * statistics, interviews, press releases, or live video files.
 * To enable real video playback for any video entry, provide a verified `videoUrl`
 * (and optional `posterUrl`).
 */

export const INSIGHT_CATEGORIES = [
  'AI Data & Datasets',
  'Data Annotation & Labelling',
  'Computer Vision',
  'Video Intelligence',
  'Audio & Multilingual AI',
  'Human Feedback & AI Evaluation',
  'Data Licensing & Governance',
  'AI Industry Research',
  'Company Updates',
] as const;

export type InsightCategory = (typeof INSIGHT_CATEGORIES)[number];

export type InsightContentType = 'article' | 'research' | 'video';

export interface ArticleBodySection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface InsightArticle {
  id: string;
  slug: string;
  type: 'article' | 'research';
  title: string;
  description: string;
  category: InsightCategory;
  isDemo: boolean;
  publishedDate: string | null;
  readingTime: string | null;
  featured?: boolean;
  authorLabel: string;
  keyTakeaways: string[];
  body: ArticleBodySection[];
  relatedSlugs: string[];
  relatedCapabilitySlug?: string;
}

export interface InsightVideo {
  id: string;
  slug: string;
  type: 'video';
  title: string;
  description: string;
  category: InsightCategory;
  isDemo: boolean;
  publishedDate: string | null;
  durationLabel: string | null;
  /** Keep null until a verified, hosted video asset URL is available. */
  videoUrl: string | null;
  posterUrl: string | null;
  featured?: boolean;
  topics: string[];
  transcriptSummary: string;
  relatedSlugs: string[];
  relatedCapabilitySlug?: string;
}

export type InsightItem = InsightArticle | InsightVideo;

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    id: 'art-high-quality-data',
    slug: 'why-high-quality-data-matters-for-ai',
    type: 'research',
    title: 'Why High-Quality Data Matters More Than Raw Volume in AI',
    description:
      'An educational overview of how clarity, consistency, deduplication, and lawful sourcing affect what an AI system learns.',
    category: 'AI Data & Datasets',
    isDemo: true,
    publishedDate: null,
    readingTime: '5 min read',
    featured: true,
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Noise, duplicates, and contradictory labels weaken model reliability even when dataset size looks large.',
      'Written definitions and clear edge-case rules help human contributors apply labels consistently.',
      'Documented sourcing and usage permissions protect both organisations and people represented in data.',
    ],
    body: [
      {
        heading: 'Garbage in, unreliable outputs out',
        paragraphs: [
          'AI systems learn patterns directly from the examples they are shown. When a dataset contains blurry media, mislabelled categories, or conflicting instructions, the model learns those mistakes as if they were real rules.',
          'Collecting larger pools of unverified files often hides problems rather than fixing them. Thoughtful curation narrows raw inputs down to clear, representative examples that actually match the real task.',
        ],
      },
      {
        heading: 'What separates a dependable dataset',
        paragraphs: [
          'Teams preparing AI datasets benefit from reviewing a few core habits early in a project:',
        ],
        bullets: [
          'Relevance: examples match the real situations and formats the AI will encounter.',
          'Consistency: two trained reviewers following the same guide reach the same label.',
          'Balance: edge cases and underrepresented groups are included thoughtfully.',
          'Documentation: source ownership, permissions, and known limits are recorded clearly.',
        ],
      },
      {
        heading: 'Why data quality is an ongoing habit',
        paragraphs: [
          'Real-world language, environments, and user requests change continuously. High-quality data operations treat dataset preparation as an iterative cycle—refining guidelines whenever real evaluation highlights confusion.',
        ],
      },
    ],
    relatedSlugs: [
      'dataset-quality-and-consistency-fundamentals',
      'ai-data-licensing-and-ownership-basics',
      'role-of-human-intelligence-in-ai-development',
    ],
    relatedCapabilitySlug: 'ai-data-intelligence',
  },
  {
    id: 'art-human-intelligence',
    slug: 'role-of-human-intelligence-in-ai-development',
    type: 'research',
    title: 'The Role of Human Intelligence in AI Development',
    description:
      'Why skilled human judgement remains central to labelling nuance, reviewing model outputs, and setting responsible standards.',
    category: 'Human Feedback & AI Evaluation',
    isDemo: true,
    publishedDate: null,
    readingTime: '6 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Software spots statistical patterns rapidly, while people evaluate meaning, intent, tone, and fairness.',
      'Human-in-the-loop review bridges automated checks and real-world judgement on ambiguous examples.',
      'Clear rubrics and fair pacing support thoughtful human review instead of rushed guessing.',
    ],
    body: [
      {
        heading: 'Where automation alone falls short',
        paragraphs: [
          'Automated checks are helpful for verifying file formats, catching duplicates, or flagging obvious missing fields. However, machines do not possess lived context, cultural respect, or common-sense accountability.',
          'Deciding whether an AI explanation sounds reassuring yet misleading, or whether a regional idiom carries polite intent, still depends on careful human readers.',
        ],
      },
      {
        heading: 'Three places people add lasting value',
        paragraphs: ['Human intelligence contributes across the entire AI lifecycle:'],
        bullets: [
          'Guideline design: turning broad product goals into plain, testable instructions with examples.',
          'Nuanced annotation and feedback: comparing outputs, noting ambiguity, and labelling complex inputs.',
          'Quality review and escalation: verifying completed work and flagging edge cases that need policy updates.',
        ],
      },
      {
        heading: 'Supporting reviewers properly',
        paragraphs: [
          'Consistent human judgement depends on clarity. Providing unambiguous instructions, realistic examples, and open feedback loops helps teams produce dependable evaluations over time.',
        ],
      },
    ],
    relatedSlugs: [
      'human-in-the-loop-ai-evaluation-concepts',
      'why-high-quality-data-matters-for-ai',
      'multilingual-datasets-and-regional-nuance',
    ],
    relatedCapabilitySlug: 'human-intelligence',
  },
  {
    id: 'art-video-temporal',
    slug: 'video-annotation-and-temporal-data-guide',
    type: 'research',
    title: 'Video Annotation and Temporal Data: A Practical Primer',
    description:
      'Explaining how scenes, frame-by-frame bounding boxes, video segmentation, and object tracking turn moving footage into structured AI data.',
    category: 'Video Intelligence',
    isDemo: true,
    publishedDate: null,
    readingTime: '6 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Unlike still images, video carries time—meaning models must understand sequence and motion.',
      'Video segmentation splits long clips into meaningful scenes before detailed frame labelling starts.',
      'Object tracking assigns persistent IDs so moving items keep their identity across frames.',
    ],
    body: [
      {
        heading: 'Why video is more than a stack of photos',
        paragraphs: [
          'A single photograph freezes one instant. A video shows what happened before, during, and after an action—for example, whether a pedestrian is approaching a crosswalk, pausing, or already crossing.',
          'Temporal annotation marks the exact start and end timestamps of actions so AI systems can interpret events in sequence rather than guessing from isolated frames.',
        ],
      },
      {
        heading: 'Core video annotation building blocks',
        paragraphs: ['Video datasets commonly combine several structured layers:'],
        bullets: [
          'Video segmentation: dividing a long clip into clear chapters or scenes.',
          'Bounding boxes & pixel outlines: locating objects within individual frames.',
          'Object tracking: preserving the same ID number for each moving object across frames.',
          'Speech & sound alignment: connecting transcripts or audio cues to exact moments on the timeline.',
        ],
      },
      {
        heading: 'Checking consistency across time',
        paragraphs: [
          'Common review checks replay clips continuously to catch flickering boxes, swapped tracking IDs when an object passes behind an obstacle, and misaligned timestamps.',
        ],
      },
    ],
    relatedSlugs: [
      'bounding-boxes-and-image-segmentation-explained',
      'dataset-quality-and-consistency-fundamentals',
      'video-segmentation-and-object-tracking-walkthrough',
    ],
    relatedCapabilitySlug: 'ai-agent-multimodal-intelligence',
  },
  {
    id: 'art-dataset-consistency',
    slug: 'dataset-quality-and-consistency-fundamentals',
    type: 'article',
    title: 'Dataset Quality and Consistency: Foundations Before Scale',
    description:
      'Simple habits—pilot batches, written rubrics, edge-case logs, and secondary review—that reduce rework during annotation projects.',
    category: 'Data Annotation & Labelling',
    isDemo: true,
    publishedDate: null,
    readingTime: '4 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Testing guidelines on a small sample reveals unclear rules before large batches are labelled.',
      'Recording tricky edge cases keeps everyone aligned as datasets grow.',
      'Separate preparation, annotation, and quality-review steps catch errors systematically.',
    ],
    body: [
      {
        heading: 'Start with a small calibration batch',
        paragraphs: [
          'Even well-intentioned guidelines contain hidden ambiguities. Running a small initial batch allows reviewers to compare notes, spot misunderstandings, and tighten definitions before investing effort across an entire dataset.',
        ],
      },
      {
        heading: 'Documenting edge cases openly',
        paragraphs: [
          'Whenever two careful reviewers interpret the same item differently, that example should be added to a shared reference log with a brief explanation of the chosen rule. Over time, this living guide improves consistency far more effectively than verbal reminders.',
        ],
      },
    ],
    relatedSlugs: [
      'why-high-quality-data-matters-for-ai',
      'human-in-the-loop-ai-evaluation-concepts',
      'bounding-boxes-and-image-segmentation-explained',
    ],
    relatedCapabilitySlug: 'data-engineering-operations',
  },
  {
    id: 'art-data-licensing',
    slug: 'ai-data-licensing-and-ownership-basics',
    type: 'research',
    title: 'AI Data Licensing, Ownership, and Responsible Sourcing',
    description:
      'Why permission, written usage rights, privacy care, and source provenance matter before any text, image, audio, or video enters an AI workflow.',
    category: 'Data Licensing & Governance',
    isDemo: true,
    publishedDate: null,
    readingTime: '5 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Public availability online does not automatically mean permission to train or evaluate AI.',
      'Rights records should clearly describe who owns the material and which uses are authorised.',
      'Provenance logs connect every delivered dataset batch back to its verified origin.',
    ],
    body: [
      {
        heading: 'Permission before preparation',
        paragraphs: [
          'Responsible AI data operations check ownership and consent at the very beginning of a project—never after files have already been labelled or delivered.',
          'Written licensing terms should specify whether source content may be used for research, evaluation, training, redistribution, or internal testing only.',
        ],
      },
      {
        heading: 'Practical governance questions to ask early',
        paragraphs: ['Before processing incoming material, teams should clarify:'],
        bullets: [
          'Who holds the legal rights to this content?',
          'Has explicit permission been granted for the intended AI purpose?',
          'Does the material contain personal details that need removal or restricted access?',
          'How will updates or deletion requests be tracked if rights change later?',
        ],
      },
      {
        heading: 'Transparency over shortcuts',
        paragraphs: [
          'This educational note explains general good-practice concepts and is not legal advice. Organisations should always consult qualified legal counsel regarding licensing agreements and regulatory obligations.',
        ],
      },
    ],
    relatedSlugs: [
      'why-high-quality-data-matters-for-ai',
      'emerging-trends-in-ai-data-operations',
      'dataset-quality-and-consistency-fundamentals',
    ],
    relatedCapabilitySlug: 'ai-data-intelligence',
  },
  {
    id: 'art-multilingual-datasets',
    slug: 'multilingual-datasets-and-regional-nuance',
    type: 'article',
    title: 'Multilingual Datasets, Speech Nuance, and Regional Context',
    description:
      'Why literal translation misses everyday meaning, how code-switching affects transcription, and why fluent reviewers matter.',
    category: 'Audio & Multilingual AI',
    isDemo: true,
    publishedDate: null,
    readingTime: '4 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Word-for-word translation often loses polite phrasing, humour, and local context.',
      'Mixed-language speech (code-switching) requires explicit transcription rules before work starts.',
      'Formatting standards for dates, names, and numbers keep multilingual exports consistent.',
    ],
    body: [
      {
        heading: 'Beyond direct translation',
        paragraphs: [
          'People do not speak in textbook sentences. Everyday communication blends accents, idioms, respectful forms of address, and regional references that literal translation tools frequently mishandle.',
        ],
      },
      {
        heading: 'Planning audio and text rules upfront',
        paragraphs: ['Helpful multilingual guidelines settle practical details early:'],
        bullets: [
          'Target dialect and register (formal vs. conversational phrasing).',
          'How to mark pauses, overlapping speakers, or unclear audio sections.',
          'How to transcribe sentences where speakers switch between two languages.',
        ],
      },
    ],
    relatedSlugs: [
      'role-of-human-intelligence-in-ai-development',
      'human-in-the-loop-ai-evaluation-concepts',
      'audio-transcription-and-multilingual-review-overview',
    ],
    relatedCapabilitySlug: 'language-intelligence',
  },
  {
    id: 'art-hitl-evaluation',
    slug: 'human-in-the-loop-ai-evaluation-concepts',
    type: 'article',
    title: 'Human-in-the-Loop AI Evaluation: Structuring Honest Reviews',
    description:
      'How realistic test prompts, clear scoring rubrics, and error grouping help teams see where an AI system truly succeeds or struggles.',
    category: 'Human Feedback & AI Evaluation',
    isDemo: true,
    publishedDate: null,
    readingTime: '5 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Testing only easy sample questions hides real edge-case weaknesses.',
      'Distinct scoring dimensions (accuracy, usefulness, tone, safety) make error reports actionable.',
      'Plain-language explanations help product and engineering teams prioritise fixes together.',
    ],
    body: [
      {
        heading: 'Moving past vague impressions',
        paragraphs: [
          'Saying an AI reply "looks good" does not help teams improve it. Structured evaluation breaks quality into clear checks so reviewers grade every response against the same standards.',
        ],
      },
      {
        heading: 'Grouping failures into useful patterns',
        paragraphs: [
          'Individual mistakes become far more valuable when grouped by theme—for instance, dropped facts during summarisation, misunderstood regional names, or overly confident answers on uncertain topics.',
        ],
      },
    ],
    relatedSlugs: [
      'role-of-human-intelligence-in-ai-development',
      'dataset-quality-and-consistency-fundamentals',
      'how-human-evaluation-rubrics-work',
    ],
    relatedCapabilitySlug: 'ai-evaluation-quality',
  },
  {
    id: 'art-computer-vision-basics',
    slug: 'bounding-boxes-and-image-segmentation-explained',
    type: 'article',
    title: 'Bounding Boxes and Image Segmentation Explained Simply',
    description:
      'Understanding when a neat rectangle around an object is enough and when pixel-level outlines are needed for visual AI tasks.',
    category: 'Computer Vision',
    isDemo: true,
    publishedDate: null,
    readingTime: '4 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Bounding boxes locate objects quickly using four coordinates around each item.',
      'Image segmentation traces the exact boundary of an object pixel by pixel.',
      'Choosing the simplest label format that solves the real problem avoids unnecessary effort.',
    ],
    body: [
      {
        heading: 'Rectangles vs. exact outlines',
        paragraphs: [
          'A bounding box draws a tight rectangle around an object—such as a bicycle or traffic sign—so a computer can learn roughly where it sits. Image segmentation goes further by tracing the precise shape, separating overlapping objects from the background.',
        ],
      },
      {
        heading: 'Matching label detail to the goal',
        paragraphs: [
          'More complex annotation is not automatically better. Straightforward counting or detection tasks often work well with clean bounding boxes, while tasks that need exact boundaries—such as irregular shapes or overlapping scenes—benefit from segmentation.',
        ],
      },
    ],
    relatedSlugs: [
      'video-annotation-and-temporal-data-guide',
      'dataset-quality-and-consistency-fundamentals',
      'video-segmentation-and-object-tracking-walkthrough',
    ],
    relatedCapabilitySlug: 'ai-agent-multimodal-intelligence',
  },
  {
    id: 'art-industry-operations',
    slug: 'emerging-trends-in-ai-data-operations',
    type: 'research',
    title: 'Key Shifts Shaping Modern AI Data Operations',
    description:
      'An introductory conceptual overview of how teams are paying closer attention to data provenance, multimodal context, and structured evaluation.',
    category: 'AI Industry Research',
    isDemo: true,
    publishedDate: null,
    readingTime: '5 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'Attention is expanding from raw training volume toward verified quality and documented origin.',
      'Multimodal AI requires linking text, images, audio, and timed video consistently.',
      'Structured human evaluation is becoming part of regular release discussions.',
    ],
    body: [
      {
        heading: 'From ad-hoc files to organised operations',
        paragraphs: [
          'As AI systems handle broader everyday tasks, scattered spreadsheets and undocumented media folders quickly become hard to maintain. Teams increasingly look for clear workflows that connect sourcing, rights review, annotation, quality checking, and versioned exports.',
        ],
      },
      {
        heading: 'Note on demonstration scope',
        paragraphs: [
          'This brief summarises widely discussed concepts in plain language for educational purposes. It does not claim original Noventra survey findings, proprietary benchmark results, or market statistics.',
        ],
      },
    ],
    relatedSlugs: [
      'ai-data-licensing-and-ownership-basics',
      'why-high-quality-data-matters-for-ai',
      'video-annotation-and-temporal-data-guide',
    ],
    relatedCapabilitySlug: 'data-engineering-operations',
  },
  {
    id: 'art-company-update-demo',
    slug: 'building-noventra-transparently',
    type: 'article',
    title: 'How This Insights & Media Area Is Structured (Demo Entry)',
    description:
      'A demonstration company-update template explaining how future verified Noventra announcements will be published clearly and transparently.',
    category: 'Company Updates',
    isDemo: true,
    publishedDate: null,
    readingTime: '2 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'This entry demonstrates the Company Updates category layout.',
      'Real news, releases, or milestones will only be published after formal confirmation.',
      'All sample items are separated in a CMS-ready data module for straightforward updates later.',
    ],
    body: [
      {
        heading: 'Purpose of this placeholder entry',
        paragraphs: [
          'This demonstration post shows how future Noventra updates will appear inside the Insights, Research, and Media library—with clear categories, reading context, and direct links to related capabilities.',
          'No confirmed launch date, partnership, office opening, or commercial milestone is announced here.',
        ],
      },
    ],
    relatedSlugs: [
      'why-high-quality-data-matters-for-ai',
      'role-of-human-intelligence-in-ai-development',
    ],
    relatedCapabilitySlug: 'ai-data-intelligence',
  },
  {
    id: 'art-ai-native-operations',
    slug: 'what-ai-native-data-and-intelligence-operations-means',
    type: 'article',
    title: 'What AI-Native Data & Intelligence Operations Means in Practice',
    description:
      'A draft explainer describing how Noventra frames AI-native operations around practical human-and-AI collaboration, the five business pillars, and clear honesty about what AI-native does not mean.',
    category: 'AI Industry Research',
    isDemo: true,
    publishedDate: null,
    readingTime: '5 min read',
    authorLabel: 'Noventra Editorial Draft (Demo)',
    keyTakeaways: [
      'AI-native means building structured workflows where AI assists preparation and review while accountable humans retain judgement and approval.',
      'Noventra organises its direction around five connected pillars rather than isolated one-off tasks.',
      'AI-native does not mean replacing human expertise, removing oversight, or automating compliance decisions without verification.',
    ],
    body: [
      {
        heading: 'Managing the complete requirement',
        paragraphs: [
          'Building reliable AI systems requires more than an isolated batch of raw files or labels. Teams often need sourcing clarity, rights verification, language or domain expertise, consistent annotation, structured evaluation, and steady coordination across stages.',
          'Noventra positions itself as an AI-native Data & Intelligence Operations company focused on connecting those parts cleanly across five business pillars: AI Data Sourcing & Licensing, Human Intelligence & Expert Networks, Data Annotation & Engineering, AI Evaluation & Model Intelligence, and Managed AI Data Operations.',
        ],
      },
      {
        heading: 'Practical AI assistance with human accountability',
        paragraphs: [
          'Used carefully, AI tools can help speed up repetitive preparation work, organise documentation, draft structured checklists, and flag potential anomalies for closer human inspection.',
          'Every high-impact judgement—such as confirming rights and consent, resolving ambiguous edge cases, evaluating nuanced model outputs, and approving final quality—remains under human oversight.',
        ],
      },
      {
        heading: 'What AI-native does not mean',
        paragraphs: [
          'Clear boundaries prevent exaggerated claims. Being AI-native does not mean removing humans from critical workflows or treating draft automation as a finished guarantee.',
        ],
        bullets: [
          'It does not mean fully autonomous quality sign-off without human review.',
          'It does not mean claiming completed internal platforms or tools that are still planned.',
          'It does not mean substituting generated approximations where authentic human or licensed source data is required.',
          'It does not mean replacing legal, privacy, or compliance review with automated prompts.',
        ],
      },
    ],
    relatedSlugs: [
      'why-high-quality-data-matters-for-ai',
      'role-of-human-intelligence-in-ai-development',
    ],
    relatedCapabilitySlug: 'ai-data-intelligence',
  },
];

export const INSIGHT_VIDEOS: InsightVideo[] = [
  {
    id: 'vid-data-workflows',
    slug: 'explaining-ai-data-workflows',
    type: 'video',
    title: 'How Connected AI Data Workflows Fit Together',
    description:
      'Placeholder video entry outlining how sourcing, rights review, preparation, human annotation, evaluation, and delivery connect.',
    category: 'AI Data & Datasets',
    isDemo: true,
    publishedDate: null,
    durationLabel: 'Duration TBD',
    videoUrl: null,
    posterUrl: null,
    featured: true,
    topics: ['Data Sourcing', 'Rights Check', 'Annotation', 'Quality Review'],
    transcriptSummary:
      'Planned explainer walkthrough introducing each stage of a structured AI data lifecycle in plain language. No video file is currently attached to this placeholder slot.',
    relatedSlugs: [
      'why-high-quality-data-matters-for-ai',
      'dataset-quality-and-consistency-fundamentals',
    ],
    relatedCapabilitySlug: 'data-engineering-operations',
  },
  {
    id: 'vid-video-tracking',
    slug: 'video-segmentation-and-object-tracking-walkthrough',
    type: 'video',
    title: 'Video Segmentation & Object Tracking Walkthrough',
    description:
      'Placeholder video slot designed to demonstrate splitting long clips into scenes, drawing bounding boxes, and keeping track IDs steady.',
    category: 'Video Intelligence',
    isDemo: true,
    publishedDate: null,
    durationLabel: 'Duration TBD',
    videoUrl: null,
    posterUrl: null,
    topics: ['Scene Segmentation', 'Bounding Boxes', 'Object Tracking', 'Timestamps'],
    transcriptSummary:
      'Reserved slot for a future visual walkthrough showing frame-by-frame object tracking and timeline review. Supply a real video URL in insightsData.ts to enable inline playback.',
    relatedSlugs: [
      'video-annotation-and-temporal-data-guide',
      'bounding-boxes-and-image-segmentation-explained',
    ],
    relatedCapabilitySlug: 'ai-agent-multimodal-intelligence',
  },
  {
    id: 'vid-audio-multilingual',
    slug: 'audio-transcription-and-multilingual-review-overview',
    type: 'video',
    title: 'Audio Transcription & Multilingual Review Overview',
    description:
      'Placeholder video slot explaining speaker turns, timestamps, code-switching notes, and regional language review habits.',
    category: 'Audio & Multilingual AI',
    isDemo: true,
    publishedDate: null,
    durationLabel: 'Duration TBD',
    videoUrl: null,
    posterUrl: null,
    topics: ['Transcription', 'Translation', 'Regional Nuance', 'Audio QA'],
    transcriptSummary:
      'Reserved slot for a future audio and language intelligence explainer. No external video URL is linked or fabricated.',
    relatedSlugs: [
      'multilingual-datasets-and-regional-nuance',
      'role-of-human-intelligence-in-ai-development',
    ],
    relatedCapabilitySlug: 'language-intelligence',
  },
  {
    id: 'vid-human-eval-rubrics',
    slug: 'how-human-evaluation-rubrics-work',
    type: 'video',
    title: 'How Human Evaluation Rubrics Work in Practice',
    description:
      'Placeholder video slot showing how scoring checklists turn subjective feedback into clear, repeatable AI quality notes.',
    category: 'Human Feedback & AI Evaluation',
    isDemo: true,
    publishedDate: null,
    durationLabel: 'Duration TBD',
    videoUrl: null,
    posterUrl: null,
    topics: ['Evaluation Rubrics', 'Human Review', 'Error Analysis'],
    transcriptSummary:
      'Reserved slot for a future short guide covering rubric scoring and plain-language evaluation reporting. Attach a verified video file when produced.',
    relatedSlugs: [
      'human-in-the-loop-ai-evaluation-concepts',
      'role-of-human-intelligence-in-ai-development',
    ],
    relatedCapabilitySlug: 'ai-evaluation-quality',
  },
];

export const ALL_INSIGHT_ITEMS: InsightItem[] = [...INSIGHT_ARTICLES, ...INSIGHT_VIDEOS];

export function getArticleBySlug(slug: string): InsightArticle | undefined {
  return INSIGHT_ARTICLES.find((item) => item.slug === slug);
}

export function getVideoBySlug(slug: string): InsightVideo | undefined {
  return INSIGHT_VIDEOS.find((item) => item.slug === slug);
}

export function getRelatedInsightItems(slugs: string[]): InsightItem[] {
  return slugs
    .map((slug) => ALL_INSIGHT_ITEMS.find((item) => item.slug === slug))
    .filter((item): item is InsightItem => Boolean(item));
}

export function filterInsightItems<T extends InsightItem>(
  items: T[],
  options: {
    query?: string;
    category?: InsightCategory | 'All';
    type?: InsightContentType | 'all';
  }
): T[] {
  const q = (options.query ?? '').trim().toLowerCase();
  const cat = options.category ?? 'All';
  const type = options.type ?? 'all';

  return items.filter((item) => {
    if (cat !== 'All' && item.category !== cat) return false;
    if (type !== 'all' && item.type !== type) return false;
    if (q) {
      const haystack = `${item.title} ${item.description} ${item.category}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });
}
