import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Database,
  Eye,
  Info,
  Layers,
  MessageSquareText,
  Search,
  ShieldCheck,
  Users,
  X,
} from 'lucide-react';
import {
  CAPABILITY_MODULES,
  getCapabilityBySlug,
  type CapabilityIconKey,
  type CapabilityStatus,
} from '../../data/capabilitiesData';
import { NoventraLogo } from '../NoventraLogo';
import { CapabilityDetail } from './CapabilityDetail';
import { CapabilityStatusBadge } from './CapabilityStatusBadge';
import { ConnectedWorkflow } from './ConnectedWorkflow';
import { VideoAnnotationExample } from './VideoAnnotationExample';

interface CapabilitiesPageProps {
  selectedSlug: string | null;
  onSelectSlug: (slug: string | null) => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCareers: () => void;
}

const STATUS_TABS: ('All' | CapabilityStatus)[] = ['All', 'Available', 'In development', 'Planned'];

function ModuleIcon({ name, className }: { name: CapabilityIconKey; className?: string }) {
  switch (name) {
    case 'database':
      return <Database className={className} strokeWidth={1.7} />;
    case 'users':
      return <Users className={className} strokeWidth={1.7} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.7} />;
    case 'message':
      return <MessageSquareText className={className} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.7} />;
    case 'eye':
      return <Eye className={className} strokeWidth={1.7} />;
  }
}

