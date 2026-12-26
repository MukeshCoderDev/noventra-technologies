import { LIFE_STORIES } from '../../data/careersData';

export function LifeAtNoventra() {
  return (
    <section id="life-at-noventra" className="bg-[#FAF5EB] py-20 sm:py-24 border-b border-[#E7DEC8]">
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 mb-3.5">
              <span className="h-[1.5px] w-8 bg-[#BD7D22]" aria-hidden="true" />
              <p className="text-[11.5px] font-medium uppercase tracking-[0.14em] text-[#4B4437]">
                Life at Noventra
              </p>
            </div>
            <h2 className="font-editorial font-normal text-[clamp(2rem,3.1vw,2.75rem)] leading-[1.12] tracking-[-0.015em] text-[#0B2326]">
              Different People. Shared <span className="text-[#BD7D22]">Purpose</span>.
            </h2>
          </div>
          <p className="text-[13px] text-[#5C5343] max-w-sm lg:text-right leading-relaxed">
            Illustrative photography portraying themes of research, data, engineering, language, and
            teamwork. Not presented as verified employee portraits or company events.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {LIFE_STORIES.map((story) => (
            <article
              key={story.id}
              className="group overflow-hidden rounded-2xl border border-[#E7DEC8] bg-white flex flex-col"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#FDF6ED]">
                <img
                  src={story.imageSrc}
                  alt={story.imageAlt}
                  loading="lazy"
                  className={`h-full w-full object-cover ${
                    story.objectPosition ?? 'object-center'
                  } transition-transform duration-500 group-hover:scale-[1.03]`}
                />
              </div>
              <div className="p-5 sm:p-6 flex flex-col flex-1">
                <p className="font-mono-tech text-[11px] uppercase tracking-[0.12em] text-[#BD7D22]">
                  {story.category}
                </p>
                <h3 className="mt-2 font-editorial font-normal text-[21px] leading-snug text-[#0B2326]">
                  {story.title}
                </h3>
                <p className="mt-2 text-[13.5px] leading-[1.55] text-[#4B4437]">
                  {story.caption}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
