import {
  ArrowRight,
  CheckCircle2,
  Compass,
  Info,
  MessageSquareText,
  ShieldCheck,
} from 'lucide-react';
import {
  COMMUNICATION_PRINCIPLES,
  ENGAGEMENT_MODELS,
  HOW_WE_WORK_QUALITY_PRINCIPLES,
  SECURITY_HANDLING_POINTS,
} from '../../data/howWeWorkData';
import { NoventraLogo } from '../NoventraLogo';
import { HowWeWorkFAQ } from './HowWeWorkFAQ';
import { ProjectExamples } from './ProjectExamples';
import { WorkflowExplorer } from './WorkflowExplorer';

interface HowWeWorkPageProps {
  subpath: string | null;
  onGoHowWeWork: () => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: (slug?: string) => void;
  onGoEcosystem: () => void;
  onGoSolutions: (slug?: string) => void;
  onGoCareers: () => void;
}

export function HowWeWorkPage({
  subpath,
  onGoHowWeWork,
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoSolutions,
  onGoCareers,
}: HowWeWorkPageProps) {
  const handleDiscussProject = () => {
    onGoHome('#contact');
  };

  const handleOpenCapability = (slug: string) => {
    onGoCapabilities(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenSolution = (slug: string) => {
    onGoSolutions(slug);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Explicit Not Found state for unexpected #/how-we-work/* sub-paths
  if (subpath) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Process page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested path (<span className="font-mono-tech">{subpath}</span>) does not match a
            published section in How We Work.
          </p>
          <button
            type="button"
            onClick={() => {
              onGoHowWeWork();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to How We Work</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <HowWeWorkFooter
          onGoHome={onGoHome}
          onGoEcosystem={onGoEcosystem}
          onGoCapabilities={onGoCapabilities}
          onGoSolutions={onGoSolutions}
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
                HOW WE WORK
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              From Your AI Data Challenge to a Clear, Quality-Checked{' '}
              <span className="text-[#BD7D22]">Delivery</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[58ch]">
              Every AI project is different. We begin by understanding your goals, then explore the
              data, people, processes and quality checks needed to support your project.
            </p>
            <p className="mt-3 text-[15.5px] leading-[1.64] text-[#4B4437] max-w-[58ch]">
              Noventra manages the complete requirement—not merely one isolated task—pairing
              practical AI-assisted preparation with clear communication, human expertise, and
              continuous improvement.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('workflow-explorer')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Explore the 8-Step Process</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleDiscussProject}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive 8-Step Workflow Explorer */}
      <WorkflowExplorer
        onOpenCapability={handleOpenCapability}
        onOpenSolution={handleOpenSolution}
      />

      {/* Five Illustrative Project Examples */}
      <ProjectExamples
        onOpenSolution={handleOpenSolution}
        onOpenCapability={handleOpenCapability}
      />

      {/* Communication & Collaboration */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3 mb-4">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                  Communication &amp; Collaboration
                </p>
              </div>
              <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.3vw,2.85rem)] text-[#0B2326]">
                Clear Communication at Every <span className="text-[#BD7D22]">Stage</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.64] text-[#313E3E]">
                Good communication keeps small questions from turning into costly delays. Progress
                updates, open questions, and quality findings are shared through channels agreed
                with each customer.
              </p>
              <div className="mt-5 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] px-4 py-3 flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#4B4437]">
                <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
                <p>
                  Transparency note: We do not offer an active customer portal, live dashboard, or
                  real-time reporting platform at this time.
                </p>
              </div>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
              {COMMUNICATION_PRINCIPLES.map((item) => (
                <div
                  key={item}
                  className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/65 p-5 flex items-start gap-3"
                >
                  <MessageSquareText
                    className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-[14.5px] leading-snug text-[#0B2326] font-medium">{item}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Quality Principles */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Quality Principles
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Operating Principles Behind <span className="text-[#BD7D22]">Quality</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.62] text-[#313E3E]">
              These five principles guide how we plan and review work. They are{' '}
              <strong>operating principles</strong>, not proof of external certifications or
              completed audits.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
            {HOW_WE_WORK_QUALITY_PRINCIPLES.map((item) => (
              <div
                key={item.number}
                className="grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 py-6 items-baseline"
              >
                <div className="md:col-span-5 flex items-baseline gap-4">
                  <span className="font-mono-tech text-[12px] text-[#BD7D22]">{item.number}</span>
                  <h3 className="font-editorial font-normal text-[24px] text-[#0B2326]">
                    {item.title}
                  </h3>
                </div>
                <p className="md:col-span-7 text-[15px] leading-[1.65] text-[#313E3E]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security & Responsible Data Handling */}
      <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-8 sm:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5">
                <div className="flex items-center gap-2.5 text-[#084145] mb-3">
                  <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                  <p className="font-mono-tech text-[11.5px] uppercase tracking-[0.14em]">
                    Security &amp; Responsible Data Handling
                  </p>
                </div>
                <h2 className="font-editorial font-normal text-[clamp(1.9rem,3vw,2.6rem)] leading-[1.14] text-[#0B2326]">
                  Handling Data With <span className="text-[#BD7D22]">Responsibility</span>.
                </h2>
                <p className="mt-3 text-[14.5px] leading-[1.65] text-[#313E3E]">
                  Project data should be handled according to applicable agreements, permissions and
                  security requirements agreed during scoping.
                </p>
                <p className="mt-3 text-[13px] leading-relaxed text-[#625949]">
                  Note: We do not claim unverified security certifications, encryption standards,
                  external audits, regulatory compliance badges, or dedicated infrastructure
                  guarantees.
                </p>
              </div>

              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {SECURITY_HANDLING_POINTS.map((point) => (
                  <div
                    key={point}
                    className="rounded-2xl border border-[#E7DEC8] bg-white px-4 py-3.5 flex items-start gap-2.5 text-[14px] text-[#0B2326]"
                  >
                    <CheckCircle2
                      className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engagement Models */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Possible Engagement Models
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Ways a Project Could Be <span className="text-[#BD7D22]">Structured</span>.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.62] text-[#313E3E]">
              These are <strong>proposed engagement structures</strong>—not fixed packages for
              immediate purchase. Pricing, commitments, and service arrangements are only defined
              after assessing a specific project.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {ENGAGEMENT_MODELS.map((model) => (
              <div
                key={model.id}
                className="flex flex-col justify-between rounded-3xl border border-[#E7DEC8] bg-white p-7"
              >
                <div>
                  <span className="inline-block rounded-full border border-[#CBBFA3] bg-[#FAF5EB] px-2.5 py-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.08em] text-[#5C5343]">
                    {model.label}
                  </span>
                  <h3 className="mt-4 font-editorial font-normal text-[25px] leading-snug text-[#0B2326]">
                    {model.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.62] text-[#313E3E]">
                    {model.description}
                  </p>
                </div>
                <p className="mt-5 pt-4 border-t border-[#E7DEC8] text-[13px] leading-relaxed text-[#4B4437]">
                  <strong className="text-[#0B2326]">Good fit for:</strong> {model.bestSuitedFor}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Questions */}
      <HowWeWorkFAQ />

      {/* Project Enquiry CTA */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-2xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Project Enquiry
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.7rem)] leading-[1.14] text-[#0B2326]">
                Let&apos;s Understand Your <span className="text-[#BD7D22]">Project</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                Tell us about your AI data challenge. We can explore the requirements, discuss a
                suitable workflow and determine whether Noventra&apos;s capabilities are a good
                fit.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 shrink-0">
              <button
                type="button"
                onClick={handleDiscussProject}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-7 py-3.5 text-[14px] font-medium text-white transition-colors"
              >
                <span>Discuss Your Project</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onGoSolutions();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/80 hover:bg-[#084145]/5 px-6 py-3.5 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Explore Our Solutions</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      <HowWeWorkFooter
        onGoHome={onGoHome}
        onGoEcosystem={onGoEcosystem}
        onGoCapabilities={onGoCapabilities}
        onGoSolutions={onGoSolutions}
        onGoCareers={onGoCareers}
      />
    </div>
  );
}

function HowWeWorkFooter({
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: (slug?: string) => void;
  onGoSolutions: (slug?: string) => void;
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
                  onClick={onGoEcosystem}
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
          <p>Workflow examples and engagement models are illustrative unless confirmed.</p>
        </div>
      </div>
    </footer>
  );
}
