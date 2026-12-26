import { useState } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  CONNECTED_WORKFLOW_STAGES,
  getCapabilityBySlug,
} from '../../data/capabilitiesData';

interface ConnectedWorkflowProps {
  onOpenCapability: (slug: string) => void;
}

export function ConnectedWorkflow({ onOpenCapability }: ConnectedWorkflowProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStage = CONNECTED_WORKFLOW_STAGES[activeIndex];

  return (
    <section
      id="connected-workflow"
      className="bg-[#FAF5EB] py-20 sm:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Connected Workflow
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              How the Capabilities Work <span className="text-[#BD7D22]">Together</span>.
            </h2>
          </div>

          <p className="text-[14px] leading-[1.6] text-[#4B4437] max-w-md lg:text-right">
            Not every project follows exactly the same process. Steps are selected and adapted to
            match each organisation&apos;s goals, data type, and requirements.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Interactive vertical / compact 8-step chain */}
          <div className="lg:col-span-6 flex flex-col">
            {CONNECTED_WORKFLOW_STAGES.map((stage, idx) => {
              const isSelected = idx === activeIndex;
              return (
                <div key={stage.number} className="flex flex-col items-center">
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-pressed={isSelected}
                    className={`w-full rounded-2xl border px-5 py-3.5 text-left flex items-center justify-between gap-4 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                      isSelected
                        ? 'border-[#084145] bg-[#084145] text-white shadow-md shadow-[#084145]/15'
                        : 'border-[#E7DEC8] bg-white text-[#0B2326] hover:border-[#BD7D22]/55'
                    }`}
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <span
                        className={`font-mono-tech text-[11.5px] font-semibold shrink-0 ${
                          isSelected ? 'text-[#F4C76E]' : 'text-[#BD7D22]'
                        }`}
                      >
                        {stage.number}
                      </span>
                      <div className="min-w-0">
                        <p className="text-[13.5px] font-semibold uppercase tracking-[0.06em] truncate">
                          {stage.title}
                        </p>
                        <p
                          className={`text-[12.5px] truncate ${
                            isSelected ? 'text-white/80' : 'text-[#625949]'
                          }`}
                        >
                          {stage.shortDesc}
                        </p>
                      </div>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 ${
                        isSelected ? 'text-[#F4C76E]' : 'text-[#084145]/40'
                      }`}
                    />
                  </button>

                  {idx < CONNECTED_WORKFLOW_STAGES.length - 1 && (
                    <ArrowDown
                      className="h-4 w-4 text-[#BD7D22]/75 my-1 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>
              );
            })}
          </div>

          {/* Selected Stage Detail Panel */}
          <div className="lg:col-span-6 lg:sticky lg:top-24">
            <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-9 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.22)]">
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7DEC8]">
                <span className="font-mono-tech text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                  Stage {activeStage.number} of 08
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (prev) => (prev - 1 + CONNECTED_WORKFLOW_STAGES.length) % CONNECTED_WORKFLOW_STAGES.length
                      )
                    }
                    className="rounded-full border border-[#E7DEC8] bg-[#FAF5EB] hover:border-[#084145]/40 px-3 py-1 text-[12px] font-medium text-[#0B2326] transition-colors"
                  >
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((prev) => (prev + 1) % CONNECTED_WORKFLOW_STAGES.length)
                    }
                    className="rounded-full border border-[#084145]/40 bg-[#FDF6ED] hover:bg-[#084145] hover:text-white px-3 py-1 text-[12px] font-medium text-[#084145] transition-colors"
                  >
                    Next
                  </button>
                </div>
              </div>

              <h3 className="mt-6 font-editorial font-normal text-[28px] sm:text-[32px] leading-[1.15] text-[#0B2326]">
                {activeStage.title}
              </h3>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#313E3E]">
                {activeStage.detail}
              </p>

              <div className="mt-7 pt-6 border-t border-[#E7DEC8]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#4B4437]">
                  Connected Capability Modules
                </p>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  {activeStage.relatedSlugs.map((slug) => {
                    const mod = getCapabilityBySlug(slug);
                    if (!mod) return null;
                    return (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onOpenCapability(slug)}
                        className="inline-flex items-center gap-2 rounded-full border border-[#084145]/35 bg-[#FDF6ED] hover:bg-[#084145] hover:text-white px-4 py-2 text-[13px] font-medium text-[#084145] transition-colors"
                      >
                        <span className="font-mono-tech text-[11px] opacity-75">{mod.number}</span>
                        <span>{mod.name}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
