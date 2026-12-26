import { useMemo, useState } from 'react';
import { ArrowRight, Compass } from 'lucide-react';
import {
  OPEN_POSITIONS,
  type CareerDepartment,
  type JobPosition,
} from '../../data/careersData';
import { NoventraLogo } from '../NoventraLogo';
import { ApplicationForm } from './ApplicationForm';
import { CandidateSafety } from './CandidateSafety';
import { CareerAreas } from './CareerAreas';
import { CareersFAQ } from './CareersFAQ';
import { CareersHero } from './CareersHero';
import { HiringProcess } from './HiringProcess';
import { JobCard } from './JobCard';
import { JobDetails } from './JobDetails';
import { JobFilters, type JobFilterState } from './JobFilters';
import { JobSearch } from './JobSearch';
import { LifeAtNoventra } from './LifeAtNoventra';
import { TalentCommunity } from './TalentCommunity';
import { Values } from './Values';
import { WhyNoventra } from './WhyNoventra';

interface CareersPageProps {
  selectedJobId: string | null;
  onSelectJobId: (jobId: string | null) => void;
  onGoHome: (sectionHash?: string) => void;
}

const DEFAULT_FILTERS: JobFilterState = {
  department: 'all',
  location: 'all',
  workArrangement: 'all',
  employmentType: 'all',
  experienceLevel: 'all',
};

