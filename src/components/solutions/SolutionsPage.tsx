import { useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Compass,
  FolderKanban,
  Image as ImageIcon,
  Info,
  Languages,
  Mic,
  Search,
  ShieldCheck,
  Video,
  X,
} from 'lucide-react';
import type { CapabilityStatus } from '../../data/capabilitiesData';
import {
  getSolutionBySlug,
  QUALITY_PRACTICE_PRINCIPLES,
  resolveCapabilityLabel,
  SOLUTION_CATEGORIES,
  SOLUTION_DELIVERY_STEPS,
  type SolutionIconKey,
} from '../../data/solutionsData';
import { NoventraLogo } from '../NoventraLogo';
import { CapabilityStatusBadge } from '../capabilities/CapabilityStatusBadge';
import { ChallengeExplorer } from './ChallengeExplorer';
import { IndustryUseCases } from './IndustryUseCases';
import { SolutionDetail } from './SolutionDetail';

interface SolutionsPageProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoEcosystem: () => void;
  onGoCareers: () => void;
}

const STATUS_TABS: ('All' | CapabilityStatus)[] = ['All', 'Available', 'In development', 'Planned'];

function SolutionIcon({ name, className }: { name: SolutionIconKey; className?: string }) {
  switch (name) {
    case 'image':
      return <ImageIcon className={className} strokeWidth={1.7} />;
    case 'video':
      return <Video className={className} strokeWidth={1.7} />;
    case 'mic':
      return <Mic className={className} strokeWidth={1.7} />;
    case 'languages':
      return <Languages className={className} strokeWidth={1.7} />;
    case 'shield-check':
      return <ShieldCheck className={className} strokeWidth={1.7} />;
    case 'folder-kanban':
      return <FolderKanban className={className} strokeWidth={1.7} />;
  }
}

