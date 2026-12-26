import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Info,
  ShieldAlert,
} from 'lucide-react';
import {
  resolveCapabilityLabel,
  resolveSolutionName,
  type SolutionCategory,
} from '../../data/solutionsData';
import { CapabilityStatusBadge } from '../capabilities/CapabilityStatusBadge';

interface SolutionDetailProps {
  solution: SolutionCategory;
  onBack: () => void;
  onOpenSolution: (slug: string) => void;
  onOpenCapability: (slug: string) => void;
  onDiscussProject: () => void;
}

export function SolutionDetail({
  solution,
  onBack,
  onOpenSolution,
  onOpenCapability,
  onDiscussProject,
}: SolutionDetailProps) {
  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* Breadcrumb & Hero */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#084145] hover:text-[#BD7D22] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Solutions &amp; Use Cases</span>
          </button>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono-tech text-[12px] text-[#BD7D22]">
                SOLUTION {solution.number}
              </span>
              <CapabilityStatusBadge status={solution.status} />
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.2rem,3.8vw,3.4rem)] text-[#0B2326]">
              {solution.name}
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E]">
              {solution.shortSummary}
            </p>

            {solution.importantNote && (
              <div className="mt-6 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#4B4437]">
                <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{solution.importantNote}</p>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onDiscussProject}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onBack}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Browse All 6 Solutions</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Customer Challenge & 2. Why It Matters */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-7 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                01 · Customer Challenge
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[26px] text-[#0B2326]">
                The problem teams face
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#313E3E]">
                {solution.customerChallenge}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-7 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                02 · Why the Challenge Matters
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[26px] text-[#0B2326]">
                Why it affects AI quality
              </h2>
              <p className="mt-3 text-[15px] leading-[1.68] text-[#313E3E]">
                {solution.whyItMatters}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. How Noventra Could Help & 4. Workflow */}
      <section className="bg-[#FAF5EB] py-14 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
              03 · How Noventra Could Help
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] leading-snug text-[#0B2326]">
              Support activities
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B4437]">
              Actual activities depend on project scope, permissions, and current capability
              readiness.
            </p>

            <ul className="mt-6 space-y-2.5">
              {solution.howNoventraHelps.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC8] bg-white px-4 py-3 text-[14.5px] font-medium text-[#0B2326]"
                >
                  <CheckCircle2
                    className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-7">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
              04 · Illustrative Workflow
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] leading-snug text-[#0B2326]">
              How work moves step by step
            </h2>
            <p className="mt-2.5 text-[14.5px] leading-relaxed text-[#4B4437]">
              This is an illustrative sequence—every project is shaped around its own inputs and
              review needs.
            </p>

            <div className="mt-6 space-y-4">
              {solution.workflow.map((stage) => (
                <div
                  key={stage.step}
                  className="rounded-2xl border border-[#E7DEC8] bg-white p-5 sm:p-6 flex items-start gap-4"
                >
                  <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#084145] font-mono-tech text-[12px] font-medium text-white shrink-0">
                    {stage.step}
                  </span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-[#0B2326]">{stage.title}</h3>
                    <p className="mt-1.5 text-[14px] leading-[1.6] text-[#4B4437]">{stage.detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Human Expertise & 6. Technology/Data Processes + Plain-Language Terms */}
      <section className="bg-white py-14 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED]/70 p-7 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                05 · Human Expertise Involved
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[25px] text-[#0B2326]">
                People behind the review
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#313E3E]">
                {solution.humanExpertise}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED]/70 p-7 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                06 · Technology &amp; Data Processes
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[25px] text-[#0B2326]">
                Formats, checks &amp; organisation
              </h2>
              <p className="mt-3 text-[14.5px] leading-[1.65] text-[#313E3E]">
                {solution.technologyAndProcesses}
              </p>
            </div>
          </div>

          {solution.plainTerms.length > 0 && (
            <div className="mt-8 rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-8">
              <div className="flex items-center gap-2.5 text-[#084145]">
                <BookOpen className="h-4.5 w-4.5" aria-hidden="true" />
                <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.12em]">
                  Plain-Language Guide to Technical Terms
                </p>
              </div>
              <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-4">
                {solution.plainTerms.map((item) => (
                  <div
                    key={item.term}
                    className="rounded-2xl border border-[#E7DEC8] bg-white p-4"
                  >
                    <p className="text-[14px] font-semibold text-[#0B2326]">{item.term}</p>
                    <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4B4437]">
                      {item.meaning}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 7. Potential Deliverables & 8. Quality Considerations */}
      <section className="bg-[#FDF6ED] py-14 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-8">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
              07 · Potential Deliverables
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[26px] text-[#0B2326]">
              What outputs may include
            </h2>
            <ul className="mt-5 space-y-3">
              {solution.deliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#313E3E]">
                  <CheckCircle2
                    className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-8">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
              08 · Quality Considerations
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[26px] text-[#0B2326]">
              What matters for reliable results
            </h2>
            <ul className="mt-5 space-y-3">
              {solution.qualityConsiderations.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[14.5px] text-[#313E3E]">
                  <ShieldAlert
                    className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 9. Related Capabilities & 10. Related Use Cases */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-8">
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
              09 · Related Capabilities
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[25px] text-[#0B2326]">
              Capabilities powering this solution
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {solution.relatedCapabilitySlugs.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onOpenCapability(slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#084145]/35 bg-[#FDF6ED] hover:bg-[#084145] hover:text-white px-4 py-2 text-[13.5px] font-medium text-[#084145] transition-colors"
                >
                  <span>{resolveCapabilityLabel(slug)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
              10 · Related Use Cases
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[25px] text-[#0B2326]">
              Explore connected solutions
            </h2>
            <div className="mt-5 flex flex-wrap gap-2.5">
              {solution.relatedSolutionSlugs.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  onClick={() => onOpenSolution(slug)}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#DDD3BD] bg-[#FAF5EB] hover:border-[#BD7D22] hover:text-[#8F5C14] px-4 py-2 text-[13.5px] font-medium text-[#0B2326] transition-colors"
                >
                  <span>{resolveSolutionName(slug)}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 11. Discuss a Project CTA */}
      <section className="bg-[#FDF6ED] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-2xl">
              <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em] text-[#BD7D22]">
                11 · Next Step
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.85rem,3vw,2.5rem)] leading-[1.15] text-[#0B2326]">
                Have a challenge like <span className="text-[#BD7D22]">{solution.name}</span>?
              </h2>
              <p className="mt-3 text-[15px] leading-[1.62] text-[#313E3E]">
                Tell us what you are building and what data questions you face. Our team will
                explore whether Noventra&apos;s capabilities are a practical fit.
              </p>
            </div>
            <button
              type="button"
              onClick={onDiscussProject}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white transition-colors shrink-0 w-fit"
            >
              <span>Discuss Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
