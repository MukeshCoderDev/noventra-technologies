import { useCallback, useEffect, useRef, useState, type CSSProperties, type TouchEvent } from 'react';
import {
  ArrowRight,
  Bot,
  ChevronLeft,
  ChevronRight,
  Cpu,
  Database,
  Eye,
  FileText,
  Globe,
  Layers,
  LayoutGrid,
  MessageSquareText,
  Mic,
  MonitorCheck,
  Pause,
  Play,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { HERO_SLIDES, type CapabilityIconName, type HeroSlide } from '../data/heroSlides';
import { AgentMultimodalVisual } from './AgentMultimodalVisual';
import { MiniRobotScene } from './MiniRobotScene';
import { OperationsDiagram } from './OperationsDiagram';

const AUTOPLAY_INTERVAL_MS = 5500;
const SWIPE_THRESHOLD_PX = 45;

const SLIDE5_CALLOUTS: {
  line1: string;
  line2: string;
  icon: CapabilityIconName;
  positionClass: string;
  filterCategory: 'all' | 'data' | 'evaluation' | 'operations';
}[] = [
  {
    line1: 'Quality',
    line2: 'Data',
    icon: 'database',
    positionClass: 'left-[8%] top-[10%]',
    filterCategory: 'data',
  },
  {
    line1: 'Data',
    line2: 'Operations',
    icon: 'settings',
    positionClass: 'left-[2%] top-[36%]',
    filterCategory: 'operations',
  },
  {
    line1: 'Global',
    line2: 'Impact',
    icon: 'globe',
    positionClass: 'left-[6%] bottom-[10%]',
    filterCategory: 'all',
  },
  {
    line1: 'Human',
    line2: 'Intelligence',
    icon: 'users',
    positionClass: 'right-[4%] top-[6%]',
    filterCategory: 'data',
  },
  {
    line1: 'AI',
    line2: 'Evaluation',
    icon: 'shield',
    positionClass: 'right-[4%] top-[28%]',
    filterCategory: 'evaluation',
  },
];

const SLIDE1_CALLOUTS: {
  line1: string;
  line2: string;
  icon: CapabilityIconName;
  positionClass: string;
  filterCategory: 'all' | 'data' | 'evaluation' | 'operations';
}[] = [
  {
    line1: 'Quality',
    line2: 'Data',
    icon: 'database',
    positionClass: 'left-[10%] top-[8%]',
    filterCategory: 'data',
  },
  {
    line1: 'Data',
    line2: 'Operations',
    icon: 'settings',
    positionClass: 'left-[2%] top-[40%]',
    filterCategory: 'operations',
  },
  {
    line1: 'Global',
    line2: 'Impact',
    icon: 'globe',
    positionClass: 'left-[6%] bottom-[10%]',
    filterCategory: 'all',
  },
  {
    line1: 'Human',
    line2: 'Intelligence',
    icon: 'users',
    positionClass: 'right-[4%] top-[6%]',
    filterCategory: 'data',
  },
  {
    line1: 'AI',
    line2: 'Evaluation',
    icon: 'shield',
    positionClass: 'right-[4%] top-[26%]',
    filterCategory: 'evaluation',
  },
];

const SLIDE2_CALLOUTS: {
  line1: string;
  line2: string;
  icon: CapabilityIconName;
  positionClass: string;
  filterCategory: 'all' | 'data' | 'evaluation' | 'operations';
}[] = [
  {
    line1: 'High-Quality',
    line2: 'Data',
    icon: 'database',
    positionClass: 'left-[10%] top-[8%]',
    filterCategory: 'data',
  },
  {
    line1: 'AI',
    line2: 'Evaluation',
    icon: 'shield',
    positionClass: 'left-[2%] top-[40%]',
    filterCategory: 'evaluation',
  },
  {
    line1: 'Human',
    line2: 'Intelligence',
    icon: 'users',
    positionClass: 'right-[4%] top-[6%]',
    filterCategory: 'data',
  },
  {
    line1: 'Advanced',
    line2: 'Technology',
    icon: 'cpu',
    positionClass: 'right-[4%] top-[26%]',
    filterCategory: 'operations',
  },
];

interface HeroCarouselProps {
  activeIndex: number;
  onActiveIndexChange: (index: number) => void;
  onOpenStory: (slideId: string) => void;
  onNavigate: (href: string, filterCategory?: 'all' | 'data' | 'evaluation' | 'operations') => void;
}

function StripIcon({ name, className }: { name: CapabilityIconName; className?: string }) {
  switch (name) {
    case 'grid':
      return <LayoutGrid className={className} strokeWidth={1.75} />;
    case 'users':
      return <Users className={className} strokeWidth={1.75} />;
    case 'shield':
      return <ShieldCheck className={className} strokeWidth={1.75} />;
    case 'layers':
      return <Layers className={className} strokeWidth={1.75} />;
    case 'message':
      return <MessageSquareText className={className} strokeWidth={1.75} />;
    case 'bot':
      return <Bot className={className} strokeWidth={1.75} />;
    case 'database':
      return <Database className={className} strokeWidth={1.75} />;
    case 'settings':
      return <Settings className={className} strokeWidth={1.75} />;
    case 'cpu':
      return <Cpu className={className} strokeWidth={1.75} />;
    case 'globe':
      return <Globe className={className} strokeWidth={1.75} />;
    case 'eye':
      return <Eye className={className} strokeWidth={1.75} />;
    case 'mic':
      return <Mic className={className} strokeWidth={1.75} />;
    case 'wrench':
      return <Wrench className={className} strokeWidth={1.75} />;
    case 'monitor-check':
      return <MonitorCheck className={className} strokeWidth={1.75} />;
    case 'file-text':
      return <FileText className={className} strokeWidth={1.75} />;
  }
}

function getSlideBackground(theme: HeroSlide['theme']): string {
  switch (theme) {
    case 'azure-light':
      return 'bg-[#FDF6ED]';
    case 'emerald-light':
      return 'bg-[#FDF6ED]';
    case 'editorial-cream':
      return 'bg-[#FDF6ED]';
    case 'ops-dark':
      return 'bg-[#FDF6ED]';
    case 'ecosystem-dark':
      return 'bg-[#FDF6ED]';
    case 'agent-cream':
      return 'bg-[#FDF6ED]';
  }
}

function getEdgeScrimHex(theme: HeroSlide['theme']): string {
  switch (theme) {
    case 'azure-light':
      return '#FDF6ED';
    case 'emerald-light':
      return '#FDF6ED';
    case 'editorial-cream':
      return '#FDF6ED';
    case 'ops-dark':
      return '#FDF6ED';
    case 'ecosystem-dark':
      return '#FDF6ED';
    case 'agent-cream':
      return '#FDF6ED';
  }
}

function getSlideColors(theme: HeroSlide['theme']) {
  switch (theme) {
    case 'azure-light':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
    case 'emerald-light':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
    case 'editorial-cream':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
    case 'ops-dark':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
    case 'ecosystem-dark':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
    case 'agent-cream':
      return {
        kicker: 'text-[#4B4437]',
        headline: 'text-[#0B2326]',
        accent: 'text-[#BD7D22]',
        body: 'text-[#313E3E]',
        primaryBtn: 'bg-[#084145] hover:bg-[#063134] text-white shadow-lg shadow-[#084145]/20',
        secondaryBtn:
          'border border-[#084145]/45 text-[#084145] hover:bg-[#084145]/5 bg-[#FDF6ED]/80 backdrop-blur-sm',
        dotActive: 'bg-[#084145]',
        dotIdle: 'bg-[#084145]/20 hover:bg-[#084145]/45',
        stripBg: 'bg-[#FAF5EB] border-t border-[#E7DEC8]',
      };
  }
}

export function HeroCarousel({
  activeIndex,
  onActiveIndexChange,
  onOpenStory,
  onNavigate,
}: HeroCarouselProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFocusPaused, setIsFocusPaused] = useState(false);
  const [isManuallyPaused, setIsManuallyPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [timerSeed, setTimerSeed] = useState(0);
  const [direction, setDirection] = useState<'next' | 'prev'>('next');

  const timerRef = useRef<number | null>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slideCount = HERO_SLIDES.length;
  const activeSlide = HERO_SLIDES[activeIndex];
  const isPaused = isHovered || isFocusPaused || isManuallyPaused || prefersReducedMotion;

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener('change', syncPreference);
    return () => mediaQuery.removeEventListener('change', syncPreference);
  }, []);

  const goToSlide = useCallback(
    (nextIndex: number, navDirection: 'next' | 'prev' = 'next') => {
      const normalized = ((nextIndex % slideCount) + slideCount) % slideCount;
      setDirection(navDirection);
      onActiveIndexChange(normalized);
      setTimerSeed((prev) => prev + 1);
    },
    [onActiveIndexChange, slideCount]
  );

  const handleNext = useCallback(() => {
    goToSlide(activeIndex + 1, 'next');
  }, [activeIndex, goToSlide]);

  const handlePrev = useCallback(() => {
    goToSlide(activeIndex - 1, 'prev');
  }, [activeIndex, goToSlide]);

  // Single clean autoplay timer; resets on slide change or hover resume
  useEffect(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }

    if (isPaused) {
      return;
    }

    timerRef.current = window.setTimeout(() => {
      setDirection('next');
      onActiveIndexChange((activeIndex + 1) % slideCount);
      setTimerSeed((prev) => prev + 1);
    }, AUTOPLAY_INTERVAL_MS);

    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };
  }, [activeIndex, isPaused, onActiveIndexChange, slideCount, timerSeed]);

  const handleTouchStart = (event: TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    touchStartRef.current = null;
    const touch = event.changedTouches[0];
    if (!start || !touch) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (Math.abs(deltaX) > SWIPE_THRESHOLD_PX && Math.abs(deltaX) > Math.abs(deltaY) * 1.2) {
      if (deltaX < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      handleNext();
    } else if (event.key === 'ArrowLeft') {
      event.preventDefault();
      handlePrev();
    } else if (event.key === 'Home') {
      event.preventDefault();
      goToSlide(0, 'prev');
    } else if (event.key === 'End') {
      event.preventDefault();
      goToSlide(slideCount - 1, 'next');
    }
  };

  const handleCtaAction = (action: 'scroll' | 'story', target: string) => {
    if (action === 'story') {
      onOpenStory(target);
      return;
    }
    onNavigate(target);
  };

  const navArrowClass = activeSlide.isDark
    ? 'bg-[#063134]/80 hover:bg-[#063134] border-white/25 text-white'
    : 'bg-[#FDF6ED]/95 hover:bg-white border-[#DDD3BD] text-[#0B2326]';

  const activeColors = getSlideColors(activeSlide.theme);

  return (
    <section
      id="top"
      aria-roledescription="carousel"
      aria-label="Noventra Technologies highlights"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onFocusCapture={() => setIsFocusPaused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
          setIsFocusPaused(false);
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className={`relative w-full overflow-hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#084145] ${getSlideBackground(
        activeSlide.theme
      )}`}
    >
      {/* Screen-reader live region */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        Slide {activeIndex + 1} of {slideCount}: {activeSlide.label}
      </div>

      {/* Stacked CSS grid keeps identical height across slides with zero layout shift */}
      <div className="relative grid w-full">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === activeIndex;
          const colors = getSlideColors(slide.theme);
          const edgeHex = getEdgeScrimHex(slide.theme);
          const isCompanyVision = slide.theme === 'azure-light';
          const isBuildingTomorrow = slide.theme === 'emerald-light';
          const isEditorial = slide.theme === 'editorial-cream';
          const isEvalQuality = slide.theme === 'ops-dark';
          const isGlobalEcosystem = slide.theme === 'ecosystem-dark';
          const isAgentMultimodal = slide.theme === 'agent-cream';
          const usesEditorialPattern =
            isEditorial ||
            isEvalQuality ||
            isGlobalEcosystem ||
            isCompanyVision ||
            isBuildingTomorrow ||
            isAgentMultimodal;

          const motionClasses = prefersReducedMotion
            ? isActive
              ? 'opacity-100'
              : 'opacity-0'
            : isActive
              ? 'opacity-100 translate-x-0'
              : direction === 'next'
                ? 'opacity-0 -translate-x-5'
                : 'opacity-0 translate-x-5';

          return (
            <article
              key={slide.id}
              aria-roledescription="slide"
              aria-label={`Slide ${index + 1} of ${slideCount}: ${slide.label}`}
              aria-hidden={!isActive}
              className={`col-start-1 row-start-1 relative flex flex-col justify-between w-full transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${getSlideBackground(
                slide.theme
              )} ${motionClasses} ${isActive ? 'z-10' : 'z-0 pointer-events-none select-none'}`}
            >
              {/* Main Hero Stage (above the bottom capability bar) */}
              <div className="relative flex-1 w-full overflow-hidden">
                {/* Desktop right-anchored full-scene photo (alpha-feathered PNG keeps mug, books, desk, laptop, people & globe crisp with zero fog) */}
                {slide.visualType === 'photo' && slide.imageSrc && (
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none hidden lg:flex lg:items-end lg:justify-end lg:absolute lg:inset-y-0 lg:right-0 ${
                      isEditorial || isGlobalEcosystem || isCompanyVision || isBuildingTomorrow
                        ? 'lg:w-[82%] xl:w-[80%]'
                        : 'lg:w-[62%] xl:w-[59%]'
                    }`}
                  >
                    <img
                      src={slide.imageSrc}
                      alt=""
                      referrerPolicy="no-referrer"
                      loading={index === 0 ? 'eager' : 'lazy'}
                      className={`h-full w-full ${
                        isEditorial
                          ? 'object-contain object-right-bottom lg:origin-bottom-right lg:scale-[1.12]'
                          : isGlobalEcosystem
                            ? 'object-contain object-right-bottom lg:origin-bottom-right lg:scale-[1.17]'
                            : isCompanyVision
                              ? 'object-contain object-right-bottom lg:origin-bottom-right lg:scale-[1.16]'
                              : isBuildingTomorrow
                                ? 'object-contain object-right-bottom lg:origin-bottom-right lg:scale-[1.12]'
                                : 'object-cover object-top'
                      }`}
                    />
                    {!usesEditorialPattern && (
                      <div
                        className="absolute inset-y-0 left-0 w-[26%]"
                        style={{
                          background: `linear-gradient(to right, ${edgeHex} 0%, ${edgeHex}e6 28%, ${edgeHex}66 64%, transparent 100%)`,
                        }}
                      />
                    )}
                    {/* Whisper-soft top feather so nothing ever looks cut off */}
                    <div
                      className="absolute inset-x-0 top-0 h-5"
                      style={{
                        background: `linear-gradient(to bottom, ${edgeHex}88 0%, transparent 100%)`,
                      }}
                    />
                  </div>
                )}

                {/* Slides 1, 2 & 5 refined glass ecosystem callouts anchored safely inside the right graphic zone */}
                {(isGlobalEcosystem || isCompanyVision || isBuildingTomorrow) && (
                  <div className="pointer-events-none hidden xl:block absolute inset-y-0 right-0 w-[52%] max-w-[780px] z-20">
                    {(isCompanyVision
                      ? SLIDE1_CALLOUTS
                      : isBuildingTomorrow
                        ? SLIDE2_CALLOUTS
                        : SLIDE5_CALLOUTS
                    ).map((callout) => (
                      <button
                        key={`${callout.line1}-${callout.line2}`}
                        type="button"
                        tabIndex={isActive ? 0 : -1}
                        onClick={() => onNavigate('#capabilities', callout.filterCategory)}
                        className={`pointer-events-auto group absolute ${callout.positionClass} flex items-center gap-2.5 rounded-xl bg-white/45 backdrop-blur-[6px] px-3 py-2 border border-[#0B2326]/12 shadow-[0_4px_20px_-6px_rgba(8,65,69,0.10)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#FDF6ED]/85 hover:border-[#BD7D22]/45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]`}
                      >
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#084145]/90 text-[#FDF6ED] transition-colors duration-200 group-hover:bg-[#BD7D22]">
                          <StripIcon name={callout.icon} className="h-4 w-4" />
                        </span>
                        <span className="text-left text-[12px] font-semibold leading-[1.18] tracking-[0.01em] text-[#0B2326]">
                          <span className="block">{callout.line1}</span>
                          <span className="block">{callout.line2}</span>
                        </span>
                      </button>
                    ))}
                  </div>
                )}

                {/* Editorial curved gold lines (bottom-left of Slides 1, 2, 4, 5 & 6; omitted on Slide 3) */}
                {usesEditorialPattern && !isEditorial && (
                  <svg
                    className="pointer-events-none absolute bottom-0 left-0 h-44 w-52 opacity-45"
                    viewBox="0 0 240 200"
                    fill="none"
                    aria-hidden="true"
                  >
                    <circle cx="0" cy="200" r="82" stroke="#C9943B" strokeWidth="1.05" />
                    <circle cx="0" cy="200" r="115" stroke="#C9943B" strokeWidth="0.95" />
                    <circle cx="0" cy="200" r="148" stroke="#C9943B" strokeWidth="0.8" />
                    <circle cx="0" cy="200" r="181" stroke="#C9943B" strokeWidth="0.65" />
                  </svg>
                )}

                {/* Slide 3 lively miniature robot playground right around the team */}
                {isEditorial && <MiniRobotScene active={isActive && !prefersReducedMotion} />}

                {/* Inner Safe-Zone Container — sized so Header + Hero + Bottom Bar + Dots fit comfortably without clipping */}
                <div className="relative z-10 mx-auto flex min-h-[430px] lg:min-h-[clamp(440px,calc(100vh-154px),580px)] max-w-[1380px] items-center px-6 sm:px-10 lg:px-16 py-8 lg:py-10">
                  <div className="grid w-full grid-cols-1 items-center gap-6 lg:grid-cols-12">
                    {/* Left Copy Column */}
                    <div
                      className={
                        isGlobalEcosystem || isCompanyVision || isBuildingTomorrow
                          ? 'lg:col-span-6 xl:col-span-6 max-w-[590px]'
                          : isAgentMultimodal || isEvalQuality
                            ? 'lg:col-span-5 xl:col-span-5 max-w-[510px]'
                            : 'lg:col-span-6 xl:col-span-5 max-w-[490px]'
                      }
                    >
                      <div className="flex items-center gap-3 mb-3.5 sm:mb-4">
                        {usesEditorialPattern && (
                          <span
                            className="h-[1.5px] w-9 bg-[#BD7D22] shrink-0"
                            aria-hidden="true"
                          />
                        )}
                        <p
                          className={`text-[11.5px] sm:text-[12.5px] font-medium tracking-[0.14em] uppercase ${colors.kicker}`}
                        >
                          {slide.kicker}
                        </p>
                      </div>

                      <h1
                        className={`${
                          isEditorial
                            ? 'leading-[1.08] font-editorial font-normal tracking-[-0.015em] text-[clamp(1.95rem,3.15vw,2.9rem)]'
                            : isGlobalEcosystem
                              ? 'leading-[1.08] font-editorial font-normal tracking-[-0.015em] text-[clamp(2.15rem,3.6vw,3.35rem)]'
                              : isCompanyVision
                                ? 'leading-[1.08] font-editorial font-normal tracking-[-0.015em] text-[clamp(1.9rem,3.05vw,2.85rem)]'
                                : isBuildingTomorrow
                                  ? 'leading-[1.08] font-editorial font-normal tracking-[-0.015em] text-[clamp(2.05rem,3.35vw,3.2rem)]'
                                  : isAgentMultimodal || isEvalQuality
                                    ? 'leading-[1.08] font-editorial font-normal tracking-[-0.015em] text-[clamp(1.95rem,3.2vw,2.95rem)]'
                                    : 'text-balance leading-[1.06] font-bold tracking-[-0.025em] text-[clamp(2.1rem,3.5vw,3.25rem)]'
                        } ${colors.headline}`}
                      >
                        {slide.headlineLine2Lead ? (
                          <>
                            <span className="xl:whitespace-nowrap">{slide.headlineLead}</span>
                            <br className="hidden xl:block" />{' '}
                            <span className="xl:whitespace-nowrap">
                              {slide.headlineLine2Lead}{' '}
                              <span className={colors.accent}>{slide.headlineAccent}</span>
                              {slide.headlineEnd ? (
                                <span className={colors.headline}>{slide.headlineEnd}</span>
                              ) : null}
                            </span>
                          </>
                        ) : (
                          <>
                            {slide.headlineLead}{' '}
                            <span className={colors.accent}>{slide.headlineAccent}</span>
                            {slide.headlineEnd ? (
                              <span className={colors.headline}>{slide.headlineEnd}</span>
                            ) : null}
                          </>
                        )}
                      </h1>

                      <p
                        className={`mt-4 text-[15px] sm:text-[16px] leading-[1.55] max-w-[40ch] ${
                          usesEditorialPattern ? 'text-[#1E2C2E]' : colors.body
                        }`}
                      >
                        {slide.description}
                      </p>

                      <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() =>
                            handleCtaAction(slide.primaryCta.action, slide.primaryCta.target)
                          }
                          className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145] ${colors.primaryBtn}`}
                        >
                          <span>{slide.primaryCta.label}</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>

                        <button
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() =>
                            handleCtaAction(slide.secondaryCta.action, slide.secondaryCta.target)
                          }
                          className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-2.5 text-[14px] font-medium whitespace-nowrap shrink-0 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145] ${colors.secondaryBtn}`}
                        >
                          {slide.secondaryCta.hasPlayIcon && (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                          <span>{slide.secondaryCta.label}</span>
                          {!slide.secondaryCta.hasPlayIcon && <ArrowRight className="h-4 w-4" />}
                        </button>
                      </div>
                    </div>

                    {/* Right Column: Mobile Photo Fallback OR Diagram Panels */}
                    <div
                      className={`flex items-center justify-center lg:justify-end ${
                        isGlobalEcosystem || isCompanyVision || isBuildingTomorrow
                          ? 'lg:col-span-6 xl:col-span-6'
                          : isAgentMultimodal || isEvalQuality
                            ? 'lg:col-span-7 xl:col-span-7'
                            : 'lg:col-span-6 xl:col-span-7'
                      }`}
                    >
                      {slide.visualType === 'photo' && slide.imageSrc ? (
                        <div className="relative lg:hidden w-full max-w-[580px]">
                          <img
                            src={slide.imageSrc}
                            alt={slide.imageAlt ?? slide.label}
                            referrerPolicy="no-referrer"
                            loading={index === 0 ? 'eager' : 'lazy'}
                            className="w-full h-auto object-contain"
                          />
                        </div>
                      ) : slide.visualType === 'agent-diagram' ? (
                        <AgentMultimodalVisual />
                      ) : (
                        <OperationsDiagram />
                      )}
                    </div>
                  </div>
                </div>
              </div>

              {/* Dedicated Full-Width Bottom Capability Strip */}
              <div className={`relative z-10 w-full ${colors.stripBg}`}>
                <div className="mx-auto max-w-[1380px] px-4 sm:px-10 lg:px-16">
                  {slide.bottomBarVariant === 'ivory-pillars' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 py-2.5 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD3BD]">
                      {slide.bottomItems.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className="group flex items-center justify-center gap-2.5 py-1.5 px-3 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#0E2629] hover:text-[#BD7D22] transition-colors"
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span>{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : slide.bottomBarVariant === 'floating-white' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-2 lg:gap-4 py-2.5 lg:divide-x lg:divide-[#DDD3BD]">
                      {slide.bottomItems.map((item, itemIdx) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className={`group flex items-center gap-2 text-left text-[12px] font-semibold tracking-[0.04em] text-[#0E2629] hover:text-[#BD7D22] transition-colors py-1 ${
                            itemIdx > 0 ? 'lg:pl-4' : ''
                          }`}
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : slide.bottomBarVariant === 'clean-light' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 py-2.5 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD3BD]">
                      {slide.bottomItems.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className="group flex items-center justify-center gap-2 py-1.5 px-3 text-center text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#0E2629] hover:text-[#8F5C14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : slide.bottomBarVariant === 'ivory-multimodal' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 py-2.5 divide-y sm:divide-y-0 lg:divide-x divide-[#DDD3BD]">
                      {slide.bottomItems.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className="group flex items-center justify-center gap-2 py-1.5 px-3 text-center text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#0E2629] hover:text-[#8F5C14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : slide.bottomBarVariant === 'floating-dark' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-2 lg:gap-4 py-2.5 lg:divide-x lg:divide-[#DDD3BD]">
                      {slide.bottomItems.map((item, itemIdx) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className={`group flex items-center gap-2 text-left text-[12px] font-semibold tracking-[0.04em] text-[#0E2629] hover:text-[#8F5C14] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                            itemIdx > 0 ? 'lg:pl-4' : ''
                          }`}
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : slide.bottomBarVariant === 'dark-pipeline' ? (
                    <div className="grid grid-cols-2 sm:grid-cols-4 py-2.5 divide-y sm:divide-y-0 sm:divide-x divide-[#DDD3BD]">
                      {slide.bottomItems.map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className="group flex items-center justify-center gap-2 py-1.5 px-3 text-center text-[11.5px] sm:text-[12px] font-semibold tracking-[0.06em] uppercase text-[#0E2629] hover:text-[#8F5C14] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-2 lg:gap-4 py-2.5 lg:divide-x lg:divide-[#DDD3BD]">
                      {slide.bottomItems.map((item, itemIdx) => (
                        <button
                          key={item.label}
                          type="button"
                          tabIndex={isActive ? 0 : -1}
                          onClick={() => onNavigate(item.href, item.filterCategory)}
                          className={`group flex items-center gap-2 text-left text-[12px] font-semibold text-[#0E2629] hover:text-[#8F5C14] transition-colors py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                            itemIdx > 0 ? 'lg:pl-4' : ''
                          }`}
                        >
                          <StripIcon
                            name={item.icon}
                            className="h-4 w-4 shrink-0 text-[#084145] group-hover:text-[#BD7D22] transition-colors"
                          />
                          <span className="leading-tight">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </article>
          );
        })}

        {/* Previous & Next Arrows — positioned cleanly in outer margins */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className={`absolute left-2 sm:left-3 top-[46%] -translate-y-1/2 z-20 hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${navArrowClass}`}
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className={`absolute right-2 sm:right-3 top-[46%] -translate-y-1/2 z-20 hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border shadow-md backdrop-blur-sm transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${navArrowClass}`}
        >
          <ChevronRight className="h-5 w-5" />
        </button>
      </div>

      {/* Dedicated Pagination Indicator Strip right below the capability bar (visible above the fold) */}
      <div
        className={`relative z-20 flex items-center justify-center gap-3 py-2.5 transition-colors duration-300 ${activeColors.stripBg.replace(
          'border-t',
          'border-b'
        )}`}
      >
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous slide"
          className="inline-flex sm:hidden h-8 w-8 items-center justify-center rounded-full text-[#313E3E] hover:bg-[#E7DEC8]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex items-center gap-2" role="tablist" aria-label="Choose a hero slide">
          {HERO_SLIDES.map((slide, index) => {
            const isCurrent = index === activeIndex;
            return (
              <button
                key={slide.id}
                type="button"
                role="tab"
                aria-selected={isCurrent}
                aria-label={`Go to slide ${index + 1}: ${slide.label}`}
                onClick={() => goToSlide(index, index > activeIndex ? 'next' : 'prev')}
                className={`relative h-2 overflow-hidden rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] ${
                  isCurrent ? 'w-9 bg-[#084145]/20' : `w-2 ${activeColors.dotIdle}`
                }`}
              >
                {isCurrent && (
                  <span
                    key={`${activeIndex}-${timerSeed}-${isPaused ? 'paused' : 'running'}`}
                    style={
                      {
                        '--slide-duration': `${AUTOPLAY_INTERVAL_MS}ms`,
                        animationPlayState: isPaused ? 'paused' : 'running',
                      } as CSSProperties
                    }
                    className={`block h-full w-full rounded-full ${activeColors.dotActive} ${
                      prefersReducedMotion ? '' : 'animate-slide-progress'
                    }`}
                  />
                )}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setIsManuallyPaused((prev) => !prev)}
          aria-label={isManuallyPaused ? 'Resume automatic slideshow' : 'Pause automatic slideshow'}
          title={isManuallyPaused ? 'Resume slideshow' : 'Pause slideshow'}
          className="inline-flex h-7 w-7 items-center justify-center rounded-full text-[#4B4437] hover:bg-[#E7DEC8]/70 hover:text-[#0B2326] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
        >
          {isManuallyPaused ? <Play className="h-3 w-3 fill-current" /> : <Pause className="h-3 w-3" />}
        </button>

        <button
          type="button"
          onClick={handleNext}
          aria-label="Next slide"
          className="inline-flex sm:hidden h-8 w-8 items-center justify-center rounded-full text-[#313E3E] hover:bg-[#E7DEC8]/60 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </section>
  );
}
