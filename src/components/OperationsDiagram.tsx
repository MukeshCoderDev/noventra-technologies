import { useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  MonitorCheck,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';

const EVAL_STEPS = [
  {
    id: 'test',
    step: '01',
    title: 'TEST AI',
    description: 'Test answers and real-world tasks.',
    icon: MonitorCheck,
  },
  {
    id: 'review',
    step: '02',
    title: 'HUMAN REVIEW',
    description: 'People review answers and identify mistakes.',
    icon: Users,
  },
  {
    id: 'measure',
    step: '03',
    title: 'MEASURE QUALITY',
    description: 'Check accuracy, safety and usefulness.',
    icon: ShieldCheck,
  },
  {
    id: 'improve',
    step: '04',
    title: 'FIND IMPROVEMENTS',
    description: 'Show where AI needs to improve.',
    icon: TrendingUp,
  },
] as const;

export function OperationsDiagram() {
  const [activeId, setActiveId] = useState<(typeof EVAL_STEPS)[number]['id']>('test');

  return (
    <div className="relative w-full max-w-[560px] mx-auto lg:ml-auto lg:mr-0 py-1">
      {/* Subtle warm champagne/teal orbital workflow arcs */}
      <svg
        className="pointer-events-none absolute inset-0 w-full h-full opacity-55"
        viewBox="0 0 560 400"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="280" cy="200" r="188" stroke="#C9943B" strokeWidth="0.9" strokeDasharray="3 7" />
        <circle cx="280" cy="200" r="126" stroke="#084145" strokeWidth="0.7" strokeOpacity="0.22" />
        <path
          d="M150 112 C235 66, 325 66, 410 112"
          stroke="#BD7D22"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <path
          d="M410 288 C325 334, 235 334, 150 288"
          stroke="#084145"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
      </svg>

      {/* Main warm-ivory frosted evaluation panel */}
      <div className="relative rounded-2xl border border-[#DDD1B8] bg-white/65 backdrop-blur-md p-4 sm:p-5 shadow-[0_20px_50px_-18px_rgba(8,65,69,0.16)]">
        <div className="flex items-start justify-between gap-4 pb-3 border-b border-[#E5DAC2]">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#BD7D22]">
              How We Help Improve AI
            </p>
            <h3 className="font-editorial text-[19px] leading-snug text-[#0B2326] mt-0.5">
              A human-guided evaluation process
            </h3>
          </div>
          <span className="font-mono-tech text-[11px] text-[#084145] bg-[#084145]/[0.07] border border-[#084145]/15 rounded-full px-2.5 py-1 whitespace-nowrap shrink-0 mt-0.5">
            01 → 04
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3.5">
          {EVAL_STEPS.map((item, idx) => {
            const Icon = item.icon;
            const isSelected = item.id === activeId;

            return (
              <button
                key={item.id}
                type="button"
                onMouseEnter={() => setActiveId(item.id)}
                onFocus={() => setActiveId(item.id)}
                onClick={() => setActiveId(item.id)}
                className={`group text-left rounded-xl border p-3.5 transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                  isSelected
                    ? 'bg-[#FDF6ED]/95 border-[#BD7D22]/65 shadow-[0_10px_24px_-10px_rgba(8,65,69,0.18)] -translate-y-0.5'
                    : 'bg-[#FDF6ED]/45 border-[#E2D6BC] hover:bg-[#FDF6ED]/80 hover:border-[#084145]/25'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span
                    className={`inline-flex h-8.5 w-8.5 items-center justify-center rounded-lg border transition-colors ${
                      isSelected
                        ? 'bg-[#084145] border-[#084145] text-[#FDF6ED]'
                        : 'bg-[#084145]/[0.08] border-[#084145]/15 text-[#084145] group-hover:bg-[#084145] group-hover:text-[#FDF6ED]'
                    }`}
                  >
                    <Icon className="h-4 w-4" strokeWidth={1.75} />
                  </span>
                  <div className="flex items-center gap-1.5">
                    <span
                      className={`font-mono-tech text-[11px] font-medium ${
                        isSelected ? 'text-[#BD7D22]' : 'text-[#5A6562]'
                      }`}
                    >
                      {item.step}
                    </span>
                    {idx < EVAL_STEPS.length - 1 && (
                      <ArrowRight className="hidden sm:inline h-3 w-3 text-[#C9943B]/75" />
                    )}
                  </div>
                </div>
                <p className="text-[12.5px] font-semibold tracking-[0.06em] text-[#0B2326]">
                  {item.title}
                </p>
                <p className="text-[12px] text-[#3B4A4A] mt-1 leading-[1.42]">
                  {item.description}
                </p>
              </button>
            );
          })}
        </div>

        {/* Human-readable process summary */}
        <div className="mt-3.5 pt-3 border-t border-[#E5DAC2] flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#1E2C2E] font-medium">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-[#084145] shrink-0" />
            <span>Human feedback → Quality checks → Clear evaluation reports</span>
          </span>
        </div>
      </div>
    </div>
  );
}