export function SolutionsPage({
  selectedSlug,
  onSelectSlug,
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoCareers,
}: SolutionsPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CapabilityStatus>('All');

  const activeSolution = useMemo(
    () => (selectedSlug ? getSolutionBySlug(selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredSolutions = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return SOLUTION_CATEGORIES.filter((sol) => {
      if (statusFilter !== 'All' && sol.status !== statusFilter) return false;
      if (q) {
        const haystack = [
          sol.name,
          sol.shortSummary,
          sol.customerChallenge,
          ...sol.howNoventraHelps,
          ...sol.deliverables,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, statusFilter]);

  const handleOpenSolution = (slug: string) => {
    onSelectSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCapability = (slug: string) => {
    onGoCapabilities(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDiscussProject = () => {
    onGoHome('#contact');
  };

  // Explicit Not Found state for unknown #/solutions/:slug paths
  if (selectedSlug && !activeSolution) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Solution page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested solution path (<span className="font-mono-tech">{selectedSlug}</span>)
            does not match a published category.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Solutions &amp; Use Cases</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <SolutionsFooter
          onGoHome={onGoHome}
          onGoCapabilities={onGoCapabilities}
          onGoEcosystem={onGoEcosystem}
          onGoCareers={onGoCareers}
          onOpenSolution={handleOpenSolution}
        />
      </div>
    );
  }

  // Individual Solution Detail Route
  if (activeSolution) {
    return (
      <div className="bg-[#FDF6ED]">
        <SolutionDetail
          solution={activeSolution}
          onBack={() => {
            onSelectSlug(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenSolution={handleOpenSolution}
          onOpenCapability={handleOpenCapability}
          onDiscussProject={handleDiscussProject}
        />
        <SolutionsFooter
          onGoHome={onGoHome}
          onGoCapabilities={onGoCapabilities}
          onGoEcosystem={onGoEcosystem}
          onGoCareers={onGoCareers}
          onOpenSolution={handleOpenSolution}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* Hero Section */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                SOLUTIONS &amp; USE CASES
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              Helping Organisations Solve Real AI Data <span className="text-[#BD7D22]">Challenges</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[58ch]">
              Noventra manages the complete requirement—not merely one isolated task. We bring
              together authorised sourcing, human expertise, structured preparation, and quality
              review across our five business pillars.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleDiscussProject}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('challenge-explorer')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Explore Common Challenges</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/35 bg-white/85 px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Plain-English scope &amp; status:</strong> Each
              solution explains the problem, why it matters, how Noventra could help, what the
              workflow looks like, and possible deliverables—along with transparent readiness
              labels (<em>Available</em>, <em>In development</em>, or <em>Planned</em>).
            </p>
          </div>
        </div>
      </section>

      {/* Six Solution Categories */}
      <section id="solution-categories" className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#084145]/65"
                aria-hidden="true"
              />
              <label htmlFor="solution-search" className="sr-only">
                Search solution categories
              </label>
              <input
                id="solution-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solutions, e.g. video, audio, evaluation"
                className="w-full rounded-full border border-[#DDD3BD] bg-[#FDF6ED]/50 pl-10 pr-9 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#7A7160] focus:border-[#084145] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear solution search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#625949] hover:text-[#0B2326]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-[#FAF5EB] p-1 w-fit"
              role="tablist"
              aria-label="Filter solutions by development status"
            >
              {STATUS_TABS.map((tab) => {
                const selected = statusFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => setStatusFilter(tab)}
                    className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                      selected
                        ? 'bg-[#084145] text-white'
                        : 'text-[#4B4437] hover:text-[#0B2326]'
                    }`}
                  >
                    {tab}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredSolutions.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] px-6 py-14 text-center">
              <p className="font-editorial font-normal text-[24px] text-[#0B2326]">
                No solution categories match your current filter.
              </p>
              <p className="mt-2 text-[14.5px] text-[#4B4437]">
                {statusFilter === 'Available'
                  ? 'No solution is labelled as publicly confirmed Available yet. Five are currently In development and one is Planned.'
                  : 'Try clearing your search or selecting All statuses.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-white hover:bg-[#084145]/5 px-5 py-2 text-[13.5px] font-medium text-[#084145] transition-colors"
              >
                Show all 6 solutions
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {filteredSolutions.map((sol) => (
                <article
                  key={sol.slug}
                  className="group flex flex-col justify-between rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED]/55 p-6 sm:p-8 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:border-[#084145]/35 hover:shadow-[0_14px_30px_-18px_rgba(8,65,69,0.22)]"
                >
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E7DEC8] group-hover:border-[#BD7D22]/40 transition-colors">
                          <SolutionIcon name={sol.icon} className="h-4.5 w-4.5 text-[#084145]" />
                        </span>
                        <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                          SOLUTION {sol.number}
                        </span>
                      </div>
                      <CapabilityStatusBadge status={sol.status} compact />
                    </div>

                    <h2 className="mt-5 font-editorial font-normal text-[26px] leading-snug text-[#0B2326]">
                      {sol.name}
                    </h2>

                    <div className="mt-3 rounded-xl border border-[#E7DEC8] bg-white px-4 py-3">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                        Customer problem
                      </p>
                      <p className="mt-1 text-[13.5px] leading-relaxed text-[#313E3E]">
                        {sol.customerChallenge}
                      </p>
                    </div>

                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                        How Noventra could help
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {sol.howNoventraHelps.slice(0, 5).map((item) => (
                          <span
                            key={item}
                            className="rounded-full bg-white border border-[#E7DEC8] px-2.5 py-1 text-[11.5px] text-[#4B4437]"
                          >
                            {item}
                          </span>
                        ))}
                        {sol.howNoventraHelps.length > 5 && (
                          <span className="rounded-full px-2 py-1 text-[11.5px] font-mono-tech text-[#625949]">
                            +{sol.howNoventraHelps.length - 5} more
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                        Possible deliverables
                      </p>
                      <p className="mt-1 text-[13px] leading-relaxed text-[#4B4437]">
                        {sol.deliverables.join(' · ')}
                      </p>
                    </div>

                    {sol.slug === 'dataset-preparation-operations' && sol.importantNote && (
                      <p className="mt-3 text-[12px] font-medium text-[#8F5C14]">
                        {sol.importantNote}
                      </p>
                    )}
                  </div>

                  <div className="mt-6 pt-4 border-t border-[#E7DEC8] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => handleOpenSolution(sol.slug)}
                      className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                    >
                      <span>View solution details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <button
                      type="button"
                      onClick={() => handleOpenCapability(sol.relatedCapabilitySlugs[0])}
                      className="text-[12.5px] font-medium text-[#625949] hover:text-[#084145] transition-colors"
                    >
                      Capability: {resolveCapabilityLabel(sol.relatedCapabilitySlugs[0])} →
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Interactive Customer Challenge Explorer */}
      <ChallengeExplorer
        onOpenSolution={handleOpenSolution}
        onOpenCapability={handleOpenCapability}
        onDiscussProject={handleDiscussProject}
      />

      {/* Industry Use Cases */}
      <IndustryUseCases
        onOpenSolution={handleOpenSolution}
        onOpenCapability={handleOpenCapability}
      />

      {/* How a Solution Becomes a Deliverable */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                From Problem to Deliverable
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              How a Solution Becomes a <span className="text-[#BD7D22]">Deliverable</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
              This illustrative workflow shows typical stages from initial discussion through final
              hand-off. The actual workflow depends on each project—we do not promise fixed delivery
              times, accuracy percentages, or standard project costs in advance.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {SOLUTION_DELIVERY_STEPS.map((item, idx) => (
              <div key={item.step} className="relative flex flex-col">
                <div className="flex-1 rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6">
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#BD7D22]">
                    Stage {item.step}
                  </span>
                  <h3 className="mt-2 font-editorial font-normal text-[21px] leading-snug text-[#0B2326]">
                    {item.label}
                  </h3>
                  <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B4437]">
                    {item.description}
                  </p>
                </div>
                {idx < SOLUTION_DELIVERY_STEPS.length - 1 && (
                  <div className="flex justify-center py-1 lg:hidden" aria-hidden="true">
                    <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality & Responsible Data Practices */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Quality &amp; Responsible Data Practices
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Intended Quality <span className="text-[#BD7D22]">Principles</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.62] text-[#313E3E]">
              The points below describe the intended operating principles that guide how Noventra
              designs workflows. They are <strong>principles</strong>, not claims of completed
              external audits, ISO certifications, or verified compliance badges.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {QUALITY_PRACTICE_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB]/70 p-5 sm:p-6"
              >
                <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                  {principle.number}
                </span>
                <h3 className="mt-2 font-editorial font-normal text-[20px] leading-snug text-[#0B2326]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B4437]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Discussion CTA */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Project Discussion
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.7rem)] leading-[1.14] text-[#0B2326]">
                Have an AI Data Challenge? Let&apos;s <span className="text-[#BD7D22]">Understand It</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                Tell us what you are building, what data you need and what challenges you are
                facing. Our team can explore whether Noventra&apos;s capabilities are a suitable
                fit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={handleDiscussProject}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onGoCapabilities();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/80 hover:bg-[#084145]/5 px-6 py-3.5 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Explore Our Capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <SolutionsFooter
        onGoHome={onGoHome}
        onGoCapabilities={onGoCapabilities}
        onGoEcosystem={onGoEcosystem}
        onGoCareers={onGoCareers}
        onOpenSolution={handleOpenSolution}
      />
    </div>
  );
}

function SolutionsFooter({
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoCareers,
  onOpenSolution,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoEcosystem: () => void;
  onGoCareers: () => void;
  onOpenSolution: (slug: string) => void;
}) {
  return (
    <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4">
            <NoventraLogo variant="dark" />
            <p className="mt-4 text-[14.5px] font-medium text-[#0B2326]">
              Human intelligence powering better AI.
            </p>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Building the intelligence behind tomorrow.
            </p>
          </div>

          <div className="md:col-span-5">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Solution Categories
            </p>
            <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-[13.5px]">
              {SOLUTION_CATEGORIES.map((sol) => (
                <li key={sol.slug}>
                  <button
                    type="button"
                    onClick={() => onOpenSolution(sol.slug)}
                    className="hover:text-[#BD7D22] transition-colors text-left"
                  >
                    {sol.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Explore Noventra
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
                  onClick={onGoEcosystem}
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
                  onClick={onGoCareers}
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
          <p>Industry and workflow examples are illustrative unless explicitly confirmed.</p>
        </div>
      </div>
    </footer>
  );
}
