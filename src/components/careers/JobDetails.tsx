import { ArrowLeft, ArrowRight, Briefcase, CheckCircle2, Clock, MapPin } from 'lucide-react';
import type { JobPosition } from '../../data/careersData';

interface JobDetailsProps {
  job: JobPosition;
  onBack: () => void;
  onApply: (job: JobPosition) => void;
}

export function JobDetails({ job, onBack, onApply }: JobDetailsProps) {
  return (
    <section className="bg-[#FDF6ED] py-12 sm:py-16 min-h-[70vh]">
      <div className="mx-auto max-w-[1040px] px-6 sm:px-10">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-[13.5px] font-semibold text-[#084145] hover:text-[#BD7D22] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Open Opportunities</span>
        </button>

        <article className="mt-6 rounded-2xl border border-[#E7DEC8] bg-white p-7 sm:p-10 shadow-[0_14px_34px_-22px_rgba(8,65,69,0.22)]">
          <div className="pb-7 border-b border-[#E7DEC8]">
            <div className="flex flex-wrap items-center gap-3 text-[12px]">
              <span className="uppercase tracking-[0.12em] font-semibold text-[#BD7D22]">
                {job.department}
              </span>
              <span className="text-[#DDD3BD]" aria-hidden="true">
                ·
              </span>
              <span className="font-mono-tech text-[#4B4437]">Ref: {job.referenceId}</span>
            </div>

            <h1 className="mt-3 font-editorial font-normal text-[clamp(2rem,3.4vw,3rem)] leading-[1.12] text-[#0B2326]">
              {job.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[14px] text-[#313E3E]">
              <span className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-[#084145]" aria-hidden="true" />
                <span>{job.location}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Briefcase className="h-4 w-4 text-[#084145]" aria-hidden="true" />
                <span>{job.workArrangement}</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Clock className="h-4 w-4 text-[#084145]" aria-hidden="true" />
                <span>
                  {job.employmentType} · {job.experienceLevel}
                </span>
              </span>
            </div>

            <div className="mt-7">
              <button
                type="button"
                onClick={() => onApply(job)}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/18 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
              >
                <span>Apply for this position</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="mt-8 space-y-8 text-[15px] leading-[1.68] text-[#313E3E]">
            <div>
              <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">Role Overview</h2>
              <p className="mt-2.5">{job.overview}</p>
            </div>

            <div>
              <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                Responsibilities
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.responsibilities.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4.5 w-4.5 text-[#084145] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                Required Skills
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.requiredSkills.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                Preferred Qualifications
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.preferredQualifications.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#084145] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="font-editorial font-normal text-[23px] text-[#0B2326]">
                Experience Requirements
              </h2>
              <ul className="mt-3 space-y-2.5">
                {job.experienceRequirements.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#BD7D22] shrink-0 mt-2.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-10 pt-7 border-t border-[#E7DEC8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <p className="text-[13.5px] text-[#4B4437]">
              Ready to share your background? Continue to the multi-step application preview.
            </p>
            <button
              type="button"
              onClick={() => onApply(job)}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors shrink-0"
            >
              <span>Apply for this position</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </article>
      </div>
    </section>
  );
}
