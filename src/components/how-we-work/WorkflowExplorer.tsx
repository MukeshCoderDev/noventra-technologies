import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  resolveCapName,
  resolveSolName,
  WORKFLOW_STEPS,
} from '../../data/howWeWorkData';

interface WorkflowExplorerProps {
  onOpenCapability: (slug: string) => void;
  onOpenSolution: (slug: string) => void;
}

export function WorkflowExplorer({
  onOpenCapability,
  onOpenSolution,
}: WorkflowExplorerProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  const currentStep = WORKFLOW_STEPS[activeIndex] ?? WORKFLOW_STEPS[0];
  const progressPercent = Math.round(((activeIndex + 1) / WORKFLOW_STEPS.length) * 100);
  const canGoPrev = activeIndex > 0;
  const canGoNext = activeIndex < WORKFLOW_STEPS.length - 1;

  return (
    <section
      id="workflow-explorer"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Interactive Eight-Step Workflow
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Explore Every Stage of the <span className="text-[#BD7D22]">Process</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
              Select any step below—or move step by step with Previous and Next—to see what
              happens, what activities are involved, why it matters, and what output you receive.
            </p>
          </div>

          <div className="w-full lg:w-64 shrink-0">
            <div className="flex items-center justify-between text-[12px] font-mono-tech text-[#4B4437] mb-2">
              <span>Step {currentStep.code} of 08</span>
              <span>{progressPercent}%</span>
            </div>
            <div
              className="h-2 w-full rounded-full bg-[#FAF5EB] border border-[#E7DEC8] overflow-hidden"
              role="progressbar"
              aria-valuenow={currentStep.stepNumber}
              aria-valuemin={1}
              aria-valuemax={WORKFLOW_STEPS.length}
              aria-label={`Workflow progress: step ${currentStep.stepNumber} of ${WORKFLOW_STEPS.length}`}
            >
              <div
                className="h-full rounded-full bg-[#084145] transition-all duration-300"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>
        </div>

        {/* Horizontal compact step strip for mobile/tablet */}
        <div
          className="mt-8 flex lg:hidden gap-2 overflow-x-auto pb-2"
          role="tablist"
          aria-label="Select workflow step"
        >
          {WORKFLOW_STEPS.map((step, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                key={step.code}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(index)}
                className={`shrink-0 rounded-full border px-3.5 py-2 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                  isActive
                    ? 'bg-[#084145] border-[#084145] text-white'
                    : index < activeIndex
                      ? 'bg-[#FDF6ED] border-[#BD7D22]/45 text-[#084145]'
                      : 'bg-[#FAF5EB] border-[#E7DEC8] text-[#4B4437]'
                }`}
              >
                <span className="font-mono-tech mr-1.5">{step.code}</span>
                {step.label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 lg:mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop step selector rail */}
          <div
            className="hidden lg:flex lg:col-span-4 flex-col gap-2"
            role="tablist"
            aria-label="Workflow stages"
          >
            {WORKFLOW_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              const isPast = index < activeIndex;
              return (
                <button
                  key={step.code}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`w-full text-left rounded-2xl border px-4 py-3.5 transition-all flex items-start gap-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                    isActive
                      ? 'bg-[#084145] border-[#084145] text-white shadow-[0_12px_24px_-16px_rgba(8,65,69,0.5)]'
                      : isPast
                        ? 'bg-[#FDF6ED] border-[#BD7D22]/40 text-[#0B2326] hover:border-[#084145]/45'
                        : 'bg-[#FAF5EB]/70 border-[#E7DEC8] text-[#313E3E] hover:bg-[#FDF6ED] hover:border-[#084145]/40'
                  }`}
                >
                  <span
                    className={`mt-0.5 flex h-7 w-7 items-center justify-center rounded-full font-mono-tech text-[11px] font-medium shrink-0 ${
                      isActive
                        ? 'bg-[#BD7D22] text-white'
                        : isPast
                          ? 'bg-[#084145]/10 text-[#084145]'
                          : 'bg-white border border-[#DDD3BD] text-[#625949]'
                    }`}
                  >
                    {step.code}
                  </span>
                  <div>
                    <p
                      className={`text-[14px] font-semibold leading-snug ${
                        isActive ? 'text-white' : 'text-[#0B2326]'
                      }`}
                    >
                      {step.label}
                    </p>
                    <p
                      className={`mt-0.5 text-[12px] ${
                        isActive ? 'text-white/75' : 'text-[#625949]'
                      }`}
                    >
                      {step.headline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Selected Step Detail Panel */}
          <div className="lg:col-span-8">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-6 sm:p-9 lg:p-10 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em] text-[#BD7D22]">
                  STEP {currentStep.code} — {currentStep.label}
                </span>
                <span className="rounded-full border border-[#E7DEC8] bg-white px-3 py-0.5 font-mono-tech text-[11px] text-[#4B4437]">
                  {currentStep.stepNumber} / {WORKFLOW_STEPS.length}
                </span>
              </div>

              <h3 className="mt-3 font-editorial font-normal text-[30px] sm:text-[36px] leading-[1.12] text-[#0B2326]">
                {currentStep.headline}
              </h3>

              <p className="mt-4 text-[15.5px] sm:text-[16px] leading-[1.66] text-[#313E3E]">
                {currentStep.explanation}
              </p>

              {currentStep.honestyNote && (
                <div className="mt-5 rounded-2xl border border-[#BD7D22]/40 bg-white px-4 py-3.5 flex items-start gap-2.5 text-[13px] leading-[1.55] text-[#4B4437]">
                  <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{currentStep.honestyNote}</p>
                </div>
              )}

              <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                    Activities in this step
                  </p>
                  <ul className="mt-3.5 space-y-2.5">
                    {currentStep.activities.map((activity) => (
                      <li
                        key={activity}
                        className="flex items-start gap-2.5 text-[13.5px] leading-snug text-[#313E3E]"
                      >
                        <CheckCircle2
                          className="h-4 w-4 text-[#084145] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>{activity}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-col gap-4">
                  <div className="rounded-2xl border border-[#E7DEC8] bg-white p-5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#BD7D22]">
                      Why this step matters
                    </p>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#313E3E]">
                      {currentStep.whyItMatters}
                    </p>
                  </div>

                  <div className="rounded-2xl border border-[#084145]/25 bg-[#084145] p-5 text-white">
                    <p className="font-mono-tech text-[10.5px] uppercase tracking-[0.12em] text-[#E7C280]">
                      Expected Customer Output
                    </p>
                    <p className="mt-2 text-[14.5px] font-medium leading-relaxed text-white">
                      {currentStep.customerOutput}
                    </p>
                  </div>
                </div>
              </div>

              {/* Connected links */}
              <div className="mt-7 pt-5 border-t border-[#E7DEC8] flex flex-col sm:flex-row sm:items-center gap-4 justify-between">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-[11.5px] font-medium text-[#625949]">Capabilities:</span>
                  {currentStep.relatedCapabilitySlugs.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => onOpenCapability(slug)}
                      className="rounded-full border border-[#084145]/30 bg-white hover:bg-[#084145] hover:text-white px-3 py-1 text-[12px] font-medium text-[#084145] transition-colors"
                    >
                      {resolveCapName(slug)}
                    </button>
                  ))}
                  {currentStep.relatedSolutionSlugs.slice(0, 2).map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => onOpenSolution(slug)}
                      className="rounded-full border border-[#DDD3BD] bg-[#FAF5EB] hover:border-[#BD7D22] hover:text-[#8F5C14] px-3 py-1 text-[12px] font-medium text-[#4B4437] transition-colors"
                    >
                      Solution: {resolveSolName(slug)}
                    </button>
                  ))}
                </div>
              </div>

              {/* Previous / Next navigation */}
              <div className="mt-7 pt-5 border-t border-[#E7DEC8] flex items-center justify-between gap-4">
                <button
                  type="button"
                  disabled={!canGoPrev}
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                  className={`inline-flex items-center gap-2 rounded-full border px-5 py-2.5 text-[13.5px] font-medium transition-colors ${
                    canGoPrev
                      ? 'border-[#084145]/40 bg-white text-[#084145] hover:bg-[#084145] hover:text-white'
                      : 'border-[#E7DEC8] bg-[#FAF5EB] text-[#9A907D] cursor-not-allowed'
                  }`}
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Previous step</span>
                </button>

                <button
                  type="button"
                  disabled={!canGoNext}
                  onClick={() =>
                    setActiveIndex((prev) => Math.min(WORKFLOW_STEPS.length - 1, prev + 1))
                  }
                  className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-[13.5px] font-medium transition-colors ${
                    canGoNext
                      ? 'bg-[#084145] hover:bg-[#063134] text-white'
                      : 'border border-[#E7DEC8] bg-[#FAF5EB] text-[#9A907D] cursor-not-allowed'
                  }`}
                >
                  <span>Next step</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
