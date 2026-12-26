import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HeroCarousel } from './components/HeroCarousel';
import { HomeSections } from './components/HomeSections';
import { StoryModal } from './components/StoryModal';
import { CapabilitiesPage } from './components/capabilities/CapabilitiesPage';
import { CareersPage } from './components/careers/CareersPage';
import { EcosystemPage } from './components/ecosystem/EcosystemPage';
import { SolutionsPage } from './components/solutions/SolutionsPage';
import { HowWeWorkPage } from './components/how-we-work/HowWeWorkPage';
import { NiopPage } from './components/niop/NiopPage';
import { CompanyPage } from './components/company/CompanyPage';
import { InsightsPage, type InsightsRouteMode } from './components/insights/InsightsPage';
import { ContactPage } from './components/contact/ContactPage';
import { IntelligencePage } from './components/intelligence/IntelligencePage';
import { IntelligenceLauncher } from './components/intelligence/IntelligenceLauncher';
import { HERO_SLIDES } from './data/heroSlides';
import type { IntelligenceSubView } from './types/intelligence';

interface RouteState {
  page:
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
  jobId: string | null;
  capabilitySlug: string | null;
  ecosystemSubpath: string | null;
  solutionSlug: string | null;
  howWeWorkSubpath: string | null;
  niopSlug: string | null;
  companySubpath: string | null;
  insightsMode: InsightsRouteMode;
  insightsSlug: string | null;
  contactSubpath: string | null;
  intelligenceView: IntelligenceSubView;
}

const BASE_ROUTE: Omit<RouteState, 'page'> = {
  jobId: null,
  capabilitySlug: null,
  ecosystemSubpath: null,
  solutionSlug: null,
  howWeWorkSubpath: null,
  niopSlug: null,
  companySubpath: null,
  insightsMode: 'index',
  insightsSlug: null,
  contactSubpath: null,
  intelligenceView: 'customer',
};

