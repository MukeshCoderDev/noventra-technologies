import {
  ArrowRight,
  Compass,
  Globe2,
  Info,
  ShieldCheck,
  Users,
  XCircle,
} from 'lucide-react';
import {
  AI_NATIVE_NOT_LIST,
  AI_NATIVE_OPERATING_AREAS,
  BUSINESS_DIRECTION_AREAS,
  COMPANY_PRINCIPLES,
  CULTURE_PRINCIPLES,
  CUSTOMER_PROJECT_STAGES,
  CUSTOMER_SUPPORT_AREAS,
  ENGAGEMENT_STEPS,
  LEADERSHIP_PILLARS,
  PHILOSOPHY_PILLARS,
  resolveCapabilityName,
  resolveCapabilityStatus,
  WHAT_NOVENTRA_IS_NOT,
} from '../../data/companyData';
import { NoventraLogo } from '../NoventraLogo';
import { CapabilityStatusBadge } from '../capabilities/CapabilityStatusBadge';
import { CompanyApproachTabs } from './CompanyApproachTabs';
import { CompanySectionNav } from './CompanySectionNav';

interface CompanyPageProps {
  subpath: string | null;
  onGoCompany: () => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoEcosystem: () => void;
  onGoSolutions: (slug?: string) => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
  onGoCareers: () => void;
}

