import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CONTACT_FAQS } from '../../data/contactData';

export function ContactFAQ() {
  const [openIndices, setOpenIndices] = useState<number[]>([0]);

  const toggleIndex = (idx: number) => {
    setOpenIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const allExpanded = openIndices.length === CONTACT_FAQS.length;

  return (
    <section className="bg-white py-16 sm:py-20 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="max-w-3xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Frequently Asked Questions
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Common Questions Before <span className="text-[#BD7D22]">Reaching Out</span>.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenIndices(allExpanded ? [] : CONTACT_FAQS.map((_, i) => i))
            }
            className="rounded-full border border-[#DDD3BD] bg-[#FDF6ED] hover:border-[#084145] px-4 py-2 text-[12.5px] font-medium text-[#084145] transition-colors w-fit shrink-0"
          >
            {allExpanded ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-10 divide-y divide-[#E7DEC8] border-y border-[#E7DEC8]">
          {CONTACT_FAQS.map((item, idx) => {
            const isOpen = openIndices.includes(idx);
            const panelId = `contact-faq-panel-${idx}`;
            const buttonId = `contact-faq-button-${idx}`;
            return (
              <div key={item.question}>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => toggleIndex(idx)}
                  className="flex w-full items-center justify-between gap-4 py-5 text-left"
                >
                  <span className="font-editorial font-normal text-[21px] sm:text-[23px] leading-snug text-[#0B2326]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-[#084145] transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={buttonId}
                    className="pb-6 pr-8 text-[15px] leading-[1.66] text-[#313E3E] max-w-4xl"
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
