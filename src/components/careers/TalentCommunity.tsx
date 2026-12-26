import { useState, type FormEvent } from 'react';
import { ArrowRight, CheckCircle2, Info, Users } from 'lucide-react';
import {
  CAREERS_DEPARTMENTS,
  submitTalentCommunityPreview,
  type SubmissionResult,
} from '../../data/careersData';

export function TalentCommunity() {
  const [formOpen, setFormOpen] = useState(false);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [country, setCountry] = useState('');
  const [areaOfInterest, setAreaOfInterest] = useState<string>(CAREERS_DEPARTMENTS[0]);
  const [skillsSummary, setSkillsSummary] = useState('');
  const [portfolioOrLinkedIn, setPortfolioOrLinkedIn] = useState('');
  const [privacyConsent, setPrivacyConsent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [previewResult, setPreviewResult] = useState<SubmissionResult | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!fullName.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please provide a valid email address.');
      return;
    }
    if (!country.trim()) {
      setError('Please enter your current country.');
      return;
    }
    if (!skillsSummary.trim()) {
      setError('Please share a brief note about your skills or the work you enjoy.');
      return;
    }
    if (!privacyConsent) {
      setError('Please confirm the privacy notice before continuing.');
      return;
    }

    setError(null);
    const result = await submitTalentCommunityPreview({
      fullName: fullName.trim(),
      email: email.trim(),
      country: country.trim(),
      areaOfInterest,
      skillsSummary: skillsSummary.trim(),
      portfolioOrLinkedIn: portfolioOrLinkedIn.trim(),
      privacyConsent,
    });
    setPreviewResult(result);
  };

  const resetForm = () => {
    setPreviewResult(null);
    setFullName('');
    setEmail('');
    setCountry('');
    setAreaOfInterest(CAREERS_DEPARTMENTS[0]);
    setSkillsSummary('');
    setPortfolioOrLinkedIn('');
    setPrivacyConsent(false);
    setError(null);
  };

  const inputClass =
    'w-full rounded-xl border border-[#DDD3BD] bg-white px-3.5 py-2.5 text-[14px] text-[#0B2326] placeholder:text-[#847A68] focus:border-[#084145] focus:outline-none focus:ring-2 focus:ring-[#084145]/15';

  return (
    <section
      id="talent-community"
      className="bg-[#FDF6ED] py-20 sm:py-24 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="rounded-3xl border border-[#E7DEC8] bg-white p-7 sm:p-10 lg:p-12 shadow-[0_14px_34px_-24px_rgba(8,65,69,0.2)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDF6ED] border border-[#E7DEC8]">
                <Users className="h-5 w-5 text-[#084145]" strokeWidth={1.7} />
              </div>
              <p className="mt-5 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Global Talent Community
              </p>
              <h2 className="mt-2.5 font-editorial font-normal text-[clamp(1.9rem,2.9vw,2.6rem)] leading-[1.14] text-[#0B2326]">
                Your Skills May Have a Place <span className="text-[#BD7D22]">Here</span>.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.62] text-[#313E3E]">
                Not every opportunity is listed today. Tell us about your experience and the work
                you would like to do. We may contact you when a suitable opportunity becomes
                available.
              </p>
              <p className="mt-3 text-[13px] leading-[1.55] text-[#625949]">
                Separate from applying for a specific open vacancy. Joining does not guarantee an
                interview or job offer.
              </p>

              {!formOpen && (
                <button
                  type="button"
                  onClick={() => setFormOpen(true)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/18 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
                >
                  <span>Join Our Talent Community</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>

            <div className="lg:col-span-7">
              {!formOpen ? (
                <div className="rounded-2xl border border-dashed border-[#DDD3BD] bg-[#FAF5EB] p-6 sm:p-8">
                  <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#084145]">
                    General Introduction
                  </p>
                  <h3 className="mt-2 font-editorial font-normal text-[22px] text-[#0B2326]">
                    Introduce yourself for future opportunities across borders.
                  </h3>
                  <ul className="mt-4 space-y-2.5 text-[14px] text-[#313E3E]">
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#084145] shrink-0 mt-1" />
                      <span>Open to specialists across data, evaluation, languages, engineering, research and operations.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#084145] shrink-0 mt-1" />
                      <span>No fee, no banking information, and no unnecessary sensitive personal data requested.</span>
                    </li>
                    <li className="flex items-start gap-2.5">
                      <CheckCircle2 className="h-4 w-4 text-[#084145] shrink-0 mt-1" />
                      <span>Currently runs in frontend preview mode until live recruitment channels are connected.</span>
                    </li>
                  </ul>
                </div>
              ) : previewResult ? (
                <div className="rounded-2xl border border-[#BD7D22]/45 bg-[#FDF6ED] p-7">
                  <div className="flex items-start gap-3">
                    <Info className="h-5 w-5 text-[#BD7D22] shrink-0 mt-0.5" />
                    <div>
                      <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                        Frontend Preview Mode — Not Transmitted
                      </p>
                      <h3 className="mt-2 font-editorial font-normal text-[23px] text-[#0B2326]">
                        Profile validated locally
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-[1.6] text-[#313E3E]">
                        {previewResult.message}
                      </p>
                      <p className="mt-3 text-[13px] text-[#625949]">
                        Entered locally for preview: <strong>{fullName.trim()}</strong> ({areaOfInterest},{' '}
                        {country.trim()}). Nothing was saved to browser storage.
                      </p>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-[#084145]/45 bg-white px-5 py-2 text-[13px] font-medium text-[#084145] hover:bg-[#084145]/5 transition-colors"
                      >
                        Start over
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="rounded-2xl border border-[#E7DEC8] bg-[#FAF5EB] p-6 sm:p-7 space-y-4"
                >
                  <div className="flex items-start gap-2.5 rounded-xl border border-[#BD7D22]/35 bg-[#FDF6ED] px-4 py-3 text-[12.5px] text-[#4B4437]">
                    <Info className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" />
                    <span>
                      <strong>Frontend preview mode:</strong> This form validates locally and does
                      not transmit or store your personal details on a server yet.
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="tc-name" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                        Full name *
                      </label>
                      <input
                        id="tc-name"
                        type="text"
                        required
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="Your full name"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="tc-email" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                        Email address *
                      </label>
                      <input
                        id="tc-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className={inputClass}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="tc-country" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                        Country *
                      </label>
                      <input
                        id="tc-country"
                        type="text"
                        required
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                        placeholder="e.g., India, Nepal, Germany"
                        className={inputClass}
                      />
                    </div>
                    <div>
                      <label htmlFor="tc-area" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                        Area of interest
                      </label>
                      <select
                        id="tc-area"
                        value={areaOfInterest}
                        onChange={(e) => setAreaOfInterest(e.target.value)}
                        className={inputClass}
                      >
                        {CAREERS_DEPARTMENTS.map((dept) => (
                          <option key={dept} value={dept}>
                            {dept}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="tc-portfolio" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                      LinkedIn or portfolio URL (optional)
                    </label>
                    <input
                      id="tc-portfolio"
                      type="url"
                      value={portfolioOrLinkedIn}
                      onChange={(e) => setPortfolioOrLinkedIn(e.target.value)}
                      placeholder="https://..."
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label htmlFor="tc-skills" className="block text-xs font-semibold text-[#0B2326] mb-1.5">
                      Skills &amp; work you would like to do *
                    </label>
                    <textarea
                      id="tc-skills"
                      rows={3}
                      required
                      value={skillsSummary}
                      onChange={(e) => setSkillsSummary(e.target.value)}
                      placeholder="Briefly describe your background, languages, tools, or areas of interest..."
                      className={inputClass}
                    />
                  </div>

                  <label className="flex items-start gap-2.5 text-[12.5px] leading-relaxed text-[#313E3E] cursor-pointer">
                    <input
                      type="checkbox"
                      checked={privacyConsent}
                      onChange={(e) => setPrivacyConsent(e.target.checked)}
                      className="mt-1 h-4 w-4 rounded border-[#DDD3BD] text-[#084145] focus:ring-[#084145]"
                    />
                    <span>
                      I acknowledge that this preview only validates my details locally and understand
                      that future talent community records will require explicit privacy consent and
                      support removal requests.
                    </span>
                  </label>

                  {error && (
                    <p role="alert" className="text-[13px] font-medium text-red-700">
                      {error}
                    </p>
                  )}

                  <div className="pt-1 flex flex-wrap items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setFormOpen(false)}
                      className="text-[13px] font-medium text-[#625949] hover:text-[#0B2326] transition-colors"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-2.5 text-[13.5px] font-medium text-white transition-colors"
                    >
                      <span>Validate Preview Profile</span>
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
  );
}
