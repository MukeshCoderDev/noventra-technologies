import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Database,
  Eye,
  Info,
  Layers,
  MessageSquareText,
  ShieldCheck,
  Users,
} from 'lucide-react';
import {
  getCapabilityBySlug,
  type CapabilityIconKey,
  type CapabilityModule,
} from '../../data/capabilitiesData';
import { CapabilityStatusBadge } from './CapabilityStatusBadge';

interface CapabilityDetailProps {
  capability: CapabilityModule;
  onBack: () => void;
  onOpenCapability: (slug: string) => void;
  onDiscussProject: () => void;
}

function ModuleIcon({ name, className }: { name: CapabilityIconKey; className?: string }) {
  switch (name) {
    case 'database':
      return <Database className={className} strokeWidth={1.7} />;
    case 'users':
      return <Users className={className} strokeWidth={1.7} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.7} />;
    case 'message':
      return <MessageSquareText className={className} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.7} />;
    case 'eye':
      return <Eye className={className} strokeWidth={1.7} />;
  }
}

export function CapabilityDetail({
  capability,
  onBack,
  onOpenCapability,
  onDiscussProject,
}: CapabilityDetailProps) {
  const relatedModules = capability.relatedSlugs
    .map((slug) => getCapabilityBySlug(slug))
    .filter((mod): mod is CapabilityModule => Boolean(mod));

  return (
    <article className="bg-[#FDF6ED]">
      {/* Detail Hero Band */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-12 sm:py-16">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Back to All Capabilities</span>
          </button>

          <div className="mt-7 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-[#E7DEC8]">
                  <ModuleIcon name={capability.icon} className="h-5 w-5 text-[#084145]" />
                </span>
                <span className="font-mono-tech text-[12px] text-[#BD7D22]">
                  Module {capability.number}
                </span>
                <CapabilityStatusBadge status={capability.status} />
              </div>

              <h1 className="font-editorial font-normal text-[clamp(2.15rem,3.6vw,3.3rem)] leading-[1.09] tracking-[-0.015em] text-[#0B2326]">
                {capability.name}
              </h1>

              <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.6] text-[#313E3E] max-w-[58ch]">
                {capability.shortTagline}
              </p>
            </div>

            <button
              type="button"
              onClick={onDiscussProject}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/18 transition-colors shrink-0 w-fit"
            >
              <span>Discuss Your AI Data Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="bg-white py-14 sm:py-16 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1160px] px-6 sm:px-10 space-y-14">
          {/* 2. Simple Explanation & 3. Business Problem */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/65 p-6 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Simple Explanation
              </p>
              <p className="mt-3 text-[16px] leading-[1.68] text-[#0B2326]">
                {capability.simpleExplanation}
              </p>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-8">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#084145]">
                Problem It Addresses
              </p>
              <p className="mt-3 text-[15px] leading-[1.65] text-[#313E3E]">
                {capability.businessProblem}
              </p>
            </div>
          </div>

          {capability.importantNote && (
            <div className="rounded-2xl border border-[#BD7D22]/40 bg-[#FDF6ED] px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.6] text-[#4B4437]">
              <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" />
              <p>{capability.importantNote}</p>
            </div>
          )}

          {/* 4. What Noventra Does */}
          <div>
            <div className="max-w-2xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                What Noventra Covers
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] text-[#0B2326]">
                Included Capability Areas
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 md:grid-cols-2 gap-4">
              {capability.services.map((service) => (
                <div
                  key={service.name}
                  className="rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/40 p-5 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <h3 className="text-[16px] font-semibold text-[#0B2326]">{service.name}</h3>
                      <CapabilityStatusBadge status={service.status} compact />
                    </div>
                    <p className="mt-2 text-[14px] leading-[1.6] text-[#313E3E]">
                      {service.explanation}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 5. How the Workflow Operates */}
          <div>
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
              How the Workflow Operates
            </p>
            <h2 className="mt-2 font-editorial font-normal text-[28px] sm:text-[32px] text-[#0B2326]">
              Typical Step-by-Step Flow
            </h2>

            <ol className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {capability.workflow.map((step) => (
                <li
                  key={step.step}
                  className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-5"
                >
                  <span className="font-mono-tech text-[11.5px] font-semibold text-[#BD7D22]">
                    Step {step.step}
                  </span>
                  <h3 className="mt-2 text-[16px] font-semibold text-[#0B2326]">{step.title}</h3>
                  <p className="mt-2 text-[13.5px] leading-[1.6] text-[#313E3E]">{step.detail}</p>
                </li>
              ))}
            </ol>
          </div>

          {/* 6. Deliverables, 7. Use Cases, 8. Quality Considerations */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="rounded-2xl border border-[#E7DEC8] bg-white p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                Deliverables
              </p>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.55] text-[#313E3E]">
                {capability.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#084145] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E7DEC8] bg-white p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                Relevant Use Cases
              </p>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.55] text-[#313E3E]">
                {capability.useCases.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0 mt-2" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-[#E7DEC8] bg-white p-6">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                Quality &amp; Review Considerations
              </p>
              <ul className="mt-4 space-y-3 text-[14px] leading-[1.55] text-[#313E3E]">
                {capability.qualityConsiderations.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <ShieldCheck className="h-4 w-4 text-[#084145] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* 9. Related Capabilities */}
          <div className="pt-4 border-t border-[#E7DEC8]">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
              Related Capabilities
            </p>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
              {relatedModules.map((mod) => (
                <button
                  key={mod.slug}
                  type="button"
                  onClick={() => onOpenCapability(mod.slug)}
                  className="group rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/60 hover:bg-[#FDF6ED] hover:border-[#084145]/40 p-5 text-left transition-all duration-200 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono-tech text-[11px] text-[#BD7D22]">{mod.number}</span>
                      <CapabilityStatusBadge status={mod.status} compact />
                    </div>
                    <h3 className="mt-2.5 font-editorial font-normal text-[21px] text-[#0B2326]">
                      {mod.name}
                    </h3>
                    <p className="mt-1.5 text-[13px] leading-[1.5] text-[#4B4437]">
                      {mod.shortTagline}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#084145] group-hover:text-[#BD7D22] transition-colors">
                    <span>Explore module</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* 10. Bottom Project Discussion CTA */}
          <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-7 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="max-w-xl">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                Start a Conversation
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[28px] text-[#0B2326]">
                Have a specific data or evaluation need?
              </h2>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#313E3E]">
                Share your goals and we will clarify which capabilities are ready for your project
                scope.
              </p>
            </div>
            <button
              type="button"
              onClick={onDiscussProject}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors shrink-0 w-fit"
            >
              <span>Discuss Your AI Data Project</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </section>
    </article>
  );
}
