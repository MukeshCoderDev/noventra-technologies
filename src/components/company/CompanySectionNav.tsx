import { useEffect, useState } from 'react';
import { COMPANY_SECTION_LINKS } from '../../data/companyData';

export function CompanySectionNav() {
  const [activeId, setActiveId] = useState<string>(COMPANY_SECTION_LINKS[0].id);

  useEffect(() => {
    const elements = COMPANY_SECTION_LINKS.map((link) => document.getElementById(link.id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length > 0) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: '-120px 0px -60% 0px',
        threshold: 0,
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleJump = (id: string) => {
    setActiveId(id);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav
      aria-label="Company page sections"
      className="sticky top-[64px] z-30 border-b border-[#E7DEC8] bg-[#FAF5EB]/95 backdrop-blur-md"
    >
      <div className="mx-auto max-w-[1380px] px-6 sm:px-10 lg:px-16">
        <div className="flex items-center gap-1.5 overflow-x-auto py-2.5">
          {COMPANY_SECTION_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <button
                key={link.id}
                type="button"
                onClick={() => handleJump(link.id)}
                aria-current={isActive ? 'true' : undefined}
                className={`rounded-full px-3.5 py-1.5 text-[12.5px] font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'bg-[#084145] text-white'
                    : 'text-[#4B4437] hover:bg-white hover:text-[#0B2326]'
                }`}
              >
                {link.label}
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