export function CapabilitiesPage({
  selectedSlug,
  onSelectSlug,
  onGoHome,
  onGoCareers,
}: CapabilitiesPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<'All' | CapabilityStatus>('All');

  const activeModule = useMemo(
    () => (selectedSlug ? getCapabilityBySlug(selectedSlug) : undefined),
    [selectedSlug]
  );

  const filteredModules = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return CAPABILITY_MODULES.filter((mod) => {
      if (statusFilter !== 'All' && mod.status !== statusFilter) return false;
      if (q) {
        const haystack = [
          mod.name,
          mod.shortTagline,
          mod.simpleExplanation,
          ...mod.services.map((s) => `${s.name} ${s.explanation}`),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [searchQuery, statusFilter]);

  const handleOpenCapability = (slug: string) => {
    onSelectSlug(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDiscussProject = () => {
    onGoHome('#contact');
  };

  // Explicit Not Found state if an unknown capability slug is visited
  if (selectedSlug && !activeModule) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Capability module not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested capability path (<span className="font-mono-tech">{selectedSlug}</span>)
            does not match a published module in our directory.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Capabilities Overview</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </section>
        <CapabilitiesFooter onGoHome={onGoHome} onGoCareers={onGoCareers} onOpenCapability={handleOpenCapability} />
      </div>
    );
  }

  // Individual Module Detail Route
  if (activeModule) {
    return (
      <div className="bg-[#FDF6ED]">
        <CapabilityDetail
          capability={activeModule}
          onBack={() => {
            onSelectSlug(null);
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          onOpenCapability={handleOpenCapability}
          onDiscussProject={handleDiscussProject}
        />
        <CapabilitiesFooter
          onGoHome={onGoHome}
          onGoCareers={onGoCareers}
          onOpenCapability={handleOpenCapability}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* Capabilities Overview Hero */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                AI Capabilities Directory
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,3.9vw,3.6rem)] text-[#0B2326]">
              The Capabilities Behind Better <span className="text-[#BD7D22]">AI</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.62] text-[#313E3E] max-w-[54ch]">
              Better AI needs quality data, skilled people, and AI-assisted yet human-governed
              processes. These six capability modules support Noventra&apos;s five business pillars
              across sourcing, human expertise, annotation, evaluation, and managed operations.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={handleDiscussProject}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Discuss Your AI Data Project</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('connected-workflow')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Explore Connected Workflow</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Transparent status notice */}
          <div className="mt-10 rounded-2xl border border-[#BD7D22]/35 bg-white/80 px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" />
            <p>
              <strong className="text-[#0B2326]">Transparent development status:</strong> Each
              module clearly separates capabilities labelled <em>Available</em>,{' '}
              <em>In development</em>, or <em>Planned</em>. Unconfirmed capabilities are not
              presented as launched commercial services.
            </p>
          </div>
        </div>
      </section>

      {/* Capability Modules Directory */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            {/* Search */}
            <div className="relative flex-1 max-w-md">
              <Search
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-[#084145]/65"
                aria-hidden="true"
              />
              <label htmlFor="capability-search" className="sr-only">
                Search capabilities and services
              </label>
              <input
                id="capability-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search capabilities, e.g. video, licensing, translation"
                className="w-full rounded-full border border-[#DDD3BD] bg-[#FDF6ED]/50 pl-10 pr-9 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#7A7160] focus:border-[#084145] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear capability search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full p-1 text-[#625949] hover:text-[#0B2326]"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Status Filter Tabs */}
            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-[#FAF5EB] p-1 w-fit"
              role="tablist"
              aria-label="Filter capabilities by development status"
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
            <div className="mt-10 rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] px-6 py-14 text-center">
              <p className="font-editorial font-normal text-[24px] text-[#0B2326]">
                No capability modules match your current filter.
              </p>
              <p className="mt-2 text-[14.5px] text-[#4B4437]">
                {statusFilter === 'Available'
                  ? 'No capability is marked as publicly confirmed Available yet.'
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
                Show all 6 modules
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredModules.map((mod) => (
                <article
                  key={mod.slug}
                  className="group flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/50 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-white hover:border-[#084145]/35 hover:shadow-[0_14px_30px_-18px_rgba(8,65,69,0.22)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E7DEC8] group-hover:border-[#BD7D22]/40 transition-colors">
                        <ModuleIcon name={mod.icon} className="h-4.5 w-4.5 text-[#084145]" />
                      </span>
                      <CapabilityStatusBadge status={mod.status} compact />
                    </div>

                    <p className="mt-5 font-mono-tech text-[11px] text-[#BD7D22]">
                      Module {mod.number}
                    </p>
                    <h2 className="mt-1 font-editorial font-normal text-[25px] leading-snug text-[#0B2326]">
                      {mod.name}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.6] text-[#313E3E]">
                      {mod.shortTagline}
                    </p>

                    <div className="mt-5 pt-4 border-t border-[#E7DEC8] flex flex-wrap gap-1.5">
                      {mod.services.slice(0, 4).map((service) => (
                        <span
                          key={service.name}
                          className="rounded-full bg-white border border-[#E7DEC8] px-2.5 py-1 text-[11.5px] text-[#4B4437]"
                        >
                          {service.name}
                        </span>
                      ))}
                      {mod.services.length > 4 && (
                        <span className="rounded-full px-2 py-1 text-[11.5px] font-mono-tech text-[#625949]">
                          +{mod.services.length - 4} more
                        </span>
                      )}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleOpenCapability(mod.slug)}
                    className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] group-hover:text-[#BD7D22] transition-colors w-fit"
                  >
                    <span>View capability details</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      <ConnectedWorkflow onOpenCapability={handleOpenCapability} />

      <VideoAnnotationExample />

      {/* Closing CTA */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Project Discussion
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.15] text-[#0B2326]">
                Discuss Your AI Data <span className="text-[#BD7D22]">Project</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.6] text-[#313E3E]">
                Tell us what kind of data, language, or evaluation work you need help planning. We
                will reply through our project discussion form with honest guidance on scope and
                readiness.
              </p>
            </div>
            <button
              type="button"
              onClick={handleDiscussProject}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white transition-colors shrink-0 w-fit"
            >
              <span>Discuss Your AI Data Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      <CapabilitiesFooter
        onGoHome={onGoHome}
        onGoCareers={onGoCareers}
        onOpenCapability={handleOpenCapability}
      />
    </div>
  );
}

function CapabilitiesFooter({
  onGoHome,
  onGoCareers,
  onOpenCapability,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoCareers: () => void;
  onOpenCapability: (slug: string) => void;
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
              Capability Modules
            </p>
            <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-[13.5px]">
              {CAPABILITY_MODULES.map((mod) => (
                <li key={mod.slug}>
                  <button
                    type="button"
                    onClick={() => onOpenCapability(mod.slug)}
                    className="hover:text-[#BD7D22] transition-colors text-left"
                  >
                    {mod.name}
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
                  Discuss a Project
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E7DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#625949]">
          <p>© {new Date().getFullYear()} Noventra Technologies. All rights reserved.</p>
          <p>Service availability statuses are maintained centrally and updated upon confirmation.</p>
        </div>
      </div>
    </footer>
  );
}
