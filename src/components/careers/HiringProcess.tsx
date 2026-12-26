import { HIRING_STEPS } from '../../data/careersData';

export function HiringProcess() {
  return (
    <section id="hiring-process" className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3.5">
            <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              How We Hire
            </p>
          </div>
          <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
            A Clear and Respectful Hiring <span className="text-[#BD7D22]">Journey</span>.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#313E3E]">
            The exact process may differ by role and no fixed timelines are promised until role
            schedules are confirmed. Here is how our general hiring journey works.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {HIRING_STEPS.map((stage) => (
            <li
              key={stage.step}
              className="relative rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/55 p-6 sm:p-7 flex flex-col"
            >
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[#E7DEC8]">
                <span className="font-mono-tech text-[11.5px] font-medium tracking-[0.12em] uppercase text-[#BD7D22]">
                  {stage.label}
                </span>
                <span className="font-mono-tech text-xs text-[#084145] bg-white border border-[#E7DEC8] rounded-full px-2.5 py-0.5">
                  {stage.step} / 06
                </span>
              </div>
              <h3 className="mt-5 font-editorial font-normal text-[23px] text-[#0B2326]">
                {stage.title}
              </h3>
              <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#313E3E]">
                {stage.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
