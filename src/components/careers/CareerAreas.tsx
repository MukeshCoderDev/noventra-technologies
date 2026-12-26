import { ArrowRight, Cpu, Database, Layers, MessageSquareText, ShieldCheck, Sparkles } from 'lucide-react';
import {
  CAREER_AREAS,
  type CareerArea,
  type CareerDepartment,
} from '../../data/careersData';

interface CareerAreasProps {
  onSelectDepartment: (department: CareerDepartment) => void;
}

function AreaIcon({ name }: { name: CareerArea['icon'] }) {
  const cls = 'h-4.5 w-4.5 text-[#084145]';
  switch (name) {
    case 'database':
      return <Database className={cls} strokeWidth={1.7} />;
    case 'shield':
      return <ShieldCheck className={cls} strokeWidth={1.7} />;
    case 'message':
      return <MessageSquareText className={cls} strokeWidth={1.7} />;
    case 'cpu':
      return <Cpu className={cls} strokeWidth={1.7} />;
    case 'sparkles':
      return <Sparkles className={cls} strokeWidth={1.7} />;
    case 'layers':
      return <Layers className={cls} strokeWidth={1.7} />;
  }
}

export function CareerAreas({ onSelectDepartment }: CareerAreasProps) {
  return (
    <section id="career-areas" className="bg-[#FAF5EB] py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="max-w-2xl">
          <div className="flex items-center gap-3 mb-3.5">
            <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Career Areas
            </p>
          </div>
          <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
            Find Where Your Skills <span className="text-[#BD7D22]">Fit</span>.
          </h2>
          <p className="mt-4 text-[15.5px] leading-[1.6] text-[#313E3E]">
            Different skills make better intelligence possible. Explore the areas where you may
            contribute. These are career categories, not claims that every role is currently open.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAREER_AREAS.map((area) => (
            <article
              key={area.department}
              className="flex flex-col justify-between rounded-2xl border border-[#E7DEC8] bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#084145]/35 hover:shadow-[0_12px_28px_-16px_rgba(8,65,69,0.2)]"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#FDF6ED] border border-[#E7DEC8]">
                    <AreaIcon name={area.icon} />
                  </span>
                  <span className="font-mono-tech text-xs text-[#6B6151]">{area.number}</span>
                </div>

                <h3 className="mt-5 font-editorial font-normal text-[23px] leading-snug text-[#0B2326]">
                  {area.department}
                </h3>
                <p className="mt-2 text-[14px] leading-[1.55] text-[#4B4437]">{area.summary}</p>

                <ul className="mt-5 pt-4 border-t border-[#F0E8D7] space-y-2 text-[13.5px] text-[#313E3E]">
                  {area.roles.map((role) => (
                    <li key={role} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0" aria-hidden="true" />
                      <span>{role}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => onSelectDepartment(area.department)}
                className="mt-6 inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
              >
                <span>Check openings in this area</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
