import { useState } from 'react';
import { ArrowRight, CheckCircle2, Info } from 'lucide-react';
import {
  CHALLENGE_EXPLORER_OPTIONS,
  getSolutionBySlug,
  resolveCapabilityLabel,
} from '../../data/solutionsData';
import { CapabilityStatusBadge } from '../capabilities/CapabilityStatusBadge';

interface ChallengeExplorerProps {
  onOpenSolution: (slug: string) => void;
  onOpenCapability: (slug: string) => void;
  onDiscussProject: () => void;
}

export function ChallengeExplorer({
  onOpenSolution,
  onOpenCapability,
  onDiscussProject,
}: ChallengeExplorerProps) {
  const [selectedId, setSelectedId] = useState<string>(CHALLENGE_EXPLORER_OPTIONS[0].id);

  const selected =
    CHALLENGE_EXPLORER_OPTIONS.find((item) => item.id === selectedId) ??
    CHALLENGE_EXPLORER_OPTIONS[0];

  const matchedSolution = selected.recommendedSolutionSlug
    ? getSolutionBySlug(selected.recommendedSolutionSlug)
    : undefined;

  return (
    <section
      id="challenge-explorer"
      className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Customer Challenge Explorer
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            What Are You Trying to <span className="text-[#BD7D22]">Build</span>?
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
            Choose a common data or quality challenge below to see a relevant solution category, a
            possible workflow, and connected capabilities.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#E7DEC8] bg-white/80 px-4 py-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#4B4437] max-w-2xl">
          <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            This is a simple structured guide to help you browse our solutions—it is not an
            automated assessment or AI analysis of your business.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Option selector buttons */}
          <div
            className="lg:col-span-5 flex flex-col gap-2.5"
            role="listbox"
            aria-label="Common AI data challenges"
          >
            {CHALLENGE_EXPLORER_OPTIONS.map((option) => {
              const isSelected = option.id === selected.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => setSelectedId(option.id)}
                  className={`w-full text-left rounded-2xl border px-5 py-3.5 text-[14.5px] font-medium transition-all flex items-center justify-between gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                    isSelected
                      ? 'bg-[#084145] border-[#084145] text-white shadow-[0_10px_22px_-16px_rgba(8,65,69,0.55)]'
                      : 'bg-white border-[#E7DEC8] text-[#0B2326] hover:border-[#084145]/45 hover:bg-[#FDF6ED]'
                  }`}
                >
                  <span>{option.prompt}</span>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 ${
                      isSelected ? 'text-[#E7C280]' : 'text-[#BD7D22]'
                    }`}
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>

          {/* Result detail card */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-9 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.18)]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                  {matchedSolution ? 'Suggested Solution Category' : 'Recommended Starting Point'}
                </span>
                {matchedSolution && <CapabilityStatusBadge status={matchedSolution.status} compact />}
              </div>

              <h3 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] leading-[1.15] text-[#0B2326]">
                {matchedSolution ? matchedSolution.name : 'Exploratory Project Scoping'}
              </h3>

              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">{selected.summary}</p>

              <div className="mt-6 pt-5 border-t border-[#E7DEC8]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                  Possible workflow
                </p>
                <ol className="mt-3.5 space-y-2.5">
                  {selected.possibleWorkflow.map((step, index) => (
                    <li
                      key={step}
                      className="flex items-start gap-3 text-[14px] leading-snug text-[#313E3E]"
                    >
                      <CheckCircle2
                        className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        <strong className="text-[#0B2326] font-mono-tech text-[12px] mr-1.5">
                          0{index + 1}.
                        </strong>
                        {step}
                      </span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="mt-6 pt-5 border-t border-[#E7DEC8]">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                  Related capabilities
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selected.relatedCapabilitySlugs.map((slug) => (
                    <button
                      key={slug}
                      type="button"
                      onClick={() => onOpenCapability(slug)}
                      className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3BD] bg-[#FDF6ED] hover:border-[#BD7D22] hover:text-[#8F5C14] px-3.5 py-1.5 text-[12.5px] font-medium text-[#4B4437] transition-colors"
                    >
                      <span>{resolveCapabilityLabel(slug)}</span>
                      <ArrowRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={onDiscussProject}
                  className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[13.5px] font-medium text-white transition-colors"
                >
                  <span>{selected.ctaLabel}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                {matchedSolution && (
                  <button
                    type="button"
                    onClick={() => onOpenSolution(matchedSolution.slug)}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145]/5 px-5 py-3 text-[13.5px] font-medium text-[#084145] transition-colors"
                  >
                    <span>Open full solution guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
