import {
  ArrowRight,
  Compass,
  Globe2,
  Info,
  Mail,
  MessageSquare,
  Share2,
} from 'lucide-react';
import { ENQUIRY_CHANNELS } from '../../data/contactData';
import { NoventraLogo } from '../NoventraLogo';
import { ContactFAQ } from './ContactFAQ';
import { ProjectEnquiryForm } from './ProjectEnquiryForm';

interface ContactPageProps {
  subpath: string | null;
  onGoContact: () => void;
  onGoHome: (sectionHash?: string) => void;
  onGoCapabilities: () => void;
  onGoEcosystem: () => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
  onGoCompany: () => void;
  onGoCareers: () => void;
  onGoInsights: () => void;
  onGoNiop: () => void;
}

function ChannelIcon({ id, className }: { id: string; className?: string }) {
  switch (id) {
    case 'business-email':
      return <Mail className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'whatsapp':
      return <MessageSquare className={className} strokeWidth={1.7} aria-hidden="true" />;
    case 'linkedin':
      return <Share2 className={className} strokeWidth={1.7} aria-hidden="true" />;
    default:
      return <Globe2 className={className} strokeWidth={1.7} aria-hidden="true" />;
  }
}

export function ContactPage({
  subpath,
  onGoContact,
  onGoHome,
  onGoCapabilities,
  onGoEcosystem,
  onGoSolutions,
  onGoHowWeWork,
  onGoCompany,
  onGoCareers,
  onGoInsights,
  onGoNiop,
}: ContactPageProps) {
  const footerProps = {
    onGoHome,
    onGoEcosystem,
    onGoCapabilities,
    onGoSolutions,
    onGoHowWeWork,
    onGoNiop,
    onGoInsights,
    onGoCompany,
    onGoCareers,
  };

  if (subpath) {
    return (
      <div className="bg-[#FDF6ED] min-h-[70vh] flex flex-col justify-between">
        <section className="mx-auto max-w-[760px] px-6 py-24 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-white border border-[#E7DEC8]">
            <Compass className="h-5.5 w-5.5 text-[#084145]" strokeWidth={1.7} />
          </div>
          <h1 className="mt-5 font-editorial font-normal text-[34px] text-[#0B2326]">
            Contact page not found
          </h1>
          <p className="mt-3 text-[15px] text-[#313E3E] leading-relaxed">
            The requested path (<span className="font-mono-tech">{subpath}</span>) does not match a
            section in Contact / Project Enquiry.
          </p>
          <button
            type="button"
            onClick={() => {
              onGoContact();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white transition-colors"
          >
            <span>Return to Contact / Project Enquiry</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </section>
        <ContactFooter {...footerProps} />
      </div>
    );
  }

  return (
    <div className="bg-[#FDF6ED] text-[#0B2326]">
      {/* A. Contact Introduction */}
      <section className="border-b border-[#E7DEC8] bg-[#FDF6ED] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                CONTACT · PROJECT ENQUIRY
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,4vw,3.65rem)] text-[#0B2326]">
              Start a Conversation About Your{' '}
              <span className="text-[#BD7D22]">AI Data Needs</span>.
            </h1>

            <p className="mt-5 text-[16px] sm:text-[17px] leading-[1.64] text-[#313E3E] max-w-[60ch]">
              Organisations can reach out to Noventra Technologies—an AI-native Data &amp;
              Intelligence Operations company—to discuss requirements across our five business
              pillars: data sourcing and licensing, human intelligence and expert networks, data
              annotation and engineering, AI evaluation, and managed AI data operations, as well as
              potential partnerships.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  document
                    .getElementById('project-enquiry-form')
                    ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }}
                className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-colors"
              >
                <span>Open Project Enquiry Form</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => {
                  onGoCapabilities();
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-colors"
              >
                <span>Explore AI Capabilities</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          <div className="mt-10 rounded-2xl border border-[#BD7D22]/40 bg-white px-5 py-4 flex items-start gap-3 text-[13.5px] leading-[1.58] text-[#4B4437] max-w-4xl">
            <Info className="h-4.5 w-4.5 text-[#BD7D22] shrink-0 mt-0.5" aria-hidden="true" />
            <p>
              <strong className="text-[#0B2326]">Honest integration note:</strong> No live email
              server, backend endpoint, verified phone number, or official office address is
              connected yet. Form validation and draft preparation work locally, and placeholder
              enquiry channels are labelled openly.
            </p>
          </div>
        </div>
      </section>

      {/* B, C, D & E. Enquiry Form + Other Enquiry Channels */}
      <section
        id="project-enquiry-form"
        className="scroll-mt-[84px] bg-[#FAF5EB] py-16 sm:py-20 lg:py-24 border-b border-[#E7DEC8]"
      >
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-8">
              <div className="mb-6">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                  Project Enquiry Form
                </p>
                <h2 className="mt-2 font-editorial font-normal leading-[1.14] text-[clamp(1.85rem,3vw,2.6rem)] text-[#0B2326]">
                  Share Your Project <span className="text-[#BD7D22]">Requirements</span>.
                </h2>
              </div>

              <ProjectEnquiryForm />
            </div>

            {/* E. Other Enquiry Channels */}
            <aside className="lg:col-span-4 space-y-5">
              <div>
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.14em] text-[#BD7D22]">
                  Other Enquiry Channels
                </p>
                <h2 className="mt-2 font-editorial font-normal text-[28px] leading-snug text-[#0B2326]">
                  Official Channels (Placeholders)
                </h2>
                <p className="mt-2 text-[14px] leading-[1.6] text-[#4B4437]">
                  Only verified company contact details will be published here. No telephone
                  numbers, WhatsApp links, or addresses have been invented.
                </p>
              </div>

              <div className="space-y-4">
                {ENQUIRY_CHANNELS.map((channel) => (
                  <div
                    key={channel.id}
                    className={`rounded-2xl border p-5 ${
                      channel.isConfigured
                        ? 'border-[#E7DEC8] bg-white'
                        : 'border-dashed border-[#CBBFA3] bg-white/80'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#E7DEC8] bg-[#FDF6ED] shrink-0">
                        <ChannelIcon id={channel.id} className="h-4 w-4 text-[#084145]" />
                      </span>
                      <div className="min-w-0">
                        <h3 className="text-[14.5px] font-semibold text-[#0B2326]">
                          {channel.label}
                        </h3>
                        <p className="mt-0.5 font-mono-tech text-[10.5px] uppercase tracking-[0.06em] text-[#8F5C14]">
                          {channel.statusLabel}
                        </p>
                        <p className="mt-2 text-[13.5px] font-medium text-[#313E3E] break-words">
                          {channel.isConfigured && channel.href ? (
                            <a
                              href={channel.href}
                              className="text-[#084145] underline underline-offset-4 hover:text-[#BD7D22]"
                            >
                              {channel.valueDisplay}
                            </a>
                          ) : (
                            channel.valueDisplay
                          )}
                        </p>
                        <p className="mt-1.5 text-[12.5px] leading-[1.55] text-[#625949]">
                          {channel.description}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* F. Frequently Asked Questions */}
      <ContactFAQ />

      {/* G. Closing Section */}
      <section className="bg-[#FDF6ED] py-16 sm:py-20">
        <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
          <div className="rounded-3xl border border-[#E7DEC8] bg-white p-8 sm:p-12 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
            <div className="max-w-3xl">
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Explore Noventra
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.9rem,3.1vw,2.75rem)] leading-[1.14] text-[#0B2326]">
                Review Our Capabilities &amp; <span className="text-[#BD7D22]">Approach</span>.
              </h2>
              <p className="mt-3 text-[15px] leading-[1.64] text-[#313E3E]">
                Before scoping a project, explore how Noventra&apos;s capabilities, workflow, and
                company principles fit together.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {[
                {
                  label: 'AI Capabilities',
                  action: () => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Global AI Ecosystem',
                  action: () => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Solutions & Use Cases',
                  action: () => {
                    onGoSolutions();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'How We Work',
                  action: onGoHowWeWork,
                },
                {
                  label: 'Company / About',
                  action: () => {
                    onGoCompany();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
                {
                  label: 'Careers',
                  action: () => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  },
                },
              ].map((link) => (
                <button
                  key={link.label}
                  type="button"
                  onClick={link.action}
                  className="inline-flex items-center justify-between gap-2 rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] hover:bg-[#084145] hover:border-[#084145] hover:text-white px-5 py-3.5 text-[14px] font-medium text-[#0B2326] transition-colors"
                >
                  <span>{link.label}</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <ContactFooter {...footerProps} />
    </div>
  );
}

function ContactFooter({
  onGoHome,
  onGoEcosystem,
  onGoCapabilities,
  onGoSolutions,
  onGoHowWeWork,
  onGoNiop,
  onGoInsights,
  onGoCompany,
  onGoCareers,
}: {
  onGoHome: (sectionHash?: string) => void;
  onGoEcosystem: () => void;
  onGoCapabilities: () => void;
  onGoSolutions: () => void;
  onGoHowWeWork: () => void;
  onGoNiop: () => void;
  onGoInsights: () => void;
  onGoCompany: () => void;
  onGoCareers: () => void;
}) {
  return (
    <footer className="bg-[#FAF5EB] text-[#313E3E] border-t border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-5">
            <NoventraLogo variant="dark" />
            <p className="mt-4 text-[14.5px] font-medium text-[#0B2326]">
              Human intelligence powering better AI.
            </p>
            <p className="mt-1 text-[14px] text-[#4B4437]">
              Building the intelligence behind tomorrow.
            </p>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Applications
            </p>
            <ul className="mt-3.5 space-y-2.5 text-[14px]">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoEcosystem();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Global AI Ecosystem
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCapabilities();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  AI Capabilities
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoSolutions();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Solutions &amp; Use Cases
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onGoHowWeWork}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  How We Work
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoNiop();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  NIOP Platform
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#0B2326]">
              Company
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
                  onClick={() => {
                    onGoCompany();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Company / About
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoInsights();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Insights &amp; Media
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onGoCareers();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="hover:text-[#BD7D22] transition-colors"
                >
                  Careers
                </button>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#E7DEC8] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#625949]">
          <p>© {new Date().getFullYear()} Noventra Technologies. All rights reserved.</p>
          <p>Form submission is transparently in demo mode until a backend service is connected.</p>
        </div>
      </div>
    </footer>
  );
}
