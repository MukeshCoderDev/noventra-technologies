import { ShieldAlert, ShieldCheck } from 'lucide-react';

export function CandidateSafety() {
  return (
    <section
      id="candidate-safety"
      className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="rounded-2xl border border-[#E7DEC8] bg-white p-7 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#FDF6ED] border border-[#E7DEC8]">
                <ShieldCheck className="h-5 w-5 text-[#084145]" strokeWidth={1.75} />
              </div>
              <p className="mt-4 text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#BD7D22]">
                Candidate Trust &amp; Safety
              </p>
              <h2 className="mt-2 font-editorial font-normal text-[clamp(1.75rem,2.6vw,2.3rem)] leading-[1.15] text-[#0B2326]">
                Your Career Journey Should Be <span className="text-[#BD7D22]">Safe</span>.
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-4 text-[14.5px] leading-[1.65] text-[#313E3E]">
              <p>
                Noventra will never ask candidates to pay a fee to apply for a job, take an
                assessment, or secure an interview. Never share banking passwords or financial
                credentials during recruitment.
              </p>
              <p>
                Applications should only be submitted through official Noventra recruitment
                channels. Verified recruitment email addresses and official contact details will be
                published here once formally confirmed.
              </p>
              <div className="flex items-start gap-2.5 rounded-xl border border-[#E7DEC8] bg-[#FDF6ED] px-4 py-3 text-[13px] text-[#4B4437]">
                <ShieldAlert className="h-4 w-4 text-[#BD7D22] shrink-0 mt-0.5" />
                <span>
                  If someone contacts you asking for payment, gift cards, or account passwords to
                  apply for a Noventra role, do not respond or send funds.
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
