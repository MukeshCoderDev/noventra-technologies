import { useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Box,
  Briefcase,
  Compass,
  Cpu,
  Database,
  FileSearch,
  FolderKanban,
  Info,
  KeyRound,
  ListChecks,
  Search,
  ShieldCheck,
  UserPlus,
  Wallet,
  X,
} from 'lucide-react';
import {
  getNiopModuleBySlug,
  NIOP_CHALLENGES,
  NIOP_CUSTOMER_BENEFITS,
  NIOP_LIFECYCLE_STEPS,
  NIOP_MODULES,
  NIOP_PRINCIPLES,
  resolveNiopModuleName,
  type NiopIconKey,
  type NiopModuleStatus,
} from '../../data/niopData';
import { NoventraLogo } from '../NoventraLogo';
import { NiopArchitectureExplorer } from './NiopArchitectureExplorer';
import { NiopFAQ } from './NiopFAQ';
import { NiopModuleDetail } from './NiopModuleDetail';
import { NiopStatusBadge } from './NiopStatusBadge';

interface NiopPageProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: () => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
  onGoCareers: () => void;
}

const STATUS_TABS: ('All' | NiopModuleStatus)[] = ['All', 'Planned', 'In development', 'Implemented'];

function ModuleIcon({ name, className }: { name: NiopIconKey; className?: string }) {
  switch (name) {
    case 'key-round':
      return <KeyRound className={className} strokeWidth={1.7} />;
    case 'briefcase':
      return <Briefcase className={className} strokeWidth={1.7} />;
    case 'user-plus':
      return <UserPlus className={className} strokeWidth={1.7} />;
    case 'database':
      return <Database className={className} strokeWidth={1.7} />;
    case 'list-checks':
      return <ListChecks className={className} strokeWidth={1.7} />;
    case 'shield-check':
      return <ShieldCheck className={className} strokeWidth={1.7} />;
    case 'folder-kanban':
      return <FolderKanban className={className} strokeWidth={1.7} />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={1.7} />;
    case 'book-open':
      return <BookOpen className={className} strokeWidth={1.7} />;
    case 'wallet':
      return <Wallet className={className} strokeWidth={1.7} />;
    case 'file-search':
      return <FileSearch className={className} strokeWidth={1.7} />;
    case 'box':
      return <Box className={className} strokeWidth={1.7} />;
  }
}

