import { useState } from 'react';
import { ArrowRight, Info } from 'lucide-react';
import {
  PROJECT_WORKFLOW_EXAMPLES,
  resolveCapName,
  resolveSolName,
} from '../../data/howWeWorkData';

interface ProjectExamplesProps {
  onOpenSolution: (slug: string) => void;
  onOpenCapability: (slug: string) => void;
}

export function ProjectExamples({
  onOpenSolution,
  onOpenCapability,
}: ProjectExamplesProps) {
  const [selectedId, setSelectedId] = useState(PROJECT_WORKFLOW_EXAMPLES[0].id);

  const activeExample =
    PROJECT_WORKFLOW_EXAMPLES.find((ex) => ex.id === selectedId) ??
    PROJECT_WORKFLOW_EXAMPLES[0];

  return (
    <section
      id="project-examples"
      className="bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-3xl">
          <div className="flex items-center gap-3 mb-4">
            <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
            <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Adaptable Workflows
            </p>
          </div>
          <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
            One Process. Different Project <span className="text-[#BD7D22]">Requirements</span>.
          </h2>
          <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
            The eight-step framework provides structure, while the actual workflow changes to fit
            each project&apos;s data, permissions, and quality goals.
          </p>
        </div>

        <div className="mt-6 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13px] leading-[1.55] text-[#4B4437] max-w-3xl">
          <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
          <p>
            <strong className="text-[#0B2326]">Illustrative workflows:</strong> The five examples
            below show how Noventra&apos;s process could be tailored for different project types.
            They are <strong>not</strong> completed Noventra customer projects.
          </p>
        </div>

        {/* Selector tabs */}
        <div
          className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3"
          role="tablist"
          aria-label="Illustrative project workflow examples"
        >
          {PROJECT_WORKFLOW_EXAMPLES.map((example) => {
            const isSelected = example.id === activeExample.id;
            return (
              <button
                key={example.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setSelectedId(example.id)}
                className={`text-left rounded-2xl border p-4 sm:p-5 transition-all ${
                  isSelected
                    ? 'bg-[#084145] border-[#084145] text-white shadow-[0_12px_24px_-16px_rgba(8,65,69,0.5)]'
                    : 'bg-white border-[#E7DEC8] text-[#0B2326] hover:border-[#084145]/45'
                }`}
              >
                <p
                  className={`font-mono-tech text-[10.5px] uppercase tracking-[0.12em] ${
                    isSelected ? 'text-[#E7C280]' : 'text-[#BD7D22]'
                  }`}
                >
                  {example.code}
                </p>
                <p className="mt-1.5 text-[15px] font-semibold leading-snug">{example.title}</p>
              </button>
            );
          })}
        </div>

        {/* Selected example detail */}
        <div className="mt-6 rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-9">
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-6">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                {activeExample.code} · Illustrative Workflow
              </p>
              <h3 className="mt-1.5 font-editorial font-normal text-[28px] sm:text-[32px] leading-snug text-[#0B2326]">
                {activeExample.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-relaxed text-[#4B4437]">
                {activeExample.summary}
              </p>
            </div>

            <div className="flex flex-wrap gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onOpenSolution(activeExample.relatedSolutionSlug)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#084145] hover:bg-[#063134] px-4 py-2 text-[12.5px] font-medium text-white transition-colors"
              >
                <span>{resolveSolName(activeExample.relatedSolutionSlug)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              {activeExample.relatedCapabilitySlugs.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onOpenCapability(slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/30 bg-[#FDF6ED] hover:border-[#BD7D22] hover:text-[#8F5C14] px-3.5 py-2 text-[12.5px] font-medium text-[#084145] transition-colors"
                >
                  <span>{resolveCapName(slug)}</span>
                </button>
              ))}
            </div>
          </div>

          <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeExample.steps.map((stepText, idx) => (
              <li
                key={stepText}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/70 p-4 sm:p-5 flex items-start gap-3"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white border border-[#DDD3BD] font-mono-tech text-[11px] font-medium text-[#084145] shrink-0">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <p className="text-[14px] leading-snug text-[#0B2326]">{stepText}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
