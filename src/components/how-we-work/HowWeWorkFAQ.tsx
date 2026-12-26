import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { HOW_WE_WORK_FAQS } from '../../data/howWeWorkData';

export function HowWeWorkFAQ() {
  const [openIds, setOpenIds] = useState<string[]>([HOW_WE_WORK_FAQS[0].id]);

  const toggleFaq = (id: string) => {
    setOpenIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const allOpen = openIds.length === HOW_WE_WORK_FAQS.length;

  return (
    <section
      id="how-we-work-faq"
      className="bg-[#FAF5EB] py-16 sm:py-20 border-b border-[#E7DEC8]"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Common Questions
              </p>
            </div>
            <h2 className="font-editorial font-normal leading-[1.12] tracking-[-0.015em] text-[clamp(2rem,3.4vw,3rem)] text-[#0B2326]">
              Frequently Asked <span className="text-[#BD7D22]">Questions</span>.
            </h2>
          </div>

          <button
            type="button"
            onClick={() =>
              setOpenIds(allOpen ? [] : HOW_WE_WORK_FAQS.map((item) => item.id))
            }
            className="inline-flex items-center gap-2 rounded-full border border-[#084145]/40 bg-white hover:bg-[#084145] hover:text-white px-5 py-2.5 text-[13px] font-medium text-[#084145] transition-colors w-fit shrink-0"
          >
            {allOpen ? 'Collapse all' : 'Expand all'}
          </button>
        </div>

        <div className="mt-10 divide-y divide-[#E7DEC8] rounded-3xl border border-[#E7DEC8] bg-white overflow-hidden">
          {HOW_WE_WORK_FAQS.map((faq) => {
            const isOpen = openIds.includes(faq.id);
            const panelId = `hww-faq-${faq.id}`;
            return (
              <div key={faq.id}>
                <button
                  type="button"
                  onClick={() => toggleFaq(faq.id)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className="w-full px-6 sm:px-8 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FDF6ED]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084145]"
                >
                  <span className="text-[16px] sm:text-[17px] font-semibold text-[#0B2326] leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`flex h-8 w-8 items-center justify-center rounded-full border shrink-0 transition-transform duration-200 ${
                      isOpen
                        ? 'rotate-180 border-[#084145] bg-[#084145] text-white'
                        : 'border-[#DDD3BD] bg-[#FAF5EB] text-[#084145]'
                    }`}
                    aria-hidden="true"
                  >
                    <ChevronDown className="h-4 w-4" />
                  </span>
                </button>
                {isOpen && (
                  <div id={panelId} className="px-6 sm:px-8 pb-6 pt-1">
                    <p className="text-[15px] leading-[1.68] text-[#313E3E] max-w-3xl">
                      {faq.answer}
                    </p>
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