export function CompanyPage({
  subpath,
  onGoCompany,
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
  onGoCareers,
}: CompanyPageProps) {
  // Explicit Not Found state for unexpected #/company/* sub-paths
  if (subpath) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Company page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested path (<span className="font-mono-tech">{subpath}</span>) does not match a
            published section inside Company / About.
          </p>
          <button
            type="button"
            onClick={() => {
              onGoCompany();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Company / About</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <CompanyFooter
          onGoHome={onGoHome}
          onGoEcosystem={onGoEcosystem}
          onGoCapabilities={onGoCapabilities}
          onGoSolutions={onGoSolutions}
          onGoHowWeWork={onGoHowWeWork}
          onGoNiop={onGoNiop}
          onGoCareers={onGoCareers}
        />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* A. Company Introduction (Hero) */}
      <section
        id="company-introduction"
        className="scroll-mt-[120px] border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                  ABOUT NOVENTRA TECHNOLOGIES · AI-native Data &amp; Intelligence Operations Company
                </p>
              </div>

              <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
                Building the Intelligence Behind <span className="text-[#BD7D22]">Tomorrow</span>.
              </h1>

              <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.66] text-[#313E3E] max-w-[60ch]">
                Noventra Technologies is an AI-native Data &amp; Intelligence Operations company
                focused on providing the data, human expertise, and intelligence operations that AI
                teams need to build, evaluate, and improve their systems.
              </p>

              <p className="mt-4 text-[15.5px] leading-[1.66] text-[#4B4437] max-w-[60ch]">
                AI systems only work as well as the examples they learn from and the feedback that
                tests them. When datasets are noisy, poorly structured, or sourced without clear
                permission, models make costly mistakes and miss real-world meaning. Skilled human
                judgement remains essential—bringing context, nuance, accuracy, and responsibility
                where automation alone falls short.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
                >
                  <span>Explore AI Capabilities</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onGoHome('#contact')}
                  className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
                >
                  <span>Contact / Project Enquiry</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl border border-[#E7DEC8] bg-white p-6 sm:p-8">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                  Clear Positioning
                </p>
                <h2 className="mt-2 font-editorial font-normal text-[25px] leading-snug text-[#0B2326]">
                  An AI-native Data &amp; Intelligence Operations company.
                </h2>
                <p className="mt-2.5 text-[14px] leading-[1.6] text-[#313E3E]">
                  Noventra manages the complete requirement—not merely one isolated task—connecting
                  data sourcing and licensing, human expertise, annotation and engineering, AI
                  evaluation, and managed operations.
                </p>

                <div className="mt-5 pt-5 border-t border-[#E7DEC8]">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#625949]">
                    What Noventra is not
                  </p>
                  <ul className="mt-3 space-y-2.5 text-[13.5px] text-[#4B4437]">
                    {WHAT_NOVENTRA_IS_NOT.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <XCircle
                          className="h-4 w-4 text-[#8F5C14] shrink-0 mt-0.5"
                          aria-hidden="true"
                        />
                        <span>Not {item.charAt(0).toLowerCase() + item.slice(1)}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437] max-w-4xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Transparency notice:</strong> This page clearly
              separates Noventra&apos;s current foundational focus from capabilities under
              development and long-term strategic ambitions. We do not publish unconfirmed client
              lists, partnerships, certifications, office locations, or operational metrics.
            </p>
          </div>
        </div>
      </section>

      {/* Working in-page section navigation */}
      <CompanySectionNav />

      {/* B. Our Mission & C. Our Vision */}
      <section
        id="company-mission-vision"
        className="scroll-mt-[120px] bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            <article className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                    Our Mission
                  </p>
                </div>
                <h2 className="font-editorial font-normal leading-[1.15] text-[clamp(1.8rem,3vw,2.5rem)] text-[#0B2326]">
                  Better AI through quality data, human intelligence, and{' '}
                  <span className="text-[#BD7D22]">responsible operations</span>.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.66] text-[#313E3E]">
                  Our mission is to help build more reliable, useful, and accountable AI systems by
                  combining carefully prepared data, skilled human judgement, lawful and responsible
                  data practices, and organised operating processes.
                </p>
              </div>
              <p className="mt-6 pt-5 border-t border-[#E7DEC8] text-[13px] font-medium text-[#625949]">
                Guides how we scope, document, and evaluate work today.
              </p>
            </article>

            <article className="rounded-3xl border border-dashed border-[#CBBFA3] bg-[#FDF6ED] p-8 sm:p-10 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className="h-[1.5px] w-9 bg-[#084145] shrink-0" aria-hidden="true" />
                  <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                    Our Vision · Long-Term Ambition
                  </p>
                </div>
                <h2 className="font-editorial font-normal leading-[1.15] text-[clamp(1.8rem,3vw,2.5rem)] text-[#0B2326]">
                  A trusted contributor to the{' '}
                  <span className="text-[#BD7D22]">global AI ecosystem</span>.
                </h2>
                <p className="mt-4 text-[15.5px] leading-[1.66] text-[#313E3E]">
                  Our long-term ambition is to contribute meaningfully to the global AI ecosystem
                  through high-integrity data, diverse human expertise, supportive internal
                  technology, and dependable operational capabilities developed progressively over
                  time.
                </p>
              </div>
              <p className="mt-6 pt-5 border-t border-[#E7DEC8] text-[13px] font-medium text-[#625949]">
                Represents where we aim to grow—not claims of completed global scale.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* D. Our Philosophy */}
      <section
        id="company-philosophy"
        className="scroll-mt-[120px] bg-white py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Our Philosophy
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Human intelligence powering <span className="text-[#BD7D22]">better AI</span>.
            </h2>
            <p className="mt-4 text-[16px] leading-[1.66] text-[#313E3E]">
              Every strong AI workflow rests on deliberate choices made by people: which data is
              lawful and relevant to collect, how ambiguous examples should be labelled, what counts
              as an accurate answer, and when a model needs improvement before release.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PHILOSOPHY_PILLARS.map((pillar, index) => (
              <div
                key={pillar.title}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/70 p-6"
              >
                <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                  0{index + 1}
                </span>
                <h3 className="mt-2 font-editorial font-normal text-[23px] leading-snug text-[#0B2326]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#4B4437]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* E. What We Believe */}
      <section
        id="company-principles"
        className="scroll-mt-[120px] bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                What We Believe
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Seven Principles Guiding Our <span className="text-[#BD7D22]">Work</span>.
            </h2>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {COMPANY_PRINCIPLES.map((principle) => (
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
                <p className="md:col-span-7 text-[15px] leading-[1.64] text-[#313E3E]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* F. Our Business Direction */}
      <section
        id="company-direction"
        className="scroll-mt-[120px] bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Our Business Direction
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Five Business Pillars Behind Better <span className="text-[#BD7D22]">AI</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.62] text-[#313E3E]">
              Each pillar connects directly to Noventra&apos;s mission. Readiness badges stay linked
              to our central AI Capabilities directory so availability stays transparent.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {BUSINESS_DIRECTION_AREAS.map((area) => {
              const status = resolveCapabilityStatus(area.capabilitySlug);
              const capName = resolveCapabilityName(area.capabilitySlug);
              return (
                <article
                  key={area.number}
                  className="flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-white p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                        Pillar {area.number}
                      </span>
                      <CapabilityStatusBadge status={status} compact />
                    </div>

                    <h3 className="mt-3 font-editorial font-normal text-[24px] leading-snug text-[#0B2326]">
                      {area.title}
                    </h3>
                    <p className="mt-2.5 text-[14px] leading-[1.62] text-[#313E3E]">
                      {area.summary}
                    </p>
                    <p className="mt-3 text-[13px] leading-[1.58] text-[#4B4437]">
                      <strong className="text-[#0B2326]">Mission link:</strong>{' '}
                      {area.missionConnection}
                    </p>

                    <div className="mt-4 pt-4 border-t border-[#E7DEC8] flex flex-wrap gap-1.5">
                      {area.focusItems.map((item) => (
                        <span
                          key={item}
                          className="rounded-full bg-[#FAF5EB] border border-[#E7DEC8] px-2.5 py-0.5 text-[11.5px] text-[#4B4437]"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-[#E7DEC8] flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => {
                        onGoCapabilities(area.capabilitySlug);
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors"
                    >
                      <span>{capName}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>

                    {area.relatedSolutionSlug && (
                      <button
                        type="button"
                        onClick={() => {
                          onGoSolutions(area.relatedSolutionSlug);
                          window.scrollTo({ top: 0, behavior: 'smooth' });
                        }}
                        className="text-[12px] font-medium text-[#625949] hover:text-[#084145] underline underline-offset-4 transition-colors"
                      >
                        Related solution
                      </button>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* AI-Native Operating Model */}
      <section
        id="company-operating-model"
        className="scroll-mt-[120px] bg-white py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                AI-Native Operating Model
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              What AI-Native Means in <span className="text-[#BD7D22]">Practice</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              Each area below is clearly marked by current maturity so visitors can distinguish
              present habits from capabilities under development and long-term ambitions.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {AI_NATIVE_OPERATING_AREAS.map((area) => (
              <div
                key={area.number}
                className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/70 p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-[11px] text-[#BD7D22]">{area.number}</span>
                    <span className="rounded-full border border-[#CBBFA3] bg-white px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-[0.06em] text-[#5C5343]">
                      {area.status}
                    </span>
                  </div>
                  <h3 className="mt-3 font-editorial font-normal text-[22px] leading-snug text-[#0B2326]">
                    {area.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">
                    {area.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-2xl border border-[#BD7D22]/35 bg-[#FAF5EB] p-6 sm:p-8">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8F5C14]">
              What AI-native does not mean
            </p>
            <ul className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3 text-[14px] text-[#313E3E]">
              {AI_NATIVE_NOT_LIST.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <XCircle className="h-4 w-4 text-[#8F5C14] shrink-0 mt-0.5" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Customer Project Lifecycle */}
      <section
        id="company-engine"
        className="scroll-mt-[120px] bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                How Projects Work
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              From Initial Brief to Documented <span className="text-[#BD7D22]">Handover</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              Six clear steps outline how Noventra approaches AI data, human intelligence, and
              evaluation work—with rights clarity and human oversight built in from the start.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOMER_PROJECT_STAGES.map((stage) => (
              <div
                key={stage.number}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-6"
              >
                <span className="font-mono-tech text-[11px] text-[#BD7D22]">
                  Step {stage.number}
                </span>
                <h3 className="mt-2 font-editorial font-normal text-[23px] text-[#0B2326]">
                  {stage.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">{stage.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How We Support AI Teams */}
      <section
        id="company-support"
        className="scroll-mt-[120px] bg-white py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                How We Support AI Teams
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Focused Support Across the Data <span className="text-[#BD7D22]">Workflow</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
              Rather than offering isolated tasks, Noventra organises its capabilities around six
              practical areas designed to support reliable AI data and evaluation outcomes.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CUSTOMER_SUPPORT_AREAS.map((area) => (
              <div
                key={area.number}
                className="rounded-2xl border border-dashed border-[#CBBFA3] bg-[#FDF6ED]/65 p-6"
              >
                <span className="font-mono-tech text-[11px] text-[#084145]">
                  Area {area.number}
                </span>
                <h3 className="mt-2 font-editorial font-normal text-[22px] text-[#0B2326]">
                  {area.title}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Starting a Project with Noventra */}
      <section
        id="company-engagement"
        className="scroll-mt-[120px] bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Working With Noventra
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              How to Start a <span className="text-[#BD7D22]">Project</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
              If your team is planning a data sourcing, language, annotation, or AI evaluation
              initiative, here is how an initial conversation moves toward a clearly scoped brief.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
            {ENGAGEMENT_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-5 flex flex-col justify-between"
              >
                <div>
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.06em] text-[#BD7D22]">
                    {item.step}
                  </span>
                  <h3 className="mt-2 font-editorial font-normal text-[21px] leading-snug text-[#0B2326]">
                    {item.title}
                  </h3>
                </div>
                <p className="mt-3 pt-3 border-t border-[#E7DEC8] text-[12.5px] leading-relaxed text-[#4B4437]">
                  {item.summary}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#/contact"
              className="inline-flex items-center gap-2 rounded-full bg-[#084145] px-6 py-3 text-sm font-semibold text-[#FDF6ED] hover:bg-[#063134] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
            >
              <span>Discuss a Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <button
              type="button"
              onClick={onGoHowWeWork}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
            >
              <span>Explore How We Work</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* G. Our Approach to the Future */}
      <section
        id="company-approach"
        className="scroll-mt-[120px] bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl mb-8">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Our Approach to the Future
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Building Capabilities <span className="text-[#BD7D22]">Progressively</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              We intend to grow step by step—proving quality foundations before claiming scale, and
              distinguishing honestly between current focus, active development, and long-term
              plans.
            </p>
          </div>

          <CompanyApproachTabs />
        </div>
      </section>

      {/* H. Global Outlook */}
      <section
        id="company-outlook"
        className="scroll-mt-[120px] bg-white py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-8 sm:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3 mb-4">
                <Globe2 className="h-4.5 w-4.5 text-[#084145]" aria-hidden="true" />
                <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                  Global Outlook
                </p>
              </div>
              <h2 className="font-editorial font-normal leading-[1.14] text-[clamp(1.9rem,3.1vw,2.75rem)] text-[#0B2326]">
                An International Ambition Rooted in{' '}
                <span className="text-[#BD7D22]">Collaboration</span>.
              </h2>
              <p className="mt-4 text-[15.5px] leading-[1.66] text-[#313E3E]">
                Artificial intelligence touches people across cultures, languages, and industries.
                Noventra&apos;s ambition is to participate in the global AI ecosystem through
                respectful international collaboration, diverse human expertise, and responsible
                data operations.
              </p>
              <p className="mt-3 text-[14px] leading-[1.62] text-[#4B4437]">
                Honesty note: Sharing a global outlook describes our long-term direction. It does
                not represent claimed international offices, existing overseas customers, or
                announced regional partnerships.
              </p>
            </div>

            <div className="lg:col-span-5 space-y-4">
              {[
                {
                  title: 'International collaboration',
                  text: 'Working clearly across time zones, written standards, and shared project expectations.',
                },
                {
                  title: 'Diverse human expertise',
                  text: 'Welcoming perspectives from language specialists, researchers, reviewers, and subject-matter contributors.',
                },
                {
                  title: 'Responsible data operations',
                  text: 'Respecting local consent, usage rights, and privacy expectations wherever authorised data is handled.',
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E7DEC8] bg-white p-5"
                >
                  <h3 className="font-editorial font-normal text-[21px] text-[#0B2326]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-[1.58] text-[#4B4437]">
                    {item.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* I. Company Culture */}
      <section
        id="company-culture"
        className="scroll-mt-[120px] bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <Users className="h-4.5 w-4.5 text-[#084145]" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Company Culture
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Working Principles We Aim to <span className="text-[#BD7D22]">Establish</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
              These six habits describe the environment Noventra intends to build as teams form—they
              are aspirational working principles rather than claims about an established workforce
              or unconfirmed employee benefits.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {CULTURE_PRINCIPLES.map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-[#E7DEC8] bg-white p-6"
              >
                <h3 className="font-editorial font-normal text-[22px] text-[#0B2326]">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-[14px] leading-[1.62] text-[#4B4437]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* J. Leadership & Company Governance */}
      <section
        id="company-governance"
        className="scroll-mt-[120px] bg-white py-16 sm:py-20 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <ShieldCheck className="h-4.5 w-4.5 text-[#084145]" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Leadership &amp; Company Governance
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Stewardship Built on <span className="text-[#BD7D22]">Accountability</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#313E3E]">
              Our leadership philosophy emphasises clear direction, honest communication, ethical
              judgement, and durable organisational foundations over hype. Individual executive
              profiles will only be published when formally confirmed.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {LEADERSHIP_PILLARS.map((pillar) => (
              <div
                key={pillar.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-5 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono-tech text-[12px] text-[#BD7D22]">{pillar.number}</span>
                  <h3 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                    {pillar.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-[15px] leading-[1.62] text-[#313E3E]">
                  {pillar.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* K. Closing Section */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Human intelligence powering better AI.
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.2vw,2.85rem)] leading-[1.14] text-[#0B2326]">
                Building the Intelligence Behind <span className="text-[#BD7D22]">Tomorrow</span>.
              </h2>
              <p className="mt-3 text-[15.5px] leading-[1.65] text-[#313E3E]">
                Whether you are exploring data preparation and AI evaluation needs, learning how our
                ecosystem fits together, or registering interest in future roles, you can jump
                directly to the next application below.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
              {[
                {
                  label: 'AI Capabilities',
                  sub: 'Six capability modules & readiness',
                  action: () => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                  primary: true,
                },
                {
                  label: 'Global AI Ecosystem',
                  sub: 'How capabilities connect together',
                  action: () => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                  primary: false,
                },
                {
                  label: 'Careers',
                  sub: 'Talent community & hiring approach',
                  action: () => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                  primary: false,
                },
                {
                  label: 'Contact / Project Enquiry',
                  sub: 'Start a scoping conversation',
                  action: () => onGoHome('#contact'),
                  primary: false,
                },
              ].map((item) => (
                <button
                  key={item.label}
                  type="button"
                  onClick={item.action}
                  className={`flex flex-col justify-between rounded-2xl border p-5 text-left transition-colors ${
                    item.primary
                      ? 'border-[#084145] bg-[#084145] text-white hover:bg-[#063134]'
                      : 'border-[#E7DEC8] bg-[#FAF5EB] text-[#0B2326] hover:border-[#084145] hover:bg-white'
                  }`}
                >
                  <div>
                    <span className="inline-flex items-center justify-between w-full gap-2 text-[15px] font-semibold">
                      <span>{item.label}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                    </span>
                    <p
                      className={`mt-1.5 text-[12.5px] leading-snug ${
                        item.primary ? 'text-white/80' : 'text-[#4B4437]'
                      }`}
                    >
                      {item.sub}
                    </p>
                  </div>
                </button>
              ))}
            </div>

            <div className="mt-6 pt-5 border-t border-[#E7DEC8] flex flex-wrap items-center gap-x-6 gap-y-2 text-[13.5px] text-[#4B4437]">
              <span className="text-[12px] font-mono-tech uppercase tracking-[0.1em] text-[#625949]">
                Also explore:
              </span>
              <button
                type="button"
                onClick={() => {
                  onGoSolutions();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-medium text-[#084145] hover:text-[#BD7D22] transition-colors"
              >
                Solutions &amp; Use Cases
              </button>
              <button
                type="button"
                onClick={onGoHowWeWork}
                className="font-medium text-[#084145] hover:text-[#BD7D22] transition-colors"
              >
                How We Work
              </button>
              <button
                type="button"
                onClick={() => {
                  onGoNiop();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="font-medium text-[#084145] hover:text-[#BD7D22] transition-colors"
              >
                NIOP Platform
              </button>
            </div>
          </div>
        </div>
      </section>

      <CompanyFooter
        onGoHome={onGoHome}
        onGoEcosystem={onGoEcosystem}
        onGoCapabilities={onGoCapabilities}
        onGoSolutions={onGoSolutions}
        onGoHowWeWork={onGoHowWeWork}
        onGoNiop={onGoNiop}
        onGoCareers={onGoCareers}
      />
    </div>
  );
}

function CompanyFooter({
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: (slug?: string) => void;
  onGoSolutions: (slug?: string) => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
  onGoCareers: () => void;
}) {
  return (
    <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <NoventraLogo variant="dark" />
            <p className="mt-4 text-[14.5px] font-medium text-[#0B2326]">
              Human intelligence powering better AI.
            </p>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Building the intelligence behind tomorrow.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Applications
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Global AI Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  AI Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoSolutions();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Solutions &amp; Use Cases
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoHowWeWork}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  How We Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoNiop();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  NIOP Platform
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Company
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
                  onClick={() => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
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
          <p>Current focus, active development, and long-term ambitions are distinguished openly.</p>
        </div>
      </div>
    </footer>
  );
}