function parseHashRoute(hash: string): RouteState {
  const jobMatch = hash.match(/^#\/careers\/jobs\/([^/]+)$/);
  if (jobMatch) {
    return { ...BASE_ROUTE, page: 'careers', jobId: decodeURIComponent(jobMatch[1]) };
  }
  if (hash === '#/careers' || hash === '#/careers/' || hash === '#careers') {
    return { ...BASE_ROUTE, page: 'careers' };
  }
  const capabilityMatch = hash.match(/^#\/capabilities\/([^/]+)$/);
  if (capabilityMatch) {
    return {
      ...BASE_ROUTE,
      page: 'capabilities',
      capabilitySlug: decodeURIComponent(capabilityMatch[1]),
    };
  }
  if (hash === '#/capabilities' || hash === '#/capabilities/') {
    return { ...BASE_ROUTE, page: 'capabilities' };
  }
  const ecosystemMatch = hash.match(/^#\/ecosystem\/(.+)$/);
  if (ecosystemMatch) {
    return {
      ...BASE_ROUTE,
      page: 'ecosystem',
      ecosystemSubpath: decodeURIComponent(ecosystemMatch[1]),
    };
  }
  if (hash === '#/ecosystem' || hash === '#/ecosystem/') {
    return { ...BASE_ROUTE, page: 'ecosystem' };
  }
  const solutionMatch = hash.match(/^#\/solutions\/([^/]+)$/);
  if (solutionMatch) {
    return {
      ...BASE_ROUTE,
      page: 'solutions',
      solutionSlug: decodeURIComponent(solutionMatch[1]),
    };
  }
  if (hash === '#/solutions' || hash === '#/solutions/') {
    return { ...BASE_ROUTE, page: 'solutions' };
  }
  const howWeWorkMatch = hash.match(/^#\/how-we-work\/(.+)$/);
  if (howWeWorkMatch) {
    return {
      ...BASE_ROUTE,
      page: 'how-we-work',
      howWeWorkSubpath: decodeURIComponent(howWeWorkMatch[1]),
    };
  }
  if (hash === '#/how-we-work' || hash === '#/how-we-work/') {
    return { ...BASE_ROUTE, page: 'how-we-work' };
  }
  const niopMatch = hash.match(/^#\/niop\/([^/]+)$/);
  if (niopMatch) {
    return {
      ...BASE_ROUTE,
      page: 'niop',
      niopSlug: decodeURIComponent(niopMatch[1]),
    };
  }
  if (hash === '#/niop' || hash === '#/niop/') {
    return { ...BASE_ROUTE, page: 'niop' };
  }
  const companyMatch = hash.match(/^#\/(?:company|about)\/(.+)$/);
  if (companyMatch) {
    return {
      ...BASE_ROUTE,
      page: 'company',
      companySubpath: decodeURIComponent(companyMatch[1]),
    };
  }
  if (hash === '#/company' || hash === '#/company/' || hash === '#/about' || hash === '#/about/') {
    return { ...BASE_ROUTE, page: 'company' };
  }
  const insightArticleMatch = hash.match(/^#\/insights\/articles\/([^/]+)$/);
  if (insightArticleMatch) {
    return {
      ...BASE_ROUTE,
      page: 'insights',
      insightsMode: 'article',
      insightsSlug: decodeURIComponent(insightArticleMatch[1]),
    };
  }
  const insightVideoMatch = hash.match(/^#\/insights\/videos\/([^/]+)$/);
  if (insightVideoMatch) {
    return {
      ...BASE_ROUTE,
      page: 'insights',
      insightsMode: 'video',
      insightsSlug: decodeURIComponent(insightVideoMatch[1]),
    };
  }
  const insightUnknownMatch = hash.match(/^#\/insights\/(.+)$/);
  if (insightUnknownMatch) {
    return {
      ...BASE_ROUTE,
      page: 'insights',
      insightsMode: 'not-found',
      insightsSlug: decodeURIComponent(insightUnknownMatch[1]),
    };
  }
  if (hash === '#/insights' || hash === '#/insights/') {
    return { ...BASE_ROUTE, page: 'insights', insightsMode: 'index' };
  }
  const contactMatch = hash.match(/^#\/contact\/(.+)$/);
  if (contactMatch) {
    return {
      ...BASE_ROUTE,
      page: 'contact',
      contactSubpath: decodeURIComponent(contactMatch[1]),
    };
  }
  if (hash === '#/contact' || hash === '#/contact/') {
    return { ...BASE_ROUTE, page: 'contact' };
  }
  if (hash === '#/intelligence/employee' || hash === '#/intelligence/employee/') {
    return { ...BASE_ROUTE, page: 'intelligence', intelligenceView: 'employee' };
  }
  if (hash === '#/intelligence/architecture' || hash === '#/intelligence/architecture/') {
    return { ...BASE_ROUTE, page: 'intelligence', intelligenceView: 'architecture' };
  }
  if (hash === '#/intelligence' || hash === '#/intelligence/') {
    return { ...BASE_ROUTE, page: 'intelligence', intelligenceView: 'customer' };
  }
  return { ...BASE_ROUTE, page: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<RouteState>(() => parseHashRoute(window.location.hash));
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);
  const [capabilityFilter, setCapabilityFilter] = useState<
    'all' | 'data' | 'evaluation' | 'operations'
  >('all');
  const [storyModalSlideId, setStoryModalSlideId] = useState<string | null>(null);

  const activeSlide = HERO_SLIDES[activeSlideIndex];

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleGoHome = useCallback((sectionHash?: string) => {
    setRoute({ ...BASE_ROUTE, page: 'home' });
    if (sectionHash && sectionHash.startsWith('#') && !sectionHash.startsWith('#/')) {
      window.history.pushState(null, '', sectionHash);
      window.setTimeout(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.history.pushState(null, '', '#/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const handleGoCareers = useCallback(() => {
    window.history.pushState(null, '', '#/careers');
    setRoute({ ...BASE_ROUTE, page: 'careers' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoEcosystem = useCallback(() => {
    window.history.pushState(null, '', '#/ecosystem');
    setRoute({ ...BASE_ROUTE, page: 'ecosystem' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoHowWeWork = useCallback(() => {
    window.history.pushState(null, '', '#/how-we-work');
    setRoute({ ...BASE_ROUTE, page: 'how-we-work' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoCompany = useCallback(() => {
    window.history.pushState(null, '', '#/company');
    setRoute({ ...BASE_ROUTE, page: 'company' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoInsights = useCallback(() => {
    window.history.pushState(null, '', '#/insights');
    setRoute({ ...BASE_ROUTE, page: 'insights', insightsMode: 'index' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenInsightArticle = useCallback((slug: string) => {
    window.history.pushState(null, '', `#/insights/articles/${encodeURIComponent(slug)}`);
    setRoute({ ...BASE_ROUTE, page: 'insights', insightsMode: 'article', insightsSlug: slug });
  }, []);

  const handleOpenInsightVideo = useCallback((slug: string) => {
    window.history.pushState(null, '', `#/insights/videos/${encodeURIComponent(slug)}`);
    setRoute({ ...BASE_ROUTE, page: 'insights', insightsMode: 'video', insightsSlug: slug });
  }, []);

  const handleGoContact = useCallback(() => {
    window.history.pushState(null, '', '#/contact');
    setRoute({ ...BASE_ROUTE, page: 'contact' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleGoIntelligence = useCallback((view: IntelligenceSubView = 'customer') => {
    const nextHash =
      view === 'employee'
        ? '#/intelligence/employee'
        : view === 'architecture'
        ? '#/intelligence/architecture'
        : '#/intelligence';
    window.history.pushState(null, '', nextHash);
    setRoute({ ...BASE_ROUTE, page: 'intelligence', intelligenceView: view });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleSelectJobId = useCallback((jobId: string | null) => {
    if (jobId) {
      window.history.pushState(null, '', `#/careers/jobs/${encodeURIComponent(jobId)}`);
      setRoute({ ...BASE_ROUTE, page: 'careers', jobId });
    } else {
      window.history.pushState(null, '', '#/careers');
      setRoute({ ...BASE_ROUTE, page: 'careers' });
    }
  }, []);

  const handleSelectCapabilitySlug = useCallback((slug: string | null) => {
    if (slug) {
      window.history.pushState(null, '', `#/capabilities/${encodeURIComponent(slug)}`);
      setRoute({ ...BASE_ROUTE, page: 'capabilities', capabilitySlug: slug });
    } else {
      window.history.pushState(null, '', '#/capabilities');
      setRoute({ ...BASE_ROUTE, page: 'capabilities' });
    }
  }, []);

  const handleSelectSolutionSlug = useCallback((slug: string | null) => {
    if (slug) {
      window.history.pushState(null, '', `#/solutions/${encodeURIComponent(slug)}`);
      setRoute({ ...BASE_ROUTE, page: 'solutions', solutionSlug: slug });
    } else {
      window.history.pushState(null, '', '#/solutions');
      setRoute({ ...BASE_ROUTE, page: 'solutions' });
    }
  }, []);

  const handleSelectNiopSlug = useCallback((slug: string | null) => {
    if (slug) {
      window.history.pushState(null, '', `#/niop/${encodeURIComponent(slug)}`);
      setRoute({ ...BASE_ROUTE, page: 'niop', niopSlug: slug });
    } else {
      window.history.pushState(null, '', '#/niop');
      setRoute({ ...BASE_ROUTE, page: 'niop' });
    }
  }, []);

  const handleNavigate = useCallback(
    (href: string, filterCategory?: 'all' | 'data' | 'evaluation' | 'operations') => {
      if (filterCategory) {
        setCapabilityFilter(filterCategory);
      }

      if (href === '#/' || href === '#top') {
        handleGoHome();
        return;
      }

      if (href === '#/careers' || href === '#careers') {
        handleGoCareers();
        return;
      }

      if (href === '#/ecosystem' || href === '#/ecosystem/') {
        handleGoEcosystem();
        return;
      }

      const ecosystemMatch = href.match(/^#\/ecosystem\/(.+)$/);
      if (ecosystemMatch) {
        window.history.pushState(null, '', href);
        setRoute({
          ...BASE_ROUTE,
          page: 'ecosystem',
          ecosystemSubpath: decodeURIComponent(ecosystemMatch[1]),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/how-we-work' || href === '#/how-we-work/') {
        handleGoHowWeWork();
        return;
      }

      const howWeWorkMatch = href.match(/^#\/how-we-work\/(.+)$/);
      if (howWeWorkMatch) {
        window.history.pushState(null, '', href);
        setRoute({
          ...BASE_ROUTE,
          page: 'how-we-work',
          howWeWorkSubpath: decodeURIComponent(howWeWorkMatch[1]),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const solutionMatch = href.match(/^#\/solutions\/([^/]+)$/);
      if (solutionMatch) {
        handleSelectSolutionSlug(decodeURIComponent(solutionMatch[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/solutions' || href === '#/solutions/') {
        handleSelectSolutionSlug(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const capabilityMatch = href.match(/^#\/capabilities\/([^/]+)$/);
      if (capabilityMatch) {
        handleSelectCapabilitySlug(decodeURIComponent(capabilityMatch[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/capabilities' || href === '#/capabilities/') {
        handleSelectCapabilitySlug(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const niopMatch = href.match(/^#\/niop\/([^/]+)$/);
      if (niopMatch) {
        handleSelectNiopSlug(decodeURIComponent(niopMatch[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/niop' || href === '#/niop/') {
        handleSelectNiopSlug(null);
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/company' || href === '#/company/' || href === '#/about' || href === '#/about/') {
        handleGoCompany();
        return;
      }

      const companyMatch = href.match(/^#\/(?:company|about)\/(.+)$/);
      if (companyMatch) {
        window.history.pushState(null, '', href);
        setRoute({
          ...BASE_ROUTE,
          page: 'company',
          companySubpath: decodeURIComponent(companyMatch[1]),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const insightArticleMatch = href.match(/^#\/insights\/articles\/([^/]+)$/);
      if (insightArticleMatch) {
        handleOpenInsightArticle(decodeURIComponent(insightArticleMatch[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const insightVideoMatch = href.match(/^#\/insights\/videos\/([^/]+)$/);
      if (insightVideoMatch) {
        handleOpenInsightVideo(decodeURIComponent(insightVideoMatch[1]));
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      const insightUnknownMatch = href.match(/^#\/insights\/(.+)$/);
      if (insightUnknownMatch) {
        window.history.pushState(null, '', href);
        setRoute({
          ...BASE_ROUTE,
          page: 'insights',
          insightsMode: 'not-found',
          insightsSlug: decodeURIComponent(insightUnknownMatch[1]),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/insights' || href === '#/insights/') {
        handleGoInsights();
        return;
      }

      const contactMatch = href.match(/^#\/contact\/(.+)$/);
      if (contactMatch) {
        window.history.pushState(null, '', href);
        setRoute({
          ...BASE_ROUTE,
          page: 'contact',
          contactSubpath: decodeURIComponent(contactMatch[1]),
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }

      if (href === '#/contact' || href === '#/contact/') {
        handleGoContact();
        return;
      }

      if (href === '#/intelligence/employee' || href === '#/intelligence/employee/') {
        handleGoIntelligence('employee');
        return;
      }

      if (href === '#/intelligence/architecture' || href === '#/intelligence/architecture/') {
        handleGoIntelligence('architecture');
        return;
      }

      if (href === '#/intelligence' || href === '#/intelligence/') {
        handleGoIntelligence('customer');
        return;
      }

      if (href.startsWith('#')) {
        if (route.page !== 'home') {
          handleGoHome(href);
          return;
        }
        const el = document.querySelector(href);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    },
    [
      handleGoCareers,
      handleGoCompany,
      handleGoContact,
      handleGoEcosystem,
      handleGoHome,
      handleGoHowWeWork,
      handleGoInsights,
      handleGoIntelligence,
      handleOpenInsightArticle,
      handleOpenInsightVideo,
      handleSelectCapabilitySlug,
      handleSelectNiopSlug,
      handleSelectSolutionSlug,
      route.page,
    ]
  );

  return (
    <div className="min-h-screen bg-[#FDF6ED] text-[#0B2326]">
      <Header
        activeTheme={activeSlide.theme}
        isDarkHero={route.page === 'home' ? activeSlide.isDark : false}
        currentRoute={route.page}
        onNavigate={handleNavigate}
      />

      <main>
        {route.page === 'careers' ? (
          <CareersPage
            selectedJobId={route.jobId}
            onSelectJobId={handleSelectJobId}
            onGoHome={handleGoHome}
          />
        ) : route.page === 'capabilities' ? (
          <CapabilitiesPage
            selectedSlug={route.capabilitySlug}
            onSelectSlug={handleSelectCapabilitySlug}
            onGoHome={handleGoHome}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'ecosystem' ? (
          <EcosystemPage
            subpath={route.ecosystemSubpath}
            onGoEcosystem={handleGoEcosystem}
            onGoHome={handleGoHome}
            onGoCapabilities={(slug) => handleSelectCapabilitySlug(slug ?? null)}
            onGoSolutions={(slug) => handleSelectSolutionSlug(slug ?? null)}
            onGoHowWeWork={handleGoHowWeWork}
            onGoNiop={() => {
              handleSelectNiopSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'solutions' ? (
          <SolutionsPage
            selectedSlug={route.solutionSlug}
            onSelectSlug={handleSelectSolutionSlug}
            onGoHome={handleGoHome}
            onGoCapabilities={(slug) => handleSelectCapabilitySlug(slug ?? null)}
            onGoEcosystem={handleGoEcosystem}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'how-we-work' ? (
          <HowWeWorkPage
            subpath={route.howWeWorkSubpath}
            onGoHowWeWork={handleGoHowWeWork}
            onGoHome={handleGoHome}
            onGoCapabilities={(slug) => handleSelectCapabilitySlug(slug ?? null)}
            onGoEcosystem={handleGoEcosystem}
            onGoSolutions={(slug) => handleSelectSolutionSlug(slug ?? null)}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'niop' ? (
          <NiopPage
            selectedSlug={route.niopSlug}
            onSelectSlug={handleSelectNiopSlug}
            onGoHome={handleGoHome}
            onGoEcosystem={handleGoEcosystem}
            onGoCapabilities={() => {
              handleSelectCapabilitySlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoSolutions={() => {
              handleSelectSolutionSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoHowWeWork={handleGoHowWeWork}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'company' ? (
          <CompanyPage
            subpath={route.companySubpath}
            onGoCompany={handleGoCompany}
            onGoHome={handleGoHome}
            onGoCapabilities={(slug) => handleSelectCapabilitySlug(slug ?? null)}
            onGoEcosystem={handleGoEcosystem}
            onGoSolutions={(slug) => handleSelectSolutionSlug(slug ?? null)}
            onGoHowWeWork={handleGoHowWeWork}
            onGoNiop={() => {
              handleSelectNiopSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoCareers={handleGoCareers}
          />
        ) : route.page === 'insights' ? (
          <InsightsPage
            mode={route.insightsMode}
            slug={route.insightsSlug}
            onGoInsights={handleGoInsights}
            onOpenArticle={handleOpenInsightArticle}
            onOpenVideo={handleOpenInsightVideo}
            onGoHome={handleGoHome}
            onGoCapabilities={(slug) => handleSelectCapabilitySlug(slug ?? null)}
            onGoEcosystem={handleGoEcosystem}
            onGoCompany={handleGoCompany}
            onGoCareers={handleGoCareers}
            onGoSolutions={() => {
              handleSelectSolutionSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoHowWeWork={handleGoHowWeWork}
            onGoNiop={() => {
              handleSelectNiopSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : route.page === 'contact' ? (
          <ContactPage
            subpath={route.contactSubpath}
            onGoContact={handleGoContact}
            onGoHome={handleGoHome}
            onGoCapabilities={() => {
              handleSelectCapabilitySlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoEcosystem={handleGoEcosystem}
            onGoSolutions={() => {
              handleSelectSolutionSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onGoHowWeWork={handleGoHowWeWork}
            onGoCompany={handleGoCompany}
            onGoCareers={handleGoCareers}
            onGoInsights={handleGoInsights}
            onGoNiop={() => {
              handleSelectNiopSlug(null);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        ) : route.page === 'intelligence' ? (
          <IntelligencePage
            initialView={route.intelligenceView}
            onChangeView={handleGoIntelligence}
            onNavigate={handleNavigate}
          />
        ) : (
          <>
            <HeroCarousel
              activeIndex={activeSlideIndex}
              onActiveIndexChange={setActiveSlideIndex}
              onOpenStory={(slideId) => setStoryModalSlideId(slideId)}
              onNavigate={handleNavigate}
            />

            <HomeSections
              activeFilter={capabilityFilter}
              onFilterChange={setCapabilityFilter}
              onNavigate={handleNavigate}
              onJumpToSlide={(index) => setActiveSlideIndex(index)}
            />
          </>
        )}
      </main>

      {route.page === 'home' && (
        <StoryModal
          isOpen={storyModalSlideId !== null}
          initialSlideId={storyModalSlideId}
          onClose={() => setStoryModalSlideId(null)}
          onJumpToSlide={(index) => setActiveSlideIndex(index)}
        />
      )}

      {route.page !== 'intelligence' && (
        <IntelligenceLauncher onOpen={() => handleGoIntelligence('customer')} />
      )}
    </div>
  );
}