export function CareersPage({ selectedJobId, onSelectJobId, onGoHome }: CareersPageProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [filters, setFilters] = useState<JobFilterState>(DEFAULT_FILTERS);
  const [applicationJob, setApplicationJob] = useState<JobPosition | null>(null);

  const selectedJob = useMemo(
    () => (selectedJobId ? OPEN_POSITIONS.find((job) => job.id === selectedJobId) ?? null : null),
    [selectedJobId]
  );

  // Location dropdown strictly populated from verified active positions only
  const availableLocations = useMemo(
    () => Array.from(new Set(OPEN_POSITIONS.map((job) => job.location))).sort(),
    []
  );

  const filteredJobs = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return OPEN_POSITIONS.filter((job) => {
      if (filters.department !== 'all' && job.department !== filters.department) return false;
      if (filters.location !== 'all' && job.location !== filters.location) return false;
      if (filters.workArrangement !== 'all' && job.workArrangement !== filters.workArrangement) {
        return false;
      }
      if (filters.employmentType !== 'all' && job.employmentType !== filters.employmentType) {
        return false;
      }
      if (filters.experienceLevel !== 'all' && job.experienceLevel !== filters.experienceLevel) {
        return false;
      }
      if (q) {
        const haystack = [
          job.title,
          job.department,
          job.shortDescription,
          job.location,
          ...job.requiredSkills,
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });
  }, [filters, searchQuery]);

  const hasActiveFilters =
    Boolean(searchQuery.trim()) ||
    Object.values(filters).some((value) => value !== 'all');

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectDepartment = (department: CareerDepartment) => {
    setFilters((prev) => ({ ...prev, department }));
    onSelectJobId(null);
    window.setTimeout(() => scrollToSection('open-positions'), 40);
  };

  const handleApplyForJob = (job: JobPosition) => {
    setApplicationJob(job);
    onSelectJobId(null);
    window.setTimeout(() => scrollToSection('application-form'), 60);
  };

  // Dedicated Job Detail View when a verified vacancy route is active
  if (selectedJob) {
    return (
      <>
        <JobDetails
          job={selectedJob}
          onBack={() => {
            onSelectJobId(null);
            window.setTimeout(() => scrollToSection('open-positions'), 40);
          }}
          onApply={handleApplyForJob}
        />
        <CareersFooter onGoHome={onGoHome} onScroll={scrollToSection} />
      </>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      <CareersHero
        onExplorePositions={() => scrollToSection('open-positions')}
        onDiscoverLife={() => scrollToSection('life-at-noventra')}
      />

      <WhyNoventra />

      <CareerAreas onSelectDepartment={handleSelectDepartment} />

      {/* Open Positions — Main Recruitment Directory */}
      <section
        id="open-positions"
        className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Open Positions
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              Explore Open <span className="text-[#BD7D22]">Opportunities</span>.
            </h2>
            <p className="mt-3 text-[15.5px] leading-[1.6] text-[#313E3E]">
              Find a role that matches your skills, experience and interests.
            </p>
          </div>

          <div className="mt-10">
            <JobSearch
              query={searchQuery}
              onQueryChange={setSearchQuery}
              resultCount={filteredJobs.length}
            />

            <JobFilters
              filters={filters}
              availableLocations={availableLocations}
              onChange={(key, value) => setFilters((prev) => ({ ...prev, [key]: value }))}
              onReset={() => {
                setSearchQuery('');
                setFilters(DEFAULT_FILTERS);
              }}
              hasActiveFilters={hasActiveFilters}
            />
          </div>

          {/* Honest Empty State OR Live Published Role Cards */}
          <div className="mt-8">
            {filteredJobs.length === 0 ? (
              <div className="rounded-3xl border border-[#E7DEC8] bg-[#FDF6ED] px-6 py-14 sm:px-10 sm:py-16 text-center">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
                  <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
                </div>
                <h3 className="mt-5 font-editorial font-normal text-[26px] sm:text-[28px] text-[#0B2326]">
                  No current openings in this category.
                </h3>
                <p className="mt-2.5 text-[15px] text-[#313E3E] max-w-md mx-auto leading-relaxed">
                  You can still introduce yourself through our talent community.
                </p>
                {filters.department !== 'all' && (
                  <p className="mt-2 text-[12.5px] font-mono-tech text-[#BD7D22]">
                    Filtered department: {filters.department}
                  </p>
                )}
                <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => scrollToSection('talent-community')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[14px] font-medium text-white transition-colors"
                  >
                    <span>Join Our Talent Community</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  {hasActiveFilters && (
                    <button
                      type="button"
                      onClick={() => {
                        setSearchQuery('');
                        setFilters(DEFAULT_FILTERS);
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145]/5 px-5 py-2.5 text-[13.5px] font-medium text-[#084145] transition-colors"
                    >
                      View all departments
                    </button>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {filteredJobs.map((job) => (
                  <JobCard
                    key={job.id}
                    job={job}
                    onViewPosition={(chosen) => {
                      onSelectJobId(chosen.id);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      <TalentCommunity />

      <HiringProcess />

      <Values />

      <LifeAtNoventra />

      <ApplicationForm
        key={applicationJob?.id ?? 'general-preview'}
        selectedJob={applicationJob}
      />

      <CandidateSafety />

      <CareersFAQ />

      <CareersFooter onGoHome={onGoHome} onScroll={scrollToSection} />
    </div>
  );
}

function CareersFooter({
  onGoHome,
  onScroll,
}: {
  onGoHome: (sectionHash?: string) => void;
  onScroll: (id: string) => void;
}) {
  return (
    <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <NoventraLogo variant="dark" />
            <p className="mt-4 text-[14.5px] font-medium text-[#0B2326] max-w-sm">
              Human intelligence powering better AI.
            </p>
            <p className="mt-1 text-[14px] text-[#4B4437] max-w-sm">
              Building the intelligence behind tomorrow.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Careers
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => onScroll('career-areas')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Career Areas
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScroll('open-positions')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Open Positions
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScroll('talent-community')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Talent Community
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScroll('careers-faq')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Careers FAQ
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Noventra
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
                  onClick={() => onGoHome('#ecosystem')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onGoHome('#capabilities')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScroll('candidate-safety')}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Candidate Safety
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E7DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#625949]">
          <p>© {new Date().getFullYear()} Noventra Technologies. All rights reserved.</p>
          <p>Official recruitment channels will be published once verified.</p>
        </div>
      </div>
    </footer>
  );
}
