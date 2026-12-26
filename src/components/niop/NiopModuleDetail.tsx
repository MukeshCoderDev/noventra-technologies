import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Info,
} from 'lucide-react';
import {
  resolveNiopModuleName,
  type NiopModule,
} from '../../data/niopData';
import { NiopStatusBadge } from './NiopStatusBadge';

interface NiopModuleDetailProps {
  module: NiopModule;
  onBack: () => void;
  onOpenModule: (slug: string) => void;
  onNavigateHref: (href: string) => void;
}

export function NiopModuleDetail({
  module,
  onBack,
  onOpenModule,
  onNavigateHref,
}: NiopModuleDetailProps) {
  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-14 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[#084145] hover:text-[#BD7D22] transition-colors mb-8"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to NIOP Platform Overview</span>
          </button>

          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span className="font-mono-tech text-[12px] text-[#BD7D22]">
                MODULE {module.number} OF 12
              </span>
              <NiopStatusBadge status={module.status} />
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.2rem,3.8vw,3.4rem)] text-[#0B2326]">
              {module.name}
            </h1>

            <p className="mt-4 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E]">
              {module.simpleExplanation}
            </p>

            {module.honestyNote && (
              <div className="mt-6 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.55] text-[#4B4437]">
                <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
                <p>{module.honestyNote}</p>
              </div>
            )}

            {module.publicLink && (
              <div className="mt-6">
                <button
                  type="button"
                  onClick={() => onNavigateHref(module.publicLink!.href)}
                  className="inline-flex items-center gap-2 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145] hover:text-white px-5 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
                >
                  <span>{module.publicLink.label}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] p-7">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                Purpose
              </p>
              <p className="mt-2.5 text-[15.5px] leading-[1.64] text-[#0B2326]">
                {module.purpose}
              </p>
            </div>

            <div className="rounded-3xl border border-[#E7DEC8] bg-[#FAF5EB] p-7">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                Why it matters
              </p>
              <p className="mt-2.5 text-[15px] leading-[1.64] text-[#313E3E]">
                {module.whyItMatters}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 shadow-[0_10px_24px_-20px_rgba(8,65,69,0.2)]">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                Planned responsibilities
              </p>
              <ul className="mt-4 space-y-2.5">
                {module.responsibilities.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#313E3E]"
                  >
                    <CheckCircle2
                      className="h-4 w-4 text-[#084145] shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 shadow-[0_10px_24px_-20px_rgba(8,65,69,0.2)]">
              <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                Information it manages
              </p>
              <ul className="mt-4 space-y-2.5">
                {module.informationManaged.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-[14px] text-[#313E3E]"
                  >
                    <span
                      className="mt-2 h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#FAF5EB] py-14 sm:py-16">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#625949]">
            Connections to Other NIOP Modules
          </p>
          <h2 className="mt-2 font-editorial font-normal text-[28px] text-[#0B2326]">
            Explore connected modules
          </h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {module.connectedSlugs.map((slug) => (
              <button
                key={slug}
                type="button"
                onClick={() => onOpenModule(slug)}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/35 bg-white hover:bg-[#084145] hover:text-white px-5 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
              >
                <span>{resolveNiopModuleName(slug)}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
