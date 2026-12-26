import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Clock,
  Compass,
  Film,
  Info,
  PlayCircle,
  Search,
  X,
} from 'lucide-react';
import {
  ALL_INSIGHT_ITEMS,
  filterInsightItems,
  getArticleBySlug,
  getVideoBySlug,
  INSIGHT_ARTICLES,
  INSIGHT_CATEGORIES,
  INSIGHT_VIDEOS,
  type InsightCategory,
  type InsightContentType,
  type InsightItem,
} from '../../data/insightsData';
import { NoventraLogo } from '../NoventraLogo';
import { InsightArticleDetail } from './InsightArticleDetail';
import { ContentTypeBadge, DemoBadge } from './InsightBadges';
import { InsightVideoDetail } from './InsightVideoDetail';

export type InsightsRouteMode = 'index' | 'article' | 'video' | 'not-found';

interface InsightsPageProps {
  mode: InsightsRouteMode;
  slug: string | null;
  onGoInsights: () => void;
  onOpenArticle: (slug: string) => void;
  onOpenVideo: (slug: string) => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoEcosystem: () => void;
  onGoCompany: () => void;
  onGoCareers: () => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
}

const TYPE_TABS: { id: InsightContentType | 'all'; label: string }[] = [
  { id: 'all', label: 'All Content' },
  { id: 'article', label: 'Articles' },
  { id: 'research', label: 'Research & Analysis' },
  { id: 'video', label: 'Videos' },
];