export function NiopPage({
  selectedSlug,
  onSelectSlug,
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoCareers,
}: NiopPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | NiopModuleStatus>('All');

  const activeModule = useMemo(
    () => (selectedSlug ? getNiopModuleBySlug(selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return NIOP_MODULES.filter((mod) => {
      if (statusFilter !== 'All' && mod.status !== statusFilter) return false;
      if (q) {
        const haystack = [
          mod.name,
          mod.purpose,
          mod.simpleExplanation,
          ...mod.responsibilities,
          ...mod.informationManaged,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, statusFilter]);

  const handleOpenModule = (slug: string) => {
    onSelectSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigateHref = (href: string) => {
    if (href === '#/careers') onGoCareers();
    else if (href === '#/ecosystem') onGoEcosystem();
    else if (href === '#/capabilities') onGoCapabilities();
    else if (href === '#/solutions') onGoSolutions();
    else if (href === '#/how-we-work') onGoHowWeWork();
    else if (href.startsWith('#')) onGoHome(href);
  };

  // Explicit Not Found state for unknown #/niop/:slug
  if (selectedSlug && !activeModule) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            NIOP module not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested module path (<span className="font-mono-tech">{selectedSlug}</span>) does
            not match one of the twelve planned NIOP modules.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to NIOP Platform</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <NiopFooter
          onGoHome={onGoHome}
          onGoEcosystem={onGoEcosystem}
          onGoCapabilities={onGoCapabilities}
          onGoSolutions={onGoSolutions}
          onGoHowWeWork={onGoHowWeWork}
          onGoCareers={onGoCareers}
        />
      </div>
    );
  }

  // Module Detail View
  if (activeModule) {
    return (
      <div className="bg-[#FDF6ED]">
        <NiopModuleDetail
          module={activeModule}
          onBack={() => {
            onSelectSlug(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenModule={handleOpenModule}
          onNavigateHref={handleNavigateHref}
        />
        <NiopFooter
          onGoHome={onGoHome}
          onGoEcosystem={onGoEcosystem}
          onGoCapabilities={onGoCapabilities}
          onGoSolutions={onGoSolutions}
          onGoHowWeWork={onGoHowWeWork}
          onGoCareers={onGoCareers}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* Hero */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                NIOP PLATFORM · Noventra Internal Operating Platform
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              One Operating System. Connected <span className="text-[#BD7D22]">Intelligence</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[58ch]">
              As Noventra grows, its people, projects, data workflows and operations need to work
              together. <strong>NIOP</strong> is our vision for a connected internal operating
              platform designed to bring these activities into one organised environment.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('niop-architecture')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Explore Proposed Architecture</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('niop-modules')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>View All 12 Planned Modules</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437] max-w-3xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Evolving internal platform vision:</strong> NIOP
              is <strong>not</strong> a launched or commercially available software product. All 12
              internal operating modules shown here are transparently labelled <em>Planned</em>.
            </p>
          </div>
        </div>
      </section>

      {/* Why We Are Building NIOP */}
      <section className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                WHY WE ARE BUILDING NIOP
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Operational Challenges as a Company <span className="text-[#BD7D22]">Grows</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
              When teams grow quickly, work can become scattered. NIOP is intended to bring these
              needs together into one connected operating environment—these are challenges we are
              planning for, not problems we claim are already solved.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {NIOP_CHALLENGES.map((item, idx) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6"
              >
                <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <h3 className="mt-2 font-editorial font-normal text-[20px] leading-snug text-[#0B2326]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#4B4437]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Architecture Explorer */}
      <NiopArchitectureExplorer onOpenModule={handleOpenModule} />

      {/* 12 Planned Core Operating Modules */}
      <section id="niop-modules" className="bg-[#FDF6ED] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Core Operating Modules
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Twelve Planned <span className="text-[#BD7D22]">Operating Modules</span>.
            </h2>
          </div>

          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#084145]/65"
                aria-hidden="true"
              />
              <label htmlFor="niop-module-search" className="sr-only">
                Search NIOP modules
              </label>
              <input
                id="niop-module-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search modules, e.g. audit, talent, gateway"
                className="w-full rounded-full border border-[#DDD3BD] bg-white pl-10 pr-9 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#7A7160] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear module search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#625949] hover:text-[#0B2326]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-white p-1 w-fit"
              role="tablist"
              aria-label="Filter NIOP modules by status"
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

          {filteredModules.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#E7DEC8] bg-white px-6 py-14 text-center">
              <p className="font-editorial font-normal text-[24px] text-[#0B2326]">
                No modules match &ldquo;{statusFilter === 'All' ? searchQuery : statusFilter}&rdquo;.
              </p>
              <p className="mt-2 text-[14.5px] text-[#4B4437]">
                {statusFilter === 'Implemented' || statusFilter === 'In development'
                  ? `No internal NIOP modules are marked ${statusFilter} yet—all 12 modules are transparently labelled Planned.`
                  : 'Try clearing your search or selecting All.'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setStatusFilter('All');
                }}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED] hover:bg-[#084145]/5 px-5 py-2 text-[13.5px] font-medium text-[#084145] transition-colors"
              >
                Show all 12 planned modules
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModules.map((mod) => (
                <article
                  key={mod.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#084145]/35 hover:shadow-[0_14px_30px_-18px_rgba(8,65,69,0.2)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF6ED] border border-[#E7DEC8] group-hover:border-[#BD7D22]/40 transition-colors">
                        <ModuleIcon name={mod.icon} className="h-4.5 w-4.5 text-[#084145]" />
                      </span>
                      <NiopStatusBadge status={mod.status} compact />
                    </div>

                    <p className="mt-4 font-mono-tech text-[11px] text-[#BD7D22]">
                      Module {mod.number}
                    </p>
                    <h3 className="mt-1 font-editorial font-normal text-[24px] leading-snug text-[#0B2326]">
                      {mod.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#313E3E]">
                      {mod.purpose}
                    </p>
                    <p className="mt-2 text-[13px] leading-[1.55] text-[#4B4437]">
                      {mod.simpleExplanation}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E7DEC8] flex flex-wrap gap-1.5">
                      {mod.responsibilities.slice(0, 4).map((resp) => (
                        <span
                          key={resp}
                          className="rounded-full bg-[#FAF5EB] border border-[#E7DEC8] px-2.5 py-0.5 text-[11.5px] text-[#4B4437]"
                        >
                          {resp}
                        </span>
                      ))}
                      {mod.responsibilities.length > 4 && (
                        <span className="px-1.5 py-0.5 font-mono-tech text-[11px] text-[#625949]">
                          +{mod.responsibilities.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E7DEC8] flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() => handleOpenModule(mod.slug)}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                    >
                      <span>View module details</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Operating Lifecycle Example */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Illustrative Operating Lifecycle
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              How a Project Could Move Through <span className="text-[#BD7D22]">NIOP</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
              Hypothetical example: a customer requests a video annotation project. This is an{' '}
              <strong>illustrative future workflow</strong>—these steps do not currently run inside
              a working NIOP application.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {NIOP_LIFECYCLE_STEPS.map((step) => (
              <div
                key={step.stepNumber}
                className="flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/65 p-6"
              >
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                    {step.code}
                  </span>
                  <h3 className="mt-1.5 font-editorial font-normal text-[23px] leading-snug text-[#0B2326]">
                    {step.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-relaxed text-[#4B4437]">
                    {step.description}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-[#E7DEC8] flex flex-wrap gap-1.5">
                  {step.moduleSlugs.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => handleOpenModule(slug)}
                      className="rounded-full border border-[#DDD3BD] bg-white hover:border-[#084145] hover:text-[#084145] px-2.5 py-0.5 text-[11px] font-medium text-[#625949] transition-colors"
                    >
                      {resolveNiopModuleName(slug)}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Architecture Principles */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Platform Architecture Principles
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Intended Design <span className="text-[#BD7D22]">Principles</span>.
            </h2>
            <p className="mt-3 text-[14.5px] text-[#4B4437]">
              These guide how NIOP is planned—they do not imply the architecture has passed external
              security or performance audits.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {NIOP_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono-tech text-[12px] text-[#BD7D22]">{item.number}</span>
                  <h3 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                    {item.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-[15px] leading-[1.62] text-[#313E3E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-10 rounded-3xl border border-dashed border-[#CBBFA3] bg-white p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Internal Platform Confidentiality
              </p>
              <span className="rounded-full border border-[#CBBFA3] bg-[#FAF5EB] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#5C5343]">
                Planned · Private
              </span>
            </div>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[#313E3E] max-w-3xl">
              NIOP is planned as an internal software environment separate from this public
              website and is not currently live or offered as a SaaS product. Technical stack
              choices, internal workflows, and implementation plans are intentionally kept private.
            </p>
          </div>
        </div>
      </section>

      {/* What This Means for Customers */}
      <section id="niop-customer-value" className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                DESIGNED TO SUPPORT RELIABLE DELIVERY
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              What This Means for <span className="text-[#BD7D22]">Customers</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.62] text-[#313E3E]">
              Internal operational discipline exists for one purpose: supporting clear, lawful,
              human-reviewed AI data and evaluation work for the organisations we serve.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {NIOP_CUSTOMER_BENEFITS.map((benefit) => (
              <div
                key={benefit.label}
                className="flex flex-col rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB]/70 p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                    {benefit.label}
                  </span>
                </div>
                <h3 className="mt-2.5 font-editorial font-normal text-[21px] leading-snug text-[#0B2326]">
                  {benefit.title}
                </h3>
                <ul className="mt-4 space-y-2 text-[13px] text-[#313E3E]">
                  {benefit.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#084145] shrink-0"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* NIOP and the Noventra Ecosystem */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12">
            <div className="max-w-3xl">
              <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Business Ecosystem vs. Internal Platform
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.14] text-[#0B2326]">
                NIOP and the Noventra <span className="text-[#BD7D22]">Ecosystem</span>.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.65] text-[#313E3E]">
                The <strong>Global AI Ecosystem</strong> describes how Noventra&apos;s public
                business capabilities work together. <strong>NIOP</strong> is the intended internal
                platform for managing the people, projects, data workflows and operations behind
                those capabilities.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
              {[
                { label: 'Global AI Ecosystem', action: onGoEcosystem },
                { label: 'AI Capabilities', action: onGoCapabilities },
                { label: 'Solutions & Use Cases', action: onGoSolutions },
                { label: 'How We Work', action: onGoHowWeWork },
                { label: 'Careers', action: onGoCareers },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={() => {
                    link.action();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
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

      {/* FAQ */}
      <NiopFAQ />

      {/* Closing CTA */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                NIOP Vision
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.7rem)] leading-[1.14] text-[#0B2326]">
                Building a More Connected <span className="text-[#BD7D22]">Future</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                NIOP represents our long-term vision for connecting people, data, technology and
                company operations in one organised environment.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={() => {
                  onGoEcosystem();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white transition-colors"
              >
                <span>Explore the Noventra Ecosystem</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onGoHome('#contact')}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/80 hover:bg-[#084145]/5 px-6 py-3.5 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Contact Noventra</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <NiopFooter
        onGoHome={onGoHome}
        onGoEcosystem={onGoEcosystem}
        onGoCapabilities={onGoCapabilities}
        onGoSolutions={onGoSolutions}
        onGoHowWeWork={onGoHowWeWork}
        onGoCareers={onGoCareers}
      />
    </div>
  );
}

function NiopFooter({
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: () => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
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
                  onClick={onGoEcosystem}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Global AI Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoCapabilities}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  AI Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoSolutions}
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
          <p>NIOP is a planned internal platform vision; all module statuses are kept transparent.</p>
        </div>
      </div>
    </footer>
  );
}
