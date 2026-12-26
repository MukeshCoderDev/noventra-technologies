import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CAREERS_FAQ } from '../../data/careersData';

export function CareersFAQ() {
  const [openId, setOpenId] = useState<string | null>(CAREERS_FAQ[0]?.id ?? null);

  return (
    <section id="careers-faq" className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[960px] px-6 sm:px-10">
        <div className="text-center max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-3 mb-3.5">
            <span className="h-[1.5px] w-7 bg-[#BD7D22]" aria-hidden="true" />
            <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
              Frequently Asked Questions
            </p>
            <span className="h-[1.5px] w-7 bg-[#BD7D22]" aria-hidden="true" />
          </div>
          <h2 className="font-editorial font-normal text-[clamp(2rem,3vw,2.7rem)] leading-[1.14] text-[#0B2326]">
            Clear Answers Before You <span className="text-[#BD7D22]">Apply</span>.
          </h2>
        </div>

        <div className="mt-12 divide-y divide-[#E7DEC8] rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/45 overflow-hidden">
          {CAREERS_FAQ.map((item) => {
            const isOpen = openId === item.id;
            const panelId = `faq-panel-${item.id}`;
            const buttonId = `faq-btn-${item.id}`;
            return (
              <div key={item.id} className={isOpen ? 'bg-white' : 'bg-transparent'}>
                <h3>
                  <button
                    id={buttonId}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-6 sm:px-7 py-5 text-left transition-colors hover:bg-white/70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084145]"
                  >
                    <span className="text-[15.5px] sm:text-[16px] font-semibold text-[#0B2326]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-4.5 w-4.5 shrink-0 text-[#084145] transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#BD7D22]' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="px-6 sm:px-7 pb-6 pt-0 text-[14.5px] leading-[1.65] text-[#313E3E] max-w-[68ch]"
                  >
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
