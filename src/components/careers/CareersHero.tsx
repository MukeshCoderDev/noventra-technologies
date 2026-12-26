import { ArrowRight } from 'lucide-react';

interface CareersHeroProps {
  onExplorePositions: () => void;
  onDiscoverLife: () => void;
}

export function CareersHero({ onExplorePositions, onDiscoverLife }: CareersHeroProps) {
  return (
    <section
      id="careers-top"
      className="relative w-full overflow-hidden bg-[#FDF6ED] border-b border-[#E7DEC8]"
    >
      {/* Desktop right-anchored seamlessly feathered warm-ivory team photography */}
      <div
        aria-hidden="true"
        className="pointer-events-none hidden lg:flex lg:items-end lg:justify-end lg:absolute lg:inset-y-0 lg:right-0 lg:w-[70%] xl:w-[66%]"
      >
        <img
          src="/assets/noventra/slide1-team.png"
          alt=""
          className="h-full w-full object-contain object-right-bottom lg:origin-bottom-right lg:scale-[1.08]"
        />
        <div
          className="absolute inset-x-0 top-0 h-8"
          style={{
            background: 'linear-gradient(to bottom, #FDF6ED99 0%, transparent 100%)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16 pt-14 pb-12 sm:pt-16 sm:pb-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
          <div className="lg:col-span-6 xl:col-span-6 max-w-[560px]">
            <div className="flex items-center gap-3 mb-4">
              <span className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] sm:text-[12.5px] font-medium tracking-[0.14em] uppercase text-[#4B4437]">
                Careers at Noventra
              </p>
            </div>

            <h1 className="font-editorial font-normal leading-[1.08] tracking-[-0.015em] text-[clamp(2.25rem,3.8vw,3.5rem)] text-[#0B2326]">
              Help Build the Intelligence Behind{' '}
              <span className="text-[#BD7D22]">Tomorrow</span>.
            </h1>

            <p className="mt-5 text-[15.5px] sm:text-[16.5px] leading-[1.6] text-[#313E3E] max-w-[46ch]">
              The future of AI is being built by people. Join a growing global network of thinkers,
              builders, researchers and specialists working to make AI more useful and reliable.
            </p>

            <p className="mt-3 text-[13.5px] font-medium text-[#084145]">
              Where Human Intelligence Meets Artificial Intelligence.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onExplorePositions}
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#084145] hover:bg-[#063134] px-6 py-3 text-[14px] font-medium text-white shadow-lg shadow-[#084145]/20 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
              >
                <span>Explore Open Positions</span>
                <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={onDiscoverLife}
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#084145]/45 bg-[#FDF6ED]/85 hover:bg-[#084145]/5 px-6 py-3 text-[14px] font-medium text-[#084145] transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145]"
              >
                <span>Discover Life at Noventra</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Mobile & tablet image fallback */}
          <div className="lg:hidden w-full max-w-[600px] mx-auto">
            <img
              src="/assets/noventra/slide1-team.png"
              alt="Illustrative photography of diverse professionals collaborating on technology, data and research"
              className="w-full h-auto object-contain rounded-2xl"
            />
          </div>
        </div>
      </div>

      {/* Subtle brand footer strip matching Noventra's editorial hero bar */}
      <div className="relative z-10 border-t border-[#E7DEC8] bg-[#FAF5EB]">
        <div className="mx-auto flex max-w-[1380px] flex-wrap items-center justify-between gap-3 px-6 sm:px-10 lg:px-16 py-3 text-[12px] text-[#4B4437]">
          <span className="font-medium tracking-[0.06em] uppercase text-[#0B2326]">
            AI-native Data &amp; Intelligence Operations Company
          </span>
          <span className="text-[#625949]">
            Illustrative imagery representing collaborative AI, data and research work.
          </span>
        </div>
      </div>
    </section>
  );
}
