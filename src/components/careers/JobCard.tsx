import { ArrowRight, Briefcase, Clock, MapPin } from 'lucide-react';
import type { JobPosition } from '../../data/careersData';

interface JobCardProps {
  job: JobPosition;
  onViewPosition: (job: JobPosition) => void;
}

export function JobCard({ job, onViewPosition }: JobCardProps) {
  return (
    <article className="group rounded-2xl border border-[#E7DEC8] bg-white p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#084145]/40 hover:shadow-[0_12px_28px_-16px_rgba(8,65,69,0.2)]">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px] font-medium text-[#BD7D22]">
            <span className="uppercase tracking-[0.1em]">{job.department}</span>
            <span className="text-[#DDD3BD]" aria-hidden="true">
              ·
            </span>
            <span className="font-mono-tech text-[#625949]">{job.referenceId}</span>
          </div>

          <h3 className="mt-2 font-editorial font-normal text-[24px] sm:text-[26px] text-[#0B2326] leading-snug">
            {job.title}
          </h3>

          <p className="mt-2 text-[14.5px] leading-[1.6] text-[#313E3E]">{job.shortDescription}</p>

          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13px] text-[#4B4437]">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#084145]" aria-hidden="true" />
              <span>{job.location}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Briefcase className="h-3.5 w-3.5 text-[#084145]" aria-hidden="true" />
              <span>{job.workArrangement}</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#084145]" aria-hidden="true" />
              <span>
                {job.employmentType} · {job.experienceLevel}
              </span>
            </span>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onViewPosition(job)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/80 hover:bg-[#084145] hover:text-white px-5 py-2.5 text-[13.5px] font-medium text-[#084145] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
        >
          <span>View Position</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
    </article>
  );
}
