import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Info,
} from 'lucide-react';
import {
  getNiopModuleBySlug,
  NIOP_MODULES,
  resolveNiopModuleName,
} from '../../data/niopData';
import { NiopStatusBadge } from './NiopStatusBadge';

interface NiopArchitectureExplorerProps {
  onOpenModule: (slug: string) => void;
}

const SUPPORTING_SLUGS = [
  'knowledge-document-management',
  'ai-gateway-agent-operations',
  'finance-resource-governance',
  'audit-governance',
  'sandbox-execution-runtime',
];

export function NiopArchitectureExplorer({ onOpenModule }: NiopArchitectureExplorerProps) {
  const [selectedSlug, setSelectedSlug] = useState<string>('company-identity-access');

  const activeModule = getNiopModuleBySlug(selectedSlug) ?? NIOP_MODULES[0];

  const renderNodeButton = (slug: string, compact = false) => {
    const mod = getNiopModuleBySlug(slug);
    if (!mod) return null;
    const isSelected = selectedSlug === slug;
    const isConnected = activeModule.connectedSlugs.includes(slug);

    return (
      <button
        key={slug}
        type="button"
        onClick={() => setSelectedSlug(slug)}
        aria-pressed={isSelected}
        className={`w-full text-left rounded-2xl border transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
          compact ? 'px-3.5 py-3' : 'px-4 py-3.5'
        } ${
          isSelected
            ? 'bg-[#084145] border-[#084145] text-white shadow-[0_12px_24px_-16px_rgba(8,65,69,0.5)]'
            : isConnected
              ? 'bg-[#FDF6ED] border-[#BD7D22] text-[#0B2326]'
              : 'bg-white border-[#E7DEC8] text-[#0B2326] hover:border-[#084145]/45 hover:bg-[#FDF6ED]'
        }`}
      >
        <div className="flex items-center justify-between gap-2">
          <span
            className={`font-mono-tech text-[11px] ${
              isSelected ? 'text-[#E7C280]' : 'text-[#8F5C14]'
            }`}
          >
            {mod.number}
          </span>
          <span
            className={`font-mono-tech text-[11px] uppercase tracking-[0.05em] ${
              isSelected
                ? 'text-[#E7C280]'
                : isConnected
                  ? 'text-[#8F5C14]'
                  : 'text-[#625949]'
            }`}
          >
            {isSelected ? 'Selected' : isConnected ? 'Connected' : mod.status}
          </span>
        </div>
        <p className={`mt-1 font-semibold leading-snug ${compact ? 'text-[13px]' : 'text-[14px]'}`}>
          {mod.shortName}
        </p>
      </button>
    );
  };

  return (
    <section
      id="niop-architecture"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Proposed Architecture Explorer
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            How NIOP Modules <span className="text-[#BD7D22]">Connect</span>.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
            Select any module in the core operational flow or supporting services layer to explore
            what it does, what information it manages, which modules it connects to, and why it
            matters.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#BD7D22]/40 bg-[#FDF6ED] px-5 py-3.5 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0B2326]">Proposed architecture:</strong> This interactive map
            illustrates how future internal modules are intended to relate—it is{' '}
            <strong>not</strong> a screenshot or live view of a deployed platform.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Architecture diagram */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-[1fr_220px] gap-5">
            {/* Core flow spine */}
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-5 sm:p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#625949] mb-4">
                Core Operational Flow
              </p>

              <div className="flex flex-col items-stretch">
                {renderNodeButton('company-identity-access')}

                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                </div>

                <div className="rounded-2xl border border-dashed border-[#CBBFA3] bg-white/55 p-2.5">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#625949] px-1 mb-2">
                    Clients / Talent / Projects
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                    {renderNodeButton('client-commercial-management', true)}
                    {renderNodeButton('talent-recruitment-engine', true)}
                    {renderNodeButton('project-delivery-engine', true)}
                  </div>
                </div>

                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                </div>

                {renderNodeButton('ai-data-operations-engine')}

                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                </div>

                {renderNodeButton('human-work-task-management')}

                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                </div>

                {renderNodeButton('ai-evaluation-quality-engine')}

                <div className="flex justify-center py-1.5" aria-hidden="true">
                  <ArrowDown className="h-4 w-4 text-[#BD7D22]" />
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSlug('project-delivery-engine')}
                  className={`w-full text-left rounded-2xl border px-4 py-3.5 transition-all ${
                    selectedSlug === 'project-delivery-engine'
                      ? 'bg-[#084145] border-[#084145] text-white'
                      : 'bg-white border-[#E7DEC8] text-[#0B2326] hover:border-[#084145]/45 hover:bg-[#FDF6ED]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`font-mono-tech text-[11px] ${
                        selectedSlug === 'project-delivery-engine'
                          ? 'text-[#E7C280]'
                          : 'text-[#8F5C14]'
                      }`}
                    >
                      07 · Handover
                    </span>
                    <span
                      className={`font-mono-tech text-[11px] uppercase tracking-[0.05em] ${
                        selectedSlug === 'project-delivery-engine'
                          ? 'text-[#E7C280]'
                          : 'text-[#625949]'
                      }`}
                    >
                      Planned
                    </span>
                  </div>
                  <p className="mt-1 text-[14px] font-semibold">Project Delivery &amp; Handover</p>
                </button>
              </div>
            </div>

            {/* Supporting services rail */}
            <div className="rounded-3xl border-2 border-dashed border-[#BD7D22]/45 bg-[#FDF6ED] p-4 sm:p-5 flex flex-col">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#8F5C14] mb-1">
                Supporting Services
              </p>
              <p className="text-[12px] text-[#625949] leading-snug mb-4">
                Connected across the architecture
              </p>
              <div className="flex flex-col gap-2.5 flex-1">
                {SUPPORTING_SLUGS.map((slug) => renderNodeButton(slug, true))}
              </div>
            </div>
          </div>

          {/* Detail inspector */}
          <div className="lg:col-span-5 lg:sticky lg:top-[88px]">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-6 sm:p-8 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                  Module {activeModule.number} of 12
                </span>
                <NiopStatusBadge status={activeModule.status} compact />
              </div>

              <h3 className="mt-2 font-editorial font-normal text-[28px] sm:text-[31px] leading-[1.15] text-[#0B2326]">
                {activeModule.name}
              </h3>

              <div className="mt-5 space-y-4">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                    What it does
                  </p>
                  <p className="mt-1.5 text-[14.5px] leading-[1.6] text-[#313E3E]">
                    {activeModule.purpose} {activeModule.simpleExplanation}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#E7DEC8] bg-white p-4">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                    Information it manages
                  </p>
                  <ul className="mt-2.5 space-y-1.5 text-[13.5px] text-[#313E3E]">
                    {activeModule.informationManaged.map((info) => (
                      <li key={info} className="flex items-start gap-2">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{info}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                    Why it matters
                  </p>
                  <p className="mt-1.5 text-[14px] leading-[1.6] text-[#313E3E]">
                    {activeModule.whyItMatters}
                  </p>
                </div>

                <div className="pt-3 border-t border-[#E7DEC8]">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                    Connected modules
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {activeModule.connectedSlugs.map((connSlug) => (
                      <button
                        key={connSlug}
                        type="button"
                        onClick={() => setSelectedSlug(connSlug)}
                        className="rounded-full border border-[#DDD3BD] bg-white hover:border-[#BD7D22] hover:text-[#8F5C14] px-3 py-1 text-[12px] font-medium text-[#4B4437] transition-colors"
                      >
                        {resolveNiopModuleName(connSlug)}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-3">
                  <button
                    type="button"
                    onClick={() => onOpenModule(activeModule.slug)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-5 py-2.5 text-[13.5px] font-medium text-white transition-colors"
                  >
                    <span>Open full module overview</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
