import { useState } from 'react';
import { CheckCircle2, Clock, Compass } from 'lucide-react';
import { PROGRESSION_STAGES, type ProgressionStage } from '../../data/companyData';

type ViewMode = ProgressionStage['id'] | 'all';

function StageIcon({ id, className }: { id: ProgressionStage['id']; className?: string }) {
  switch (id) {
    case 'current':
      return <CheckCircle2 className={className} strokeWidth={1.7} />;
    case 'developing':
      return <Clock className={className} strokeWidth={1.7} />;
    case 'ambitions':
      return <Compass className={className} strokeWidth={1.7} />;
  }
}

export function CompanyApproachTabs() {
  const [viewMode, setViewMode] = useState<ViewMode>('all');

  const visibleStages =
    viewMode === 'all'
      ? PROGRESSION_STAGES
      : PROGRESSION_STAGES.filter((stage) => stage.id === viewMode);

  return (
    <div>
      <div
        className="inline-flex flex-wrap items-center gap-1.5 rounded-full border border-[#E7DEC8] bg-white p-1"
        role="tablist"
        aria-label="Filter Noventra progression stages"
      >
        <button
          type="button"
          role="tab"
          aria-selected={viewMode === 'all'}
          onClick={() => setViewMode('all')}
          className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
            viewMode === 'all'
              ? 'bg-[#084145] text-white'
              : 'text-[#4B4437] hover:text-[#0B2326]'
          }`}
        >
          Compare All Stages
        </button>
        {PROGRESSION_STAGES.map((stage) => {
          const selected = viewMode === stage.id;
          return (
            <button
              key={stage.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setViewMode(stage.id)}
              className={`rounded-full px-4 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors ${
                selected ? 'bg-[#084145] text-white' : 'text-[#4B4437] hover:text-[#0B2326]'
              }`}
            >
              {stage.title}
            </button>
          );
        })}
      </div>

      <div
        className={`mt-8 grid gap-6 ${
          viewMode === 'all' ? 'grid-cols-1 lg:grid-cols-3' : 'grid-cols-1 max-w-3xl'
        }`}
      >
        {visibleStages.map((stage) => {
          const isPlanned = stage.id === 'ambitions';
          const isDeveloping = stage.id === 'developing';
          return (
            <article
              key={stage.id}
              className={`flex flex-col rounded-3xl border p-6 sm:p-8 ${
                isPlanned
                  ? 'border-dashed border-[#CBBFA3] bg-[#FAF5EB]/80'
                  : 'border-[#E7DEC8] bg-white'
              }`}
            >
              <div className="flex items-center justify-between gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FDF6ED]">
                  <StageIcon
                    id={stage.id}
                    className={`h-5 w-5 ${
                      isPlanned
                        ? 'text-[#625949]'
                        : isDeveloping
                          ? 'text-[#BD7D22]'
                          : 'text-[#084145]'
                    }`}
                  />
                </span>
                <span className="font-mono-tech text-[11px] uppercase tracking-[0.08em] text-[#625949]">
                  {stage.phaseLabel}
                </span>
              </div>

              <h3 className="mt-5 font-editorial font-normal text-[26px] leading-snug text-[#0B2326]">
                {stage.title}
              </h3>

              <p className="mt-1.5 text-[12px] font-medium uppercase tracking-[0.08em] text-[#8F5C14]">
                {stage.honestyBanner}
              </p>

              <p className="mt-3 text-[14.5px] leading-[1.62] text-[#313E3E]">{stage.summary}</p>

              <ul className="mt-5 pt-5 border-t border-[#E7DEC8] space-y-2.5 text-[13.5px] leading-[1.55] text-[#4B4437]">
                {stage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span
                      className={`mt-2 h-1.5 w-1.5 rounded-full shrink-0 ${
                        isPlanned ? 'bg-[#7A7160]' : isDeveloping ? 'bg-[#BD7D22]' : 'bg-[#084145]'
                      }`}
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </div>
  );
}
