import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, ShieldCheck } from 'lucide-react';
import {
  AI_NATIVE_SUMMARY_POINTS,
  CAPABILITY_CARDS,
  CUSTOMER_LIFECYCLE_STEPS,
  ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE,
  PUBLIC_STRUCTURE_HIGHLIGHTS,
} from '../data/heroSlides';
import { NoventraLogo } from './NoventraLogo';

type FilterCategory = 'all' | 'data' | 'evaluation' | 'operations';

interface HomeSectionsProps {
  activeFilter: FilterCategory;
  onFilterChange: (category: FilterCategory) => void;
  onNavigate: (href: string) => void;
  onJumpToSlide: (index: number) => void;
}

const FILTER_TABS: { id: FilterCategory; label: string }[] = [
  { id: 'all', label: 'All Pillars' },
  { id: 'data', label: 'Sourcing & People' },
  { id: 'evaluation', label: 'Evaluation' },
  { id: 'operations', label: 'Annotation & Ops' },
];

export function HomeSections({
  activeFilter,
  onFilterChange,
  onNavigate,
  onJumpToSlide,
}: HomeSectionsProps) {
  const [activeStepIdx, setActiveStepIdx] = useState(0);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    focus: 'AI Data Sourcing & Licensing',
    message: '',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [formSubmitted, setFormSubmitted] = useState(false);

  const visibleCapabilities =
    activeFilter === 'all'
      ? CAPABILITY_CARDS
      : CAPABILITY_CARDS.filter((card) => card.category === activeFilter);

  const activeStep = CUSTOMER_LIFECYCLE_STEPS[activeStepIdx];

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formData.name.trim();
    const trimmedEmail = formData.email.trim();
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail);

    if (!trimmedName) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!emailValid) {
      setFormError('Please provide a valid work email address.');
      return;
    }

    setFormError(null);
    setFormSubmitted(true);
  };

  return (
    <>
      {/* Ecosystem Overview */}
      <section id="ecosystem" className="bg-[#FAF5EB] py-20 sm:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-7">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#4B4437]">
                  AI-Native Data &amp; Intelligence Operations
                </p>
              </div>
              <h2 className="mt-4 text-balance font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0B2326] leading-[1.15]">
                Managing the complete requirement—not merely one isolated task.
              </h2>
            </div>
            <div className="lg:col-span-5">
              <p className="text-[15.5px] sm:text-base text-[#313E3E] leading-relaxed">
                An AI company may have brilliant engineers, advanced models, and strong compute—yet
                still need lawful data, skilled human judgment, and dependable operations. Noventra
                is building one coordinated model to manage that full journey responsibly.
              </p>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-[#E7DEC8] pt-10">
            {[
              {
                index: '01',
                title: 'Company Identity',
                text: 'Human intelligence powering better AI across data, evaluation, and operations.',
                slideIndex: 0,
              },
              {
                index: '02',
                title: 'Data Sourcing & Rights',
                text: 'Authorised, provenance-tracked material with clear ownership and permissions.',
                slideIndex: 1,
              },
              {
                index: '03',
                title: 'Human Intelligence',
                text: 'Native language contributors, domain reviewers, and structured human feedback.',
                slideIndex: 2,
              },
              {
                index: '04',
                title: 'Evaluation & Quality',
                text: 'Rubric-based review and error analysis with transparent human oversight.',
                slideIndex: 3,
              },
            ].map((item) => (
              <div key={item.index} className="flex flex-col justify-between gap-4">
                <div>
                  <span className="font-mono-tech text-xs text-[#8F5C14]">{item.index}</span>
                  <h3 className="mt-2 text-lg font-semibold text-[#0B2326]">{item.title}</h3>
                  <p className="mt-2 text-sm text-[#313E3E] leading-relaxed">{item.text}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onJumpToSlide(item.slideIndex);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors w-fit rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                >
                  <span>View chapter</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities Bento Grid with Filter Tabs */}
      <section id="capabilities" className="bg-[#FDF6ED] py-20 sm:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="max-w-2xl">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5C14]">
                  Five Business Pillars
                </p>
              </div>
              <h2 className="mt-4 text-balance font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0B2326] leading-[1.15]">
                Five pillars connecting data, human expertise, evaluation, and operations.
              </h2>
            </div>

            <div
              className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] p-1 w-fit"
              role="tablist"
              aria-label="Filter capabilities"
            >
              {FILTER_TABS.map((tab) => {
                const selected = activeFilter === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => onFilterChange(tab.id)}
                    className={`rounded-lg px-3.5 py-2 text-xs sm:text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                      selected
                        ? 'bg-[#084145] text-white shadow-sm'
                        : 'text-[#4B4437] hover:text-[#0B2326] hover:bg-white/60'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {visibleCapabilities.map((card) => (
              <div
                key={card.id}
                className={`rounded-2xl border border-[#E7DEC8] bg-white p-6 sm:p-7 transition-colors hover:border-[#CBBFA3] ${
                  activeFilter === 'all' && card.span === 'wide' ? 'lg:col-span-2' : ''
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono-tech text-xs font-medium text-[#8F5C14]">
                    {card.number}.
                  </span>
                  <span className="text-[11px] font-mono-tech uppercase tracking-[0.08em] text-[#625949]">
                    {card.category}
                  </span>
                </div>
                <h3 className="mt-4 text-xl font-semibold text-[#0B2326] tracking-[-0.01em]">
                  {card.title}
                </h3>
                <p className="mt-2.5 text-[15px] text-[#313E3E] leading-relaxed max-w-2xl">
                  {card.description}
                </p>
                <div className="mt-5 pt-4 border-t border-[#E7DEC8] flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-xs font-medium text-[#4B4437]">
                    {card.highlights.map((highlight, idx) => (
                      <span key={highlight} className="inline-flex items-center gap-3">
                        {idx > 0 && (
                          <span className="text-[#CBBFA3]" aria-hidden="true">
                            ·
                          </span>
                        )}
                        <span>{highlight}</span>
                      </span>
                    ))}
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(card.href)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors shrink-0 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Customer Project Lifecycle & NIOP Distinction */}
      <section id="niop-platform" className="bg-[#084145] py-20 sm:py-24 text-[#FDF6ED]">
        <div id="how-we-work" className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E6B055]">
                Customer Project Lifecycle
              </p>
            </div>
            <h2 className="mt-4 text-balance font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#FDF6ED] leading-[1.15]">
              How a customer requirement moves from brief to reviewed delivery.
            </h2>
            <p className="mt-4 text-[15px] sm:text-base text-[#E7DEC8] leading-relaxed">
              This six-step lifecycle outlines how Noventra approaches AI data, human intelligence,
              and evaluation work. Separately,{' '}
              <strong className="text-white font-semibold">NIOP</strong> (Noventra Internal
              Operating Platform) is planned as an internal software environment—not a
              customer-facing SaaS product.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 flex flex-col divide-y divide-[#FDF6ED]/15 border-y border-[#FDF6ED]/15">
              {CUSTOMER_LIFECYCLE_STEPS.map((step, index) => {
                const isSelected = index === activeStepIdx;
                return (
                  <button
                    key={step.id}
                    type="button"
                    onClick={() => setActiveStepIdx(index)}
                    className={`py-4 px-2 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#E6B055] ${
                      isSelected ? 'text-[#FDF6ED]' : 'text-[#E7DEC8]/75 hover:text-[#FDF6ED]'
                    }`}
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <span className="text-base sm:text-lg font-semibold">
                        <span
                          className={`font-mono-tech text-xs mr-3 ${
                            isSelected ? 'text-[#E6B055]' : 'text-[#E7DEC8]/60'
                          }`}
                        >
                          {step.number}.
                        </span>
                        {step.title}
                      </span>
                    </div>
                    <p className="mt-1.5 pl-8 text-sm leading-relaxed text-[#E7DEC8]/85">
                      {step.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#FDF6ED]/15 bg-[#063134] p-6 sm:p-10">
                <span className="font-mono-tech text-xs text-[#E6B055]">
                  Stage {activeStep.number} of 06
                </span>
                <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-normal text-[#FDF6ED] tracking-[-0.015em]">
                  {activeStep.title}
                </h3>
                <p className="mt-4 text-[15.5px] sm:text-base text-[#E7DEC8] leading-relaxed max-w-2xl">
                  {activeStep.detail}
                </p>

                <div className="mt-8 pt-6 border-t border-[#FDF6ED]/15">
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#E6B055]">
                    Intended Outputs
                  </p>
                  <ul className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {activeStep.deliverables.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm font-medium text-[#FDF6ED]"
                      >
                        <CheckCircle2 className="h-4.5 w-4.5 text-[#E6B055] shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <button
                    type="button"
                    onClick={() => onNavigate('#/how-we-work')}
                    className="inline-flex items-center gap-2 rounded-full bg-[#BD7D22] px-6 py-3 text-sm font-semibold text-white hover:bg-[#A66B18] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#063134] focus-visible:ring-[#E6B055]"
                  >
                    <span>Explore How We Work</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/niop')}
                    className="inline-flex items-center gap-2 rounded-full border border-[#FDF6ED]/35 px-5 py-3 text-sm font-semibold text-[#FDF6ED] hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-[#063134] focus-visible:ring-[#E6B055]"
                  >
                    <span>About Planned NIOP Platform</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* AI-Native Operating Model & Illustrative Example */}
      <section id="impact" className="bg-[#FDF6ED] py-20 sm:py-24 border-b border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 pb-14 border-b border-[#DDD3BD]">
            {PUBLIC_STRUCTURE_HIGHLIGHTS.map((item) => (
              <div key={item.label}>
                <p className="font-editorial text-4xl sm:text-5xl font-normal text-[#084145] tabular-nums">
                  {item.value}
                </p>
                <p className="mt-2.5 text-sm text-[#4B4437] leading-relaxed max-w-[26ch]">
                  {item.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-14 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-5">
              <div>
                <div className="flex items-center gap-3">
                  <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                  <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5C14]">
                    AI-Native Operating Approach
                  </p>
                </div>
                <h3 className="mt-3 font-editorial text-2xl sm:text-3xl font-normal text-[#0B2326] leading-snug">
                  Human intelligence paired with practical AI-assisted workflows.
                </h3>
              </div>
              {AI_NATIVE_SUMMARY_POINTS.map((point) => (
                <div
                  key={point.title}
                  className="rounded-2xl border border-[#E7DEC8] bg-white p-6"
                >
                  <h4 className="text-base font-semibold text-[#0B2326]">{point.title}</h4>
                  <p className="mt-2 text-sm text-[#313E3E] leading-relaxed">{point.description}</p>
                </div>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('#/company')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
              >
                <span>Read more about Noventra &amp; our approach</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-7 rounded-2xl border border-[#E7DEC8] bg-white p-7 sm:p-8">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5C14]">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.label}
              </p>
              <p className="mt-2 text-xs font-mono-tech text-[#084145]">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.domain}
              </p>
              <h3 className="mt-2 font-editorial text-xl sm:text-2xl font-normal text-[#0B2326] leading-snug">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.headline}
              </h3>
              <p className="mt-3 text-sm sm:text-[15px] text-[#313E3E] leading-relaxed">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.summary}
              </p>

              <ol className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.steps.map((stepText, idx) => (
                  <li
                    key={stepText}
                    className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC8] bg-[#FAF5EB] px-3.5 py-2.5 text-xs sm:text-[13px] text-[#0B2326]"
                  >
                    <span className="font-mono-tech text-[11px] text-[#8F5C14] shrink-0 mt-0.5">
                      0{idx + 1}
                    </span>
                    <span>{stepText}</span>
                  </li>
                ))}
              </ol>

              <p className="mt-5 pt-4 border-t border-[#E7DEC8] text-xs font-medium text-[#625949]">
                {ILLUSTRATIVE_GERMANY_NEPALI_EXAMPLE.note}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact / Lead Capture */}
      <section id="contact" className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="flex items-center gap-3">
                <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
                <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5C14]">
                  Start a Conversation
                </p>
              </div>
              <h2 className="mt-4 text-balance font-editorial text-3xl sm:text-4xl font-normal tracking-[-0.015em] text-[#0B2326] leading-[1.15]">
                Talk to our AI data and evaluation leads.
              </h2>
              <p className="mt-4 text-[15.5px] sm:text-base text-[#313E3E] leading-relaxed">
                Share your dataset, language, annotation, or AI evaluation requirements. This
                homepage preview validates your draft locally; open the full Contact page for
                detailed project scoping fields.
              </p>

              <div className="mt-8 space-y-4 text-sm text-[#313E3E]">
                <div className="flex items-center gap-3">
                  <Mail className="h-4.5 w-4.5 text-[#084145] shrink-0" />
                  <span>[Official business email to be confirmed]</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4.5 w-4.5 text-[#084145] shrink-0" />
                  <span>International collaboration focus — office details not yet published</span>
                </div>
                <div className="flex items-center gap-3">
                  <ShieldCheck className="h-4.5 w-4.5 text-[#084145] shrink-0" />
                  <span>Data rights, permissions &amp; confidentiality scoped per project</span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onNavigate('#/contact')}
                className="mt-7 inline-flex items-center gap-1.5 text-sm font-semibold text-[#084145] hover:text-[#8F5C14] transition-colors rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
              >
                <span>Open full Contact / Project Enquiry page</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-8">
                {formSubmitted ? (
                  <div className="py-10 text-center">
                    <CheckCircle2 className="h-11 w-11 text-[#084145] mx-auto" />
                    <h3 className="mt-4 font-editorial text-2xl font-normal text-[#0B2326]">
                      Draft validated, {formData.name.trim()}.
                    </h3>
                    <p className="mt-2 text-sm sm:text-base text-[#313E3E] max-w-md mx-auto">
                      Frontend preview mode: your enquiry regarding{' '}
                      <span className="font-semibold text-[#0B2326]">{formData.focus}</span> passed
                      local validation. No email server or backend database is connected yet, so no
                      data was transmitted or stored.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setFormSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          company: '',
                          focus: 'AI Data Sourcing & Licensing',
                          message: '',
                        });
                      }}
                      className="mt-6 inline-flex items-center gap-1.5 rounded-full border border-[#084145]/35 bg-white px-5 py-2.5 text-sm font-semibold text-[#084145] hover:bg-[#084145] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                    >
                      Clear preview draft
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-semibold text-[#0B2326] mb-1.5"
                        >
                          Full name *
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                          placeholder="Jordan Patel"
                          className="w-full rounded-lg border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-sm text-[#0B2326] placeholder:text-[#625949]/70 focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-semibold text-[#0B2326] mb-1.5"
                        >
                          Work email *
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, email: e.target.value }))
                          }
                          placeholder="jordan@company.com"
                          className="w-full rounded-lg border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-sm text-[#0B2326] placeholder:text-[#625949]/70 focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="contact-company"
                          className="block text-xs font-semibold text-[#0B2326] mb-1.5"
                        >
                          Company
                        </label>
                        <input
                          id="contact-company"
                          type="text"
                          value={formData.company}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, company: e.target.value }))
                          }
                          placeholder="Acme AI Labs"
                          className="w-full rounded-lg border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-sm text-[#0B2326] placeholder:text-[#625949]/70 focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-focus"
                          className="block text-xs font-semibold text-[#0B2326] mb-1.5"
                        >
                          Primary focus
                        </label>
                        <select
                          id="contact-focus"
                          value={formData.focus}
                          onChange={(e) =>
                            setFormData((prev) => ({ ...prev, focus: e.target.value }))
                          }
                          className="w-full rounded-lg border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-sm text-[#0B2326] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
                        >
                          <option>AI Data Sourcing &amp; Licensing</option>
                          <option>Human Intelligence &amp; Expert Networks</option>
                          <option>Data Annotation &amp; Engineering</option>
                          <option>AI Evaluation &amp; Model Intelligence</option>
                          <option>Managed AI Data Operations</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#0B2326] mb-1.5"
                      >
                        Project goals
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={formData.message}
                        onChange={(e) =>
                          setFormData((prev) => ({ ...prev, message: e.target.value }))
                        }
                        placeholder="Tell us about your model types, languages, timelines, or evaluation needs..."
                        className="w-full rounded-lg border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-sm text-[#0B2326] placeholder:text-[#625949]/70 focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15"
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-sm font-medium text-red-700">
                        {formError}
                      </p>
                    )}

                    <div className="pt-1 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-xs text-[#625949]">
                        Frontend preview mode — no data is sent or stored yet.
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 rounded-full bg-[#084145] px-6 py-3 text-sm font-semibold text-white hover:bg-[#063134] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
                      >
                        <span>Preview Enquiry Draft</span>
                        <ArrowRight className="h-4 w-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer — visually aligned with all inner application footers */}
      <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-5">
              <NoventraLogo variant="dark" />
              <p className="mt-4 text-[14.5px] font-medium text-[#0B2326] leading-relaxed max-w-sm">
                Human intelligence powering better AI.
              </p>
              <p className="mt-1 text-[14px] text-[#4B4437] leading-relaxed max-w-sm">
                Building the intelligence behind tomorrow.
              </p>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
                Ecosystem
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/ecosystem')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Overview
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/solutions')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Solutions &amp; Use Cases
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/niop')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    NIOP Platform
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/intelligence')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Noventra Intelligence
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#impact')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    AI-Native Model
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
                Capabilities
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/capabilities/ai-data-intelligence')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    AI Data Intelligence
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/capabilities/human-intelligence')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Human Intelligence
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/capabilities/ai-evaluation-quality')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    AI Evaluation &amp; Quality
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/capabilities')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    All Capabilities
                  </button>
                </li>
              </ul>
            </div>

            <div className="md:col-span-2">
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
                Company
              </p>
              <ul className="mt-3.5 space-y-2.5 text-[14px]">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/company')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    About Noventra
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/insights')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Insights &amp; Media
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/how-we-work')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    How We Work
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/careers')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Careers
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('#/contact')}
                    className="hover:text-[#8F5C14] transition-colors rounded-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                  >
                    Talk to Our Team
                  </button>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#E7DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#625949]">
            <p>© {new Date().getFullYear()} Noventra Technologies. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <span>Privacy Policy</span>
              <span aria-hidden="true">·</span>
              <span>Security</span>
              <span aria-hidden="true">·</span>
              <span>Terms of Service</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
