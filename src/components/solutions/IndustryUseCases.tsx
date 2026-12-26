import { useState } from 'react';
import { ArrowRight, Info, ShieldAlert } from 'lucide-react';
import {
  INDUSTRY_USE_CASES,
  resolveCapabilityLabel,
  resolveSolutionName,
} from '../../data/solutionsData';

interface IndustryUseCasesProps {
  onOpenSolution: (slug: string) => void;
  onOpenCapability: (slug: string) => void;
}

export function IndustryUseCases({
  onOpenSolution,
  onOpenCapability,
}: IndustryUseCasesProps) {
  const [selectedIndustryId, setSelectedIndustryId] = useState<string>(
    INDUSTRY_USE_CASES[0].id
  );

  const activeIndustry =
    INDUSTRY_USE_CASES.find((item) => item.id === selectedIndustryId) ??
    INDUSTRY_USE_CASES[0];

  return (
    <section
      id="industry-use-cases"
      className="bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Illustrative Industry Use Cases
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            AI Data Solutions Across Different <span className="text-[#BD7D22]">Industries</span>.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
            Explore how the same connected data, language, evaluation, and operations work could
            support different fields.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#BD7D22]/35 bg-[#FDF6ED] px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0B2326]">Illustrative potential use cases:</strong> The
            industry areas below describe potential ways Noventra&apos;s capabilities could be
            applied. They are <strong>not</strong> confirmed client engagements, proof of existing
            industry delivery, or claims of specialised regulatory certification.
          </p>
        </div>

        {/* Navigable industry tabs */}
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Select an industry use case"
        >
          {INDUSTRY_USE_CASES.map((industry) => {
            const isSelected = industry.id === activeIndustry.id;
            return (
              <button
                key={industry.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedIndustryId(industry.id)}
                className={`rounded-full px-4 py-2 text-[13px] font-medium border transition-colors ${
                  isSelected
                    ? 'bg-[#084145] border-[#084145] text-white'
                    : 'bg-[#FAF5EB] border-[#E7DEC8] text-[#4B4437] hover:border-[#084145]/40 hover:text-[#0B2326]'
                }`}
              >
                {industry.name}
              </button>
            );
          })}
        </div>

        {/* Highlighted selected industry panel */}
        <div className="mt-6 rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-7 sm:p-9">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                Selected Industry Use Case · Potential Fit
              </p>
              <h3 className="mt-2 font-editorial font-normal text-[30px] leading-snug text-[#0B2326]">
                {activeIndustry.name}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#313E3E]">
                {activeIndustry.summary}
              </p>

              {activeIndustry.disclaimer && (
                <div className="mt-5 rounded-xl border border-[#BD7D22]/45 bg-white px-4 py-3 flex items-start gap-2.5 text-[13px] leading-snug text-[#8F5C14]">
                  <ShieldAlert className="h-4.5 w-4.5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{activeIndustry.disclaimer}</p>
                </div>
              )}
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="rounded-2xl border border-[#E7DEC8] bg-white p-5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#084145]">
                  Potential needs
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {activeIndustry.potentialNeeds.map((need) => (
                    <span
                      key={need}
                      className="rounded-full border border-[#E7DEC8] bg-[#FAF5EB] px-3 py-1 text-[12.5px] text-[#313E3E]"
                    >
                      {need}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949] mb-2">
                    Relevant solutions
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeIndustry.relatedSolutionSlugs.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onOpenSolution(slug)}
                        className="inline-flex items-center gap-1 rounded-full bg-[#084145] hover:bg-[#063134] px-3 py-1.5 text-[12px] font-medium text-white transition-colors"
                      >
                        <span>{resolveSolutionName(slug)}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-[#625949] mb-2">
                    Connected capabilities
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {activeIndustry.relatedCapabilitySlugs.map((slug) => (
                      <button
                        key={slug}
                        type="button"
                        onClick={() => onOpenCapability(slug)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#084145]/30 bg-white hover:border-[#BD7D22] hover:text-[#8F5C14] px-3 py-1.5 text-[12px] font-medium text-[#084145] transition-colors"
                      >
                        <span>{resolveCapabilityLabel(slug)}</span>
                        <ArrowRight className="h-3 w-3" aria-hidden="true" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* All 6 industry summary cards for quick scanning & direct navigation */}
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {INDUSTRY_USE_CASES.map((industry) => {
            const isSelected = industry.id === activeIndustry.id;
            return (
              <button
                key={industry.id}
                type="button"
                onClick={() => setSelectedIndustryId(industry.id)}
                className={`text-left rounded-2xl border p-5 transition-all ${
                  isSelected
                    ? 'border-[#BD7D22] bg-white shadow-[0_10px_24px_-18px_rgba(189,125,34,0.35)]'
                    : 'border-[#E7DEC8] bg-[#FAF5EB]/55 hover:bg-white hover:border-[#084145]/35'
                }`}
              >
                <p className="font-editorial font-normal text-[20px] text-[#0B2326]">
                  {industry.name}
                </p>
                <p className="mt-1.5 text-[13px] leading-snug text-[#4B4437]">
                  {industry.potentialNeeds.slice(0, 3).join(' · ')}
                  {industry.potentialNeeds.length > 3 ? '…' : ''}
                </p>
                {industry.disclaimer && (
                  <p className="mt-2 text-[11.5px] font-medium text-[#8F5C14]">
                    Non-clinical research data only
                  </p>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
