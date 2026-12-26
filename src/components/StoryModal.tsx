import { useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { HERO_SLIDES } from '../data/heroSlides';

interface StoryModalProps {
  isOpen: boolean;
  initialSlideId: string | null;
  onClose: () => void;
  onJumpToSlide: (index: number) => void;
}

export function StoryModal({ isOpen, initialSlideId, onClose, onJumpToSlide }: StoryModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0B2326]/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-2xl rounded-2xl bg-[#FDF6ED] p-6 sm:p-8 shadow-2xl border border-[#E7DEC8] max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#E7DEC8]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="h-[1.5px] w-7 bg-[#BD7D22] shrink-0" aria-hidden="true" />
              <p className="text-[11.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5C14]">
                Noventra Story
              </p>
            </div>
            <h2
              id="story-modal-title"
              className="font-editorial font-normal text-2xl sm:text-[1.75rem] tracking-[-0.015em] text-[#0B2326] mt-2"
            >
              Six Chapters of Noventra
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close story dialog"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DDD3BD] bg-white text-[#313E3E] hover:bg-[#FAF5EB] hover:text-[#0B2326] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
          >
            <X className="h-4.5 w-4.5" />
          </button>
        </div>

        <p className="mt-4 text-[15px] text-[#313E3E] leading-relaxed">
          From sourcing authorised data to coordinating human expertise, structured evaluation, and
          connected operations, each chapter of our hero showcase introduces part of Noventra&apos;s
          AI-native Data &amp; Intelligence Operations direction.
        </p>

        <ol className="mt-5 divide-y divide-[#E7DEC8]">
          {HERO_SLIDES.map((slide, idx) => {
            const isHighlighted = slide.id === initialSlideId;
            return (
              <li key={slide.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="min-w-0">
                  <p className="text-[11px] font-mono-tech text-[#8F5C14]">
                    0{slide.order}
                    {isHighlighted ? ' · Current view' : ''}
                  </p>
                  <p className="text-sm font-semibold text-[#0B2326] mt-0.5">{slide.label}</p>
                  <p className="text-xs text-[#4B4437] mt-0.5 line-clamp-2">{slide.description}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onJumpToSlide(idx);
                    onClose();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-1 rounded-full border border-[#084145]/35 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#084145] hover:bg-[#084145] hover:text-white hover:border-[#084145] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                >
                  <span>View Slide</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </li>
            );
          })}
        </ol>
      </div>
    </div>
  );
}
