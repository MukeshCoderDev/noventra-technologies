import { Award, BookOpen, Compass, Globe } from 'lucide-react';
import { WHY_NOVENTRA_CARDS, type WhyNoventraCard } from '../../data/careersData';

function CardIcon({ name }: { name: WhyNoventraCard['icon'] }) {
  const cls = 'h-5 w-5 text-[#084145]';
  switch (name) {
    case 'compass':
      return <Compass className={cls} strokeWidth={1.7} />;
    case 'book':
      return <BookOpen className={cls} strokeWidth={1.7} />;
    case 'globe':
      return <Globe className={cls} strokeWidth={1.7} />;
    case 'award':
      return <Award className={cls} strokeWidth={1.7} />;
  }
}

export function WhyNoventra() {
  return (
    <section className="bg-white py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Why Work With Noventra
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              Great Technology Starts With Great <span className="text-[#BD7D22]">People</span>.
            </h2>
          </div>
          <div className="lg:col-span-5">
            <p className="text-[15.5px] leading-[1.6] text-[#313E3E]">
              We believe better AI needs more than powerful machines. It needs human knowledge,
              different perspectives, careful work and people who care about quality.
            </p>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {WHY_NOVENTRA_CARDS.map((card) => (
            <article
              key={card.number}
              className="group rounded-2xl border border-[#E7DEC8] bg-[#FDF6ED]/65 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FDF6ED] hover:border-[#BD7D22]/45"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white border border-[#E7DEC8] transition-colors group-hover:border-[#BD7D22]/40">
                  <CardIcon name={card.icon} />
                </span>
                <span className="font-mono-tech text-xs text-[#6B6151]">{card.number}</span>
              </div>
              <h3 className="mt-6 text-[16px] font-semibold uppercase tracking-[0.06em] text-[#0B2326] leading-snug">
                {card.title}
              </h3>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#313E3E]">
                {card.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
