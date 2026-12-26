import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Database,
  Eye,
  Info,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  CAPABILITY_MODULES,
  type CapabilityIconKey,
  type CapabilityStatus,
} from '../../data/capabilitiesData';
import {
  ECOSYSTEM_PRINCIPLES,
  getEcosystemModules,
  RELATED_DESTINATIONS,
  resolveCapabilityName,
  WHO_WE_WORK_WITH,
} from '../../data/ecosystemData';
import { NoventraLogo } from '../NoventraLogo';
import { CapabilityStatusBadge } from '../capabilities/CapabilityStatusBadge';
import { EcosystemDiagram } from './EcosystemDiagram';
import { EcosystemExample } from './EcosystemExample';

interface EcosystemPageProps {
  subpath: string | null;
  onGoEcosystem: () => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoSolutions: (slug?: string) => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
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

export function EcosystemPage({
  subpath,
  onGoEcosystem,
  onGoHome,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
  onGoCareers,
}: EcosystemPageProps) {
  const [statusFilter, setStatusFilter] = useState<'All' | CapabilityStatus>('All');
  const [highlightedSlug, setHighlightedSlug] = useState<string | null>(null);

  const ecosystemModules = useMemo(() => getEcosystemModules(), []);

  const visibleModules = useMemo(() => {
    if (statusFilter === 'All') return ecosystemModules;
    return ecosystemModules.filter((entry) => entry.module.status === statusFilter);
  }, [ecosystemModules, statusFilter]);

  const handleOpenCapability = (slug: string) => {
    onGoCapabilities(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleJumpToModule = (slug: string) => {
    setStatusFilter('All');
    setHighlightedSlug(slug);
    window.setTimeout(() => {
      const target = document.getElementById(`ecosystem-module-${slug}`);
      target?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 40);
    window.setTimeout(() => {
      setHighlightedSlug((current) => (current === slug ? null : current));
    }, 2400);
  };

  const handleDestinationClick = (href: string) => {
    if (href === '#/capabilities') {
      onGoCapabilities();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (href === '#/solutions') {
      onGoSolutions();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    if (href === '#/how-we-work') {
      onGoHowWeWork();
      return;
    }
    if (href === '#/niop') {
      onGoNiop();
      return;
    }
    if (href === '#/careers') {
      onGoCareers();
      return;
    }
    if (href.startsWith('#')) {
      onGoHome(href);
    }
  };

  // Explicit Not Found state for unexpected #/ecosystem/* sub-paths
  if (subpath) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Ecosystem page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested ecosystem path (<span className="font-mono-tech">{subpath}</span>) does
            not match a published section.
          </p>
          <button
            type="button"
            onClick={() => {
              onGoEcosystem();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Global AI Ecosystem</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <EcosystemFooter
          onGoHome={onGoHome}
          onGoCapabilities={onGoCapabilities}
          onGoCareers={onGoCareers}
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
                THE NOVENTRA GLOBAL AI ECOSYSTEM
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              One Connected Ecosystem. Better <span className="text-[#BD7D22]">Intelligence</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[56ch]">
              As an AI-native Data &amp; Intelligence Operations company, Noventra connects quality
              data, skilled people, careful evaluation, and reliable workflows. The Global AI
              Ecosystem shows how six capability modules support our five business pillars in plain
              language.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('ecosystem-diagram')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Explore the Ecosystem Diagram</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onGoCapabilities();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Open AI Capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/35 bg-white/85 px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Honest scope &amp; readiness:</strong> Capability
              information below is linked directly from our central Capabilities directory. Each
              module displays its current status (<em>Available</em>, <em>In development</em>, or{' '}
              <em>Planned</em>) so visitors know what is still being built.
            </p>
          </div>
        </div>
      </section>

      {/* Six Connected Capabilities */}
      <section id="ecosystem-capabilities" className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                  Six Connected Capabilities
                </p>
              </div>
              <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
                Six Parts of One <span className="text-[#BD7D22]">System</span>.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.6] text-[#313E3E]">
                Each capability solves a distinct problem while feeding into the others. Status
                badges stay synced with the main AI Capabilities directory.
              </p>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-white p-1 w-fit shrink-0"
              role="tablist"
              aria-label="Filter ecosystem capabilities by status"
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

          {visibleModules.length === 0 ? (
            <div className="mt-10 rounded-3xl border border-[#E7DEC8] bg-white px-6 py-14 text-center">
              <p className="font-editorial font-normal text-[24px] text-[#0B2326]">
                No capability modules currently match &ldquo;{statusFilter}&rdquo;.
              </p>
              <p className="mt-2 text-[14.5px] text-[#4B4437]">
                {statusFilter === 'Available'
                  ? 'No capability is publicly confirmed as Available yet. Five are currently In development and one is Planned.'
                  : 'Select All to view all six connected ecosystem capabilities.'}
              </p>
              <button
                type="button"
                onClick={() => setStatusFilter('All')}
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED] hover:bg-[#084145]/5 px-5 py-2 text-[13.5px] font-medium text-[#084145] transition-colors"
              >
                Show all 6 capabilities
              </button>
            </div>
          ) : (
            <div className="mt-10 grid grid-cols-1 lg:grid-cols-2 gap-6">
              {visibleModules.map(({ module, meta }) => {
                const isHighlighted = highlightedSlug === module.slug;
                return (
                  <article
                    key={module.slug}
                    id={`ecosystem-module-${module.slug}`}
                    className={`flex flex-col justify-between rounded-3xl border p-6 sm:p-8 transition-all duration-300 ${
                      isHighlighted
                        ? 'border-[#BD7D22] bg-white ring-2 ring-[#BD7D22]/30 shadow-[0_18px_36px_-20px_rgba(189,125,34,0.35)]'
                        : 'border-[#E7DEC8] bg-white hover:border-[#084145]/35 hover:shadow-[0_14px_30px_-20px_rgba(8,65,69,0.2)]'
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-3">
                          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF6ED] border border-[#E7DEC8]">
                            <ModuleIcon name={module.icon} className="h-4.5 w-4.5 text-[#084145]" />
                          </span>
                          <span className="font-mono-tech text-[11.5px] text-[#BD7D22]">
                            {module.number} — Ecosystem Module
                            {meta.isCrossCutting ? ' · Cross-cutting' : ''}
                          </span>
                        </div>
                        <CapabilityStatusBadge status={module.status} compact />
                      </div>

                      <h3 className="mt-5 font-editorial font-normal text-[27px] leading-snug text-[#0B2326]">
                        {module.name}
                      </h3>
                      <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#313E3E]">
                        {module.simpleExplanation}
                      </p>

                      {module.slug === 'ai-data-intelligence' && module.importantNote && (
                        <div className="mt-4 rounded-xl border border-[#BD7D22]/35 bg-[#FDF6ED] px-4 py-3 text-[13px] leading-[1.55] text-[#4B4437]">
                          <strong className="text-[#0B2326]">Data licensing reminder:</strong>{' '}
                          {module.importantNote}
                        </div>
                      )}

                      <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-4 pt-5 border-t border-[#E7DEC8]">
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                            Purpose
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4B4437]">
                            {meta.purpose}
                          </p>
                        </div>
                        <div>
                          <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                            Ecosystem contribution
                          </p>
                          <p className="mt-1.5 text-[13.5px] leading-[1.55] text-[#4B4437]">
                            {meta.ecosystemContribution}
                          </p>
                        </div>
                      </div>

                      <div className="mt-5">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                          Key activities
                        </p>
                        <div className="mt-2.5 flex flex-wrap gap-1.5">
                          {module.services.slice(0, 5).map((service) => (
                            <span
                              key={service.name}
                              className="rounded-full bg-[#FAF5EB] border border-[#E7DEC8] px-2.5 py-1 text-[11.5px] text-[#4B4437]"
                            >
                              {service.name}
                            </span>
                          ))}
                          {module.services.length > 5 && (
                            <span className="rounded-full px-2 py-1 text-[11.5px] font-mono-tech text-[#625949]">
                              +{module.services.length - 5} more
                            </span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-5 border-t border-[#E7DEC8] flex flex-col gap-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="text-[11.5px] text-[#625949]">Related:</span>
                        {module.relatedSlugs.map((relSlug) => (
                          <button
                            key={relSlug}
                            type="button"
                            onClick={() => handleJumpToModule(relSlug)}
                            className="rounded-full border border-[#DDD3BD] bg-[#FDF6ED] hover:border-[#BD7D22] hover:text-[#8F5C14] px-2.5 py-1 text-[11.5px] font-medium text-[#4B4437] transition-colors"
                          >
                            {resolveCapabilityName(relSlug)}
                          </button>
                        ))}
                      </div>

                      <button
                        type="button"
                        onClick={() => handleOpenCapability(module.slug)}
                        className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors w-fit"
                      >
                        <span>View full capability details</span>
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

      {/* Interactive Ecosystem Diagram */}
      <EcosystemDiagram onOpenCapability={handleOpenCapability} />

      {/* Realistic Hypothetical Walkthrough */}
      <EcosystemExample onOpenCapability={handleOpenCapability} />

      {/* Who We Work With */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Who We Work With
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Designed for Teams Building <span className="text-[#BD7D22]">Better AI</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#313E3E]">
              The ecosystem is structured to support the kinds of organisations listed below. Listing
              an audience group does not claim an existing client relationship or partnership.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHO_WE_WORK_WITH.map((group) => (
              <div
                key={group.title}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/60 p-6"
              >
                <h3 className="font-editorial font-normal text-[22px] text-[#0B2326]">
                  {group.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">
                  {group.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes the Ecosystem Different */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Core Principles
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              What Makes the Ecosystem <span className="text-[#BD7D22]">Different</span>.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {ECOSYSTEM_PRINCIPLES.map((principle) => (
              <div
                key={principle.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono-tech text-[12px] text-[#BD7D22]">
                    {principle.number}
                  </span>
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    {principle.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-[15px] leading-[1.65] text-[#313E3E]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Relationship with NIOP */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8">
              <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Ecosystem &amp; Platform Relationship
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.14] text-[#0B2326]">
                How the Ecosystem Connects to <span className="text-[#BD7D22]">NIOP</span>.
              </h2>
              <p className="mt-4 text-[15px] sm:text-[15.5px] leading-[1.65] text-[#313E3E]">
                <strong>NIOP</strong> stands for{' '}
                <strong>Noventra Internal Operating Platform</strong>. While the Global AI
                Ecosystem on this page explains how Noventra&apos;s six business capabilities connect
                conceptually, NIOP is the <strong>intended internal platform</strong> for
                coordinating and managing those workflows behind the scenes.
              </p>
              <p className="mt-3 text-[14px] leading-[1.6] text-[#4B4437]">
                Transparency note: NIOP is not presented here as a launched, standalone commercial
                software product.
              </p>
            </div>

            <div className="lg:col-span-4 flex lg:justify-end">
              <button
                type="button"
                onClick={onGoNiop}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/15 transition-colors w-fit"
              >
                <span>Explore the NIOP Platform</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Related Applications & Integration Hub */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Related Applications
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Continue Exploring <span className="text-[#BD7D22]">Noventra</span>.
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {RELATED_DESTINATIONS.map((dest) => (
              <div
                key={dest.id}
                className={`flex flex-col justify-between rounded-2xl border p-6 ${
                  dest.status === 'Planned'
                    ? 'border-dashed border-[#CBBFA3] bg-[#FAF5EB]/70'
                    : 'border-[#E7DEC8] bg-white hover:border-[#084145]/35 transition-colors'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial font-normal text-[22px] text-[#0B2326]">
                      {dest.title}
                    </h3>
                    {dest.status === 'Planned' && (
                      <span className="rounded-full border border-[#CBBFA3] bg-white px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.08em] text-[#5C5343]">
                        Planned
                      </span>
                    )}
                  </div>
                  <p className="mt-2.5 text-[14px] leading-[1.6] text-[#4B4437]">
                    {dest.description}
                  </p>
                  {dest.note && (
                    <p className="mt-3 text-[12px] font-medium text-[#625949]">{dest.note}</p>
                  )}
                </div>

                {dest.href ? (
                  <button
                    type="button"
                    onClick={() => handleDestinationClick(dest.href!)}
                    className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors w-fit"
                  >
                    <span>{dest.actionLabel}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                ) : (
                  <span className="mt-5 text-[12.5px] font-mono-tech text-[#7A7160]">
                    Not yet published
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      <EcosystemFooter
        onGoHome={onGoHome}
        onGoCapabilities={onGoCapabilities}
        onGoCareers={onGoCareers}
      />
    </div>
  );
}

function EcosystemFooter({
  onGoHome,
  onGoCapabilities,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoCareers: () => void;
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
              Connected Capabilities
            </p>
            <ul className="mt-3.5 grid grid-cols-1 sm:grid-cols-2 gap-y-2.5 gap-x-4 text-[13.5px]">
              {CAPABILITY_MODULES.map((mod) => (
                <li key={mod.slug}>
                  <button
                    type="button"
                    onClick={() => {
                      onGoCapabilities(mod.slug);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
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
                  onClick={() => onGoHome('#niop-platform')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  NIOP Platform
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
          <p>Ecosystem walkthroughs are illustrative unless explicitly confirmed otherwise.</p>
        </div>
      </div>
    </footer>
  );
}