export function InsightsPage({
  mode,
  slug,
  onGoInsights,
  onOpenArticle,
  onOpenVideo,
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoCompany,
  onGoCareers,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
}: InsightsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<InsightCategory | 'All'>('All');
  const [selectedType, setSelectedType] = useState<InsightContentType | 'all'>('all');

  const activeArticle = useMemo(
    () => (mode === 'article' && slug ? getArticleBySlug(slug) : undefined),
    [mode, slug]
  );

  const activeVideo = useMemo(
    () => (mode === 'video' && slug ? getVideoBySlug(slug) : undefined),
    [mode, slug]
  );

  const handleOpenItem = (item: InsightItem) => {
    if (item.type === 'video') {
      onOpenVideo(item.slug);
    } else {
      onOpenArticle(item.slug);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const featuredArticle = useMemo(
    () => INSIGHT_ARTICLES.find((a) => a.featured) ?? INSIGHT_ARTICLES[0],
    []
  );

  const featuredVideo = useMemo(
    () => INSIGHT_VIDEOS.find((v) => v.featured) ?? INSIGHT_VIDEOS[0],
    []
  );

  const filteredItems = useMemo(
    () =>
      filterInsightItems(ALL_INSIGHT_ITEMS, {
        query: searchQuery,
        category: selectedCategory,
        type: selectedType,
      }),
    [searchQuery, selectedCategory, selectedType]
  );

  const filteredResearch = useMemo(
    () => INSIGHT_ARTICLES.filter((item) => item.type === 'research'),
    []
  );

  const hasActiveFilters =
    searchQuery.trim().length > 0 || selectedCategory !== 'All' || selectedType !== 'all';

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedType('all');
  };

  const footerProps = {
    onGoHome,
    onGoEcosystem,
    onGoCapabilities,
    onGoSolutions,
    onGoHowWeWork,
    onGoNiop,
    onGoCompany,
    onGoCareers,
  };

  // Not found state for unknown article, video, or subpath
  if (
    mode === 'not-found' ||
    (mode === 'article' && !activeArticle) ||
    (mode === 'video' && !activeVideo)
  ) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Content item not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested content path{' '}
            {slug && <span className="font-mono-tech">({slug}) </span>}
            does not match an entry in the Insights, Research &amp; Media library.
          </p>
          <button
            type="button"
            onClick={() => {
              onGoInsights();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Insights, Research &amp; Media</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <InsightsFooter {...footerProps} />
      </div>
    );
  }

  // Individual Article / Research Detail
  if (mode === 'article' && activeArticle) {
    return (
      <div className="bg-[#FDF6ED]">
        <InsightArticleDetail
          article={activeArticle}
          onBack={() => {
            onGoInsights();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenItem={handleOpenItem}
          onGoCapabilities={onGoCapabilities}
        />
        <InsightsFooter {...footerProps} />
      </div>
    );
  }

  // Individual Video Detail
  if (mode === 'video' && activeVideo) {
    return (
      <div className="bg-[#FDF6ED]">
        <InsightVideoDetail
          video={activeVideo}
          onBack={() => {
            onGoInsights();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenItem={handleOpenItem}
          onGoCapabilities={onGoCapabilities}
        />
        <InsightsFooter {...footerProps} />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* A. Hero / Introduction */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                INSIGHTS · RESEARCH · MEDIA
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              Ideas &amp; Explainers on{' '}
              <span className="text-[#BD7D22]">AI Data &amp; Human Intelligence</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[60ch]">
              Noventra&apos;s knowledge and media library introduces concepts across AI-native data
              and intelligence operations—spanning data sourcing and licensing, human expertise,
              annotation, evaluation, managed operations, and future company updates—structured to
              grow cleanly with real publications over time.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('insights-library')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Browse All Content</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('insights-research')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Research &amp; Analysis</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('insights-media')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Media &amp; Video Library</span>
                <PlayCircle className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437] max-w-4xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Demonstration content notice:</strong> All articles,
              research briefs, and video slots currently listed here are clearly marked{' '}
              <em>Demo Content</em> or <em>Placeholder Video Slot</em>. No fictional research
              results, statistics, interviews, announcements, or fake video links are presented as
              published Noventra releases.
            </p>
          </div>
        </div>
      </section>

      {/* Featured Content Area */}
      <section className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Featured Content
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            Start With the <span className="text-[#BD7D22]">Fundamentals</span>.
          </h2>

          <div className="mt-9 grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Featured Research / Article */}
            <article className="lg:col-span-7 flex flex-col justify-between rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <ContentTypeBadge type={featuredArticle.type} />
                  <span className="rounded-full bg-[#FAF5EB] border border-[#E7DEC8] px-2.5 py-0.5 text-[11.5px] font-medium text-[#4B4437]">
                    {featuredArticle.category}
                  </span>
                  <DemoBadge label="Demo Content" />
                </div>
                <h3 className="mt-5 font-editorial font-normal text-[clamp(1.65rem,2.6vw,2.3rem)] leading-[1.18] text-[#0B2326]">
                  {featuredArticle.title}
                </h3>
                <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                  {featuredArticle.description}
                </p>
              </div>
              <div className="mt-7 pt-5 border-t border-[#E7DEC8] flex flex-wrap items-center justify-between gap-4">
                <span className="inline-flex items-center gap-1.5 text-[13px] text-[#625949]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  {featuredArticle.readingTime ?? 'Draft'}
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenItem(featuredArticle)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors"
                >
                  <span>Read featured brief</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Featured Video Slot */}
            <article className="lg:col-span-5 flex flex-col justify-between rounded-3xl border border-dashed border-[#CBBFA3] bg-[#FDF6ED] p-7 sm:p-8">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <ContentTypeBadge type="video" />
                  <DemoBadge label="Placeholder Slot" />
                </div>

                <div className="mt-5 rounded-2xl border border-[#E7DEC8] bg-white px-5 py-8 text-center">
                  <Film className="h-7 w-7 text-[#084145] mx-auto" strokeWidth={1.6} aria-hidden="true" />
                  <p className="mt-2.5 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#8F5C14]">
                    Video asset pending
                  </p>
                </div>

                <h3 className="mt-5 font-editorial font-normal text-[24px] leading-snug text-[#0B2326]">
                  {featuredVideo.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">
                  {featuredVideo.description}
                </p>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7DEC8] flex items-center justify-between gap-3">
                <span className="text-[12.5px] font-mono-tech text-[#625949]">
                  {featuredVideo.durationLabel ?? 'Duration TBD'}
                </span>
                <button
                  type="button"
                  onClick={() => handleOpenItem(featuredVideo)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors"
                >
                  <span>Open video slot</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* B, C & F. Search, Content Type Filters, 9 Categories & Latest Insights */}
      <section id="insights-library" className="scroll-mt-[84px] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                  Latest Insights &amp; Full Library
                </p>
              </div>
              <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
                Browse by Topic or <span className="text-[#BD7D22]">Format</span>.
              </h2>
            </div>

            <p className="text-[13.5px] font-mono-tech text-[#625949] shrink-0">
              Showing {filteredItems.length} of {ALL_INSIGHT_ITEMS.length} demo items
            </p>
          </div>

          {/* Search + Type Filter */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#084145]/65"
                aria-hidden="true"
              />
              <label htmlFor="insights-search" className="sr-only">
                Search insights, research, and videos
              </label>
              <input
                id="insights-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search title or description..."
                className="w-full rounded-full border border-[#DDD3BD] bg-white pl-10 pr-9 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#7A7160] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#625949] hover:text-[#0B2326]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div
                className="inline-flex flex-wrap items-center gap-1 rounded-full border border-[#E7DEC8] bg-white p-1"
                role="tablist"
                aria-label="Filter content by type"
              >
                {TYPE_TABS.map((tab) => {
                  const selected = selectedType === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setSelectedType(tab.id)}
                      className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                        selected
                          ? 'bg-[#084145] text-white'
                          : 'text-[#4B4437] hover:text-[#0B2326]'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-full border border-[#DDD3BD] bg-white hover:border-[#084145] px-3.5 py-1.5 text-[12.5px] font-medium text-[#084145] transition-colors"
                >
                  Clear filters
                </button>
              )}
            </div>
          </div>

          {/* 9 Category Pills */}
          <div className="mt-5 flex flex-wrap gap-2" aria-label="Filter content by category">
            <button
              type="button"
              onClick={() => setSelectedCategory('All')}
              className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                selectedCategory === 'All'
                  ? 'border-[#084145] bg-[#084145] text-white'
                  : 'border-[#E7DEC8] bg-white text-[#4B4437] hover:border-[#084145]/45 hover:text-[#0B2326]'
              }`}
            >
              All Categories
            </button>
            {INSIGHT_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full border px-3.5 py-1.5 text-[12.5px] font-medium transition-colors ${
                    active
                      ? 'border-[#084145] bg-[#084145] text-white'
                      : 'border-[#E7DEC8] bg-white text-[#4B4437] hover:border-[#084145]/45 hover:text-[#0B2326]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Results Grid or Empty State */}
          {filteredItems.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#E7DEC8] bg-white px-6 py-14 text-center">
              <p className="font-editorial font-normal text-[25px] text-[#0B2326]">
                No matching content found.
              </p>
              <p className="mt-2 text-[14.5px] text-[#4B4437] max-w-md mx-auto">
                No demo articles, research briefs, or videos match your current search and filter
                combination. Try broadening your query or clearing filters.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors"
              >
                Clear all filters
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredItems.map((item) => {
                const isVideo = item.type === 'video';
                return (
                  <article
                    key={item.id}
                    className={`group flex flex-col justify-between rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                      isVideo
                        ? 'border-dashed border-[#CBBFA3] bg-[#FAF5EB]/80 hover:border-[#084145]/50'
                        : 'border-[#E7DEC8] bg-white hover:border-[#084145]/35 hover:shadow-[0_14px_30px_-18px_rgba(8,65,69,0.2)]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <ContentTypeBadge type={item.type} />
                        <DemoBadge label={isVideo ? 'Video Slot' : 'Demo'} />
                      </div>

                      <p className="mt-4 text-[11.5px] font-medium text-[#8F5C14]">
                        {item.category}
                      </p>

                      <h3 className="mt-1.5 font-editorial font-normal text-[23px] leading-snug text-[#0B2326]">
                        {item.title}
                      </h3>

                      <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B4437]">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#E7DEC8] flex items-center justify-between gap-3">
                      <span className="text-[12px] font-mono-tech text-[#625949]">
                        {item.type === 'video'
                          ? item.durationLabel ?? 'Duration TBD'
                          : item.readingTime ?? 'Draft'}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleOpenItem(item)}
                        className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                      >
                        <span>{isVideo ? 'View video slot' : 'Read more'}</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* D. Research & Analysis Area */}
      <section id="insights-research" className="scroll-mt-[84px] bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Research &amp; Analysis
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Core Concepts in <span className="text-[#BD7D22]">AI Data</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              Educational briefs explaining foundational topics in data quality, human judgement,
              video timelines, licensing, and operations. These are conceptual explainers—not
              original empirical research publications.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {filteredResearch.map((brief, idx) => (
              <div
                key={brief.id}
                className="py-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center"
              >
                <div className="lg:col-span-4 flex items-baseline gap-4">
                  <span className="font-mono-tech text-[12px] text-[#BD7D22]">
                    0{idx + 1}
                  </span>
                  <div>
                    <p className="text-[11.5px] font-medium text-[#625949]">{brief.category}</p>
                    <h3 className="mt-0.5 font-editorial font-normal text-[22px] leading-snug text-[#0B2326]">
                      {brief.title}
                    </h3>
                  </div>
                </div>
                <p className="lg:col-span-5 text-[14.5px] leading-[1.6] text-[#4B4437]">
                  {brief.description}
                </p>
                <div className="lg:col-span-3 flex lg:justify-end">
                  <button
                    type="button"
                    onClick={() => handleOpenItem(brief)}
                    className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors"
                  >
                    <span>Open brief</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. Media & Video Library */}
      <section id="insights-media" className="scroll-mt-[84px] bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Media &amp; Video Library
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Video Walk-Throughs &amp; <span className="text-[#BD7D22]">Explainers</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              Dedicated video slots structured for real HTML5 playback once verified video assets
              are uploaded. No external placeholder video URLs are linked.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-6">
            {INSIGHT_VIDEOS.map((video) => {
              const ready = Boolean(video.videoUrl);
              return (
                <article
                  key={video.id}
                  className="flex flex-col justify-between rounded-3xl border border-dashed border-[#CBBFA3] bg-white p-6 sm:p-7"
                >
                  <div>
                    <div className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] px-5 py-9 text-center">
                      <Film
                        className="h-7 w-7 text-[#084145] mx-auto"
                        strokeWidth={1.6}
                        aria-hidden="true"
                      />
                      <p className="mt-2 font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#625949]">
                        {ready ? 'Playable video ready' : 'Placeholder · Asset pending'}
                      </p>
                    </div>

                    <div className="mt-5 flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[#FAF5EB] border border-[#E7DEC8] px-2.5 py-0.5 text-[11.5px] font-medium text-[#4B4437]">
                        {video.category}
                      </span>
                      <span className="text-[11.5px] font-mono-tech text-[#625949]">
                        {video.durationLabel ?? 'Duration TBD'}
                      </span>
                    </div>

                    <h3 className="mt-3 font-editorial font-normal text-[23px] leading-snug text-[#0B2326]">
                      {video.title}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">
                      {video.description}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E7DEC8] flex items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-1.5">
                      {video.topics.slice(0, 2).map((t) => (
                        <span
                          key={t}
                          className="rounded-full bg-[#FDF6ED] border border-[#E7DEC8] px-2 py-0.5 text-[11px] text-[#4B4437]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => handleOpenItem(video)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] whitespace-nowrap shrink-0 transition-colors"
                    >
                      <span>{ready ? 'Watch video' : 'Open slot'}</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* I. Closing Section */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Explore Noventra
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.14] text-[#0B2326]">
                Continue Exploring Our <span className="text-[#BD7D22]">Ecosystem</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                Move from conceptual explainers to Noventra&apos;s connected capabilities, company
                principles, talent community, or project scoping enquiry.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {[
                {
                  label: 'AI Capabilities',
                  action: () => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Global AI Ecosystem',
                  action: () => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Company / About',
                  action: () => {
                    onGoCompany();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Careers',
                  action: () => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Contact / Enquiry',
                  action: () => onGoHome('#contact'),
                },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="inline-flex items-center justify-between gap-2 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] hover:bg-[#084145] hover:border-[#084145] hover:text-white px-4 py-3.5 text-[13.5px] font-medium text-[#0B2326] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <InsightsFooter {...footerProps} />
    </div>
  );
}

function InsightsFooter({
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
  onGoCompany,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: (slug?: string) => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
  onGoCompany: () => void;
  onGoCareers: () => void;
}) {
  return (
    <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <NoventraLogo variant="dark" />
            <p className="mt-4 text-[14.5px] font-medium text-[#0B2326]">
              Human intelligence powering better AI.
            </p>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Building the intelligence behind tomorrow.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Applications
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Global AI Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  AI Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoSolutions();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Solutions &amp; Use Cases
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoHowWeWork}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  How We Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoNiop();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  NIOP Platform
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Company
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => onGoHome()}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Homepage
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCompany();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Company / About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Careers
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoHome('#contact')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E7DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#625949]">
          <p>© {new Date().getFullYear()} Noventra Technologies. All rights reserved.</p>
          <p>All articles, briefs, and video slots are clearly labelled demonstration entries.</p>
        </div>
      </div>
    </footer>
  );
}
