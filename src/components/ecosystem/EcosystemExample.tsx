import { useState } from 'react';
import { ArrowRight, ChevronDown, Info } from 'lucide-react';
import {
  HYPOTHETICAL_VIDEO_JOURNEY,
  resolveCapabilityName,
} from '../../data/ecosystemData';

interface EcosystemExampleProps {
  onOpenCapability: (slug: string) => void;
}

export function EcosystemExample({ onOpenCapability }: EcosystemExampleProps) {
  const [expandedSteps, setExpandedSteps] = useState<number[]>([1]);

  const toggleStep = (stepNumber: number) => {
    setExpandedSteps((prev) =>
      prev.includes(stepNumber)
        ? prev.filter((item) => item !== stepNumber)
        : [...prev, stepNumber]
    );
  };

  const allExpanded = expandedSteps.length === HYPOTHETICAL_VIDEO_JOURNEY.length;

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedSteps([]);
    } else {
      setExpandedSteps(HYPOTHETICAL_VIDEO_JOURNEY.map((step) => step.stepNumber));
    }
  };

  return (
    <section id="ecosystem-example" className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Realistic Hypothetical Walkthrough
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              See How the Ecosystem <span className="text-[#BD7D22]">Works</span>.
            </h2>
            <p className="mt-4 text-[15.5px] sm:text-[16.5px] leading-[1.62] text-[#313E3E]">
              Follow a simple eight-step example of how an authorised video dataset could be
              prepared to help an AI system recognise everyday objects across moving scenes.
            </p>
          </div>

          <button
            type="button"
            onClick={handleToggleAll}
            className="inline-flex items-center gap-2 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145] hover:text-white px-5 py-2.5 text-[13px] font-medium text-[#084145] transition-colors w-fit shrink-0"
          >
            <span>{allExpanded ? 'Collapse all steps' : 'Expand all 8 steps'}</span>
          </button>
        </div>

        {/* Mandatory honesty callout */}
        <div className="mt-7 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#4B4437] max-w-3xl">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0B2326]">Hypothetical educational example:</strong> This
            walkthrough is an illustration created to explain how Noventra&apos;s capabilities can
            work together. It is <strong>not</strong> a completed Noventra client project.
          </p>
        </div>

        {/* 8 expandable steps */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 gap-4">
          {HYPOTHETICAL_VIDEO_JOURNEY.map((step) => {
            const isOpen = expandedSteps.includes(step.stepNumber);
            const panelId = `ecosystem-step-panel-${step.stepNumber}`;
            return (
              <div
                key={step.stepNumber}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? 'border-[#084145]/45 bg-white shadow-[0_12px_26px_-18px_rgba(8,65,69,0.22)]'
                    : 'border-[#E7DEC8] bg-[#FDF6ED]/80 hover:bg-white'
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleStep(step.stepNumber)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-5 sm:px-6 py-5 text-left flex items-start justify-between gap-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084145] rounded-2xl"
                >
                  <div>
                    <p className="font-mono-tech text-[11px] uppercase tracking-[0.1em] text-[#BD7D22]">
                      {step.code}
                    </p>
                    <h3 className="mt-1.5 font-editorial font-normal text-[21px] sm:text-[23px] leading-snug text-[#0B2326]">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B4437]">
                      {step.summary}
                    </p>
                  </div>
                  <span
                    className={`mt-1 flex h-8 w-8 items-center justify-center rounded-full border shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 border-[#084145] bg-[#084145] text-white'
                        : 'border-[#DDD3BD] bg-white text-[#084145]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>

                {isOpen && (
                  <div id={panelId} className="px-5 sm:px-6 pb-6 pt-1 border-t border-[#E7DEC8]">
                    <p className="mt-4 text-[14px] leading-[1.65] text-[#313E3E]">
                      {step.whatHappens}
                    </p>
                    <div className="mt-4 rounded-xl bg-[#FDF6ED] border border-[#E7DEC8] px-4 py-3">
                      <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.1em] text-[#625949]">
                        Example Output
                      </p>
                      <p className="mt-1 text-[13.5px] font-medium text-[#0B2326]">
                        {step.outputProduced}
                      </p>
                    </div>
                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      <span className="text-[11.5px] font-medium text-[#625949]">
                        Connected capabilities:
                      </span>
                      {step.connectedSlugs.map((slug) => (
                        <button
                          key={slug}
                          type="button"
                          onClick={() => onOpenCapability(slug)}
                          className="inline-flex items-center gap-1 rounded-full border border-[#084145]/25 bg-[#FAF5EB] hover:bg-[#084145] hover:text-white px-3 py-1 text-[12px] font-medium text-[#084145] transition-colors"
                        >
                          <span>{resolveCapabilityName(slug)}</span>
                          <ArrowRight className="h-3 w-3" aria-hidden="true" />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
