import { CheckCircle2 } from 'lucide-react';
import { CORE_VALUES } from '../../data/careersData';

export function Values() {
  return (
    <section className="bg-[#FDF6ED] py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-6">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                What We Value
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              Skills Matter. Character Matters <span className="text-[#BD7D22]">Too</span>.
            </h2>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-xl border border-[#E7DEC8] bg-white/80 p-5 flex items-start gap-3.5">
              <CheckCircle2 className="h-5 w-5 text-[#084145] shrink-0 mt-0.5" />
              <p className="text-[14px] leading-[1.6] text-[#313E3E]">
                Degrees are not mandatory for every role. We evaluate candidates on relevant
                skills, experience, practical ability and role requirements—and recognise
                independent projects, portfolios, open-source contributions and demonstrated work.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {CORE_VALUES.map((item) => (
            <article
              key={item.number}
              className="rounded-2xl border border-[#E7DEC8] bg-white p-6 sm:p-7 transition-colors hover:border-[#BD7D22]/45"
            >
              <span className="font-mono-tech text-xs text-[#BD7D22]">{item.number}</span>
              <h3 className="mt-3 font-editorial font-normal text-[24px] text-[#0B2326]">
                {item.title}
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.6] text-[#313E3E]">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
