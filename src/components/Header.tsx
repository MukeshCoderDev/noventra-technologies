import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ChevronDown, Menu, X } from 'lucide-react';
import { NAV_ITEMS, type SlideTheme } from '../data/heroSlides';
import { NoventraLogo } from './NoventraLogo';

interface HeaderProps {
  activeTheme: SlideTheme;
  isDarkHero: boolean;
  currentRoute?:
    | 'home'
    | 'careers'
    | 'capabilities'
    | 'ecosystem'
    | 'solutions'
    | 'how-we-work'
    | 'niop'
    | 'company'
    | 'insights'
    | 'contact'
    | 'intelligence';
  onNavigate: (href: string) => void;
}

export function Header({
  activeTheme,
  isDarkHero,
  currentRoute = 'home',
  onNavigate,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 480);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const darkMode = !scrolled && isDarkHero;

  const surfaceClass = scrolled
    ? 'bg-[#FDF6ED]/96 backdrop-blur-md border-[#E7DEC8] shadow-[0_4px_20px_-10px_rgba(8,65,69,0.14)]'
    : 'bg-[#FDF6ED]/95 backdrop-blur-md border-[#E7DEC8]';

  const ctaClass = 'bg-[#084145] hover:bg-[#063134] text-white';

  const handleLinkClick = (href: string) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b transition-colors duration-300 ${surfaceClass}`}
    >
      <div className="mx-auto flex h-[64px] max-w-[1380px] items-center justify-between gap-4 sm:gap-6 px-6 sm:px-10 lg:px-10 xl:px-16">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#/');
          }}
          className="inline-flex items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
          aria-label="Noventra Technologies home"
        >
          <NoventraLogo variant={darkMode ? 'light' : 'dark'} />
        </a>

        {/* Zone 2: Primary Navigation (single-line) */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => {
            const hasChildren = Boolean(item.children && item.children.length > 0);
            const isOpen = openDropdown === item.label;

            return (
              <div key={item.label} className="relative">
                {hasChildren ? (
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenDropdown(isOpen ? null : item.label)}
                    className={`inline-flex items-center gap-1 text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md ${
                      (currentRoute === 'capabilities' && item.href === '#/capabilities') ||
                      (currentRoute === 'ecosystem' && item.href === '#/ecosystem') ||
                      (currentRoute === 'solutions' && item.href === '#/solutions') ||
                      (currentRoute === 'how-we-work' && item.href === '#/how-we-work') ||
                      (currentRoute === 'insights' && item.href === '#/insights') ||
                      ((currentRoute === 'company' || currentRoute === 'careers') &&
                        item.href === '#/company')
                        ? 'text-[#8F5C14] font-semibold'
                        : 'text-[#313E3E] hover:text-[#084145]'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`h-3.5 w-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                ) : (
                  <a
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(item.href);
                    }}
                    aria-current={
                      (currentRoute === 'careers' && item.href === '#/careers') ||
                      (currentRoute === 'niop' && item.href === '#/niop')
                        ? 'page'
                        : undefined
                    }
                    className={`inline-flex items-center text-[14px] font-medium whitespace-nowrap shrink-0 py-2 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md ${
                      (currentRoute === 'careers' && item.href === '#/careers') ||
                      (currentRoute === 'niop' && item.href === '#/niop')
                        ? 'text-[#8F5C14] font-semibold'
                        : 'text-[#313E3E] hover:text-[#084145]'
                    }`}
                  >
                    {item.label}
                  </a>
                )}

                {hasChildren && isOpen && (
                  <div className="absolute left-0 top-full mt-2 w-72 rounded-xl border border-[#E7DEC8] bg-white p-2 text-[#0B2326] shadow-[0_12px_32px_-12px_rgba(8,65,69,0.18)]">
                    {item.children?.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(child.href);
                        }}
                        className="block rounded-lg px-3.5 py-2.5 transition-colors hover:bg-[#FAF5EB] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
                      >
                        <p className="text-sm font-semibold text-[#0B2326]">{child.label}</p>
                        <p className="text-xs mt-0.5 leading-snug text-[#4B4437]">
                          {child.description}
                        </p>
                      </a>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('#/contact')}
            className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-5 py-2.5 text-[13.5px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145] ${ctaClass}`}
          >
            <span>Talk to Our Team</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#DDD3BD] text-[#0B2326] hover:bg-[#FAF5EB] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#E7DEC8] bg-[#FDF6ED] px-6 pb-6 pt-3 text-[#0B2326]">
          <div className="flex flex-col divide-y divide-[#E7DEC8]">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="py-2.5">
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(item.href);
                  }}
                  className="block py-1 text-base font-semibold text-[#0B2326] hover:text-[#084145] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
                >
                  {item.label}
                </a>
                {item.children && (
                  <div className="mt-1.5 pl-3 flex flex-col gap-1">
                    {item.children.map((child) => (
                      <a
                        key={child.label}
                        href={child.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(child.href);
                        }}
                        className="text-sm py-1 text-[#4B4437] hover:text-[#084145] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#084145] rounded-md"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => handleLinkClick('#/contact')}
            className={`mt-4 inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#084145] ${ctaClass}`}
          >
            <span>Talk to Our Team</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      )}
    </header>
  );
}
