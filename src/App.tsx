import { useState, useEffect } from 'react';
import { Header, type NavSection } from './components/Header';
import { CompanyLogos } from './components/CompanyLogos';
import { WalletFeatureSection } from './components/WalletFeatureSection';
import { SecurityFeatureSection } from './components/SecurityFeatureSection';
import { FeaturesBentoSection } from './components/FeaturesBentoSection';
import { CtaBannerSection } from './components/CtaBannerSection';
import { VideoWalkthroughSection } from './components/VideoWalkthroughSection';
import { IntegrationsCarouselSection } from './components/IntegrationsCarouselSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { LatestResourcesSection } from './components/LatestResourcesSection';
import { DownloadBannerSection } from './components/DownloadBannerSection';
import { FooterSection } from './components/FooterSection';
import { PitchDeckPage } from './components/PitchDeckPage';
import { ProposalModal, ApiDocsModal, SectionModal } from './components/InteractiveModals';
import {
  ScrollProgressBar,
  FloatingScrollToTop,
  MaskedLine,
  LivingMedia,
  ScrollReveal,
} from './components/MotionPrimitives';
import {
  initSmoothScroll,
  setSmoothScrollLocked,
  smoothScrollTo,
  runViewTransition,
} from './utils/smoothScroll';
import { TRANSLATIONS, type Locale } from './i18n/translations';
import { PITCH_DECK_TRANSLATIONS } from './i18n/pitchDeckTranslations';

const LOCALE_STORAGE_KEY = 'pagcoin_locale';

function getInitialLocale(): Locale {
  try {
    const saved = window.localStorage.getItem(LOCALE_STORAGE_KEY);
    if (saved === 'pt' || saved === 'en' || saved === 'es') {
      return saved;
    }
  } catch {
    // Ignore storage access errors in restricted environments
  }
  return 'pt';
}

type AppPage = 'home' | 'pitch-deck';

function getInitialPage(): AppPage {
  if (typeof window === 'undefined') return 'home';
  const hash = window.location.hash.toLowerCase();
  const path = window.location.pathname.toLowerCase();
  if (hash.startsWith('#pitch-deck') || path === '/pitch-deck') {
    return 'pitch-deck';
  }
  return 'home';
}

export default function App() {
  const [locale, setLocale] = useState<Locale>(getInitialLocale);
  const [currentPage, setCurrentPage] = useState<AppPage>(getInitialPage);
  const [activeNav, setActiveNav] = useState<NavSection>('home');
  const [sectionModal, setSectionModal] = useState<Exclude<NavSection, 'home'> | null>(null);
  const [proposalOpen, setProposalOpen] = useState(false);
  const [apiDocsOpen, setApiDocsOpen] = useState(false);
  const [illustrationFailed, setIllustrationFailed] = useState(false);

  const t = TRANSLATIONS[locale];
  const pitchT = PITCH_DECK_TRANSLATIONS[locale];

  useEffect(() => {
    return initSmoothScroll();
  }, []);

  useEffect(() => {
    const onHashChange = () => {
      const next = getInitialPage();
      setCurrentPage(next);
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    setSmoothScrollLocked(proposalOpen || apiDocsOpen || sectionModal !== null);
  }, [proposalOpen, apiDocsOpen, sectionModal]);

  useEffect(() => {
    document.documentElement.lang = locale;
    document.title = currentPage === 'pitch-deck' ? pitchT.metaTitle : t.metaTitle;
    try {
      window.localStorage.setItem(LOCALE_STORAGE_KEY, locale);
    } catch {
      // Ignore storage access errors
    }
  }, [locale, currentPage, t.metaTitle, pitchT.metaTitle]);

  const handleChangeLocale = (nextLocale: Locale) => {
    if (nextLocale === locale) return;
    runViewTransition(() => {
      setLocale(nextLocale);
    });
  };

  const navigateToHome = (targetSectionId?: string) => {
    setSectionModal(null);
    if (currentPage !== 'home') {
      runViewTransition(() => {
        setCurrentPage('home');
      });
      if (window.location.hash.toLowerCase().startsWith('#pitch-deck')) {
        window.history.replaceState(null, '', window.location.pathname || '/');
      }
      window.setTimeout(() => {
        if (targetSectionId) {
          smoothScrollTo(targetSectionId);
        } else {
          smoothScrollTo(0, { immediate: true });
        }
      }, 60);
    } else if (targetSectionId) {
      smoothScrollTo(targetSectionId);
    } else {
      smoothScrollTo(0);
    }
  };

  const handleOpenPitchDeck = (sectionId?: string) => {
    setSectionModal(null);
    if (currentPage !== 'pitch-deck') {
      runViewTransition(() => {
        setCurrentPage('pitch-deck');
      });
      window.history.replaceState(null, '', '#pitch-deck');
      window.setTimeout(() => {
        if (sectionId) {
          smoothScrollTo(sectionId);
        } else {
          smoothScrollTo(0, { immediate: true });
        }
      }, 60);
    } else if (sectionId) {
      smoothScrollTo(sectionId);
    } else {
      smoothScrollTo(0);
    }
  };

  const handleSelectNav = (section: NavSection) => {
    setActiveNav(section);
    if (section === 'home') {
      navigateToHome();
    } else if (section === 'wallet') {
      navigateToHome('wallet-section');
    } else if (section === 'security') {
      navigateToHome('security-section');
    } else if (section === 'markets') {
      navigateToHome('features-section');
    } else if (section === 'blog') {
      navigateToHome('resources-section');
    } else {
      runViewTransition(() => {
        setSectionModal(section);
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#060606] text-white overflow-x-clip">
      <ScrollProgressBar />
      <FloatingScrollToTop
        hidden={proposalOpen || apiDocsOpen || sectionModal !== null}
      />

      {currentPage === 'pitch-deck' ? (
        <>
          <Header
            activeNav={activeNav}
            locale={locale}
            t={t.header}
            onChangeLocale={handleChangeLocale}
            onSelectNav={handleSelectNav}
            onOpenApiDocs={() => runViewTransition(() => setApiDocsOpen(true))}
            onOpenProposal={() => runViewTransition(() => setProposalOpen(true))}
          />

          <main>
            <PitchDeckPage
              t={pitchT}
              locale={locale}
              onBackToHome={() => navigateToHome()}
              onOpenProposal={() => runViewTransition(() => setProposalOpen(true))}
              onOpenApiDocs={() => runViewTransition(() => setApiDocsOpen(true))}
            />
          </main>
        </>
      ) : (
        <>
          {/* Above-the-fold Hero + Header + B2B Verticals */}
          <div className="min-h-screen flex flex-col justify-between">
            <Header
              activeNav={activeNav}
              locale={locale}
              t={t.header}
              onChangeLocale={handleChangeLocale}
              onSelectNav={handleSelectNav}
              onOpenApiDocs={() => runViewTransition(() => setApiDocsOpen(true))}
              onOpenProposal={() => runViewTransition(() => setProposalOpen(true))}
            />

        {/* Hero Section — Preserved Visual Structure & Illustration */}
        <main id="home" className="flex-1 flex items-center">
          <div className="w-full max-w-[1140px] mx-auto px-6 lg:px-8 pt-8 pb-6 md:pt-12 md:pb-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-4">
              {/* Left Copy Column */}
              <div className="lg:col-span-5 relative z-10">
                <h1 className="font-display font-medium text-[clamp(2.5rem,4.6vw,3.85rem)] leading-[1.09] tracking-[-0.025em] text-white">
                  <MaskedLine immediate delay={0.04}>
                    {t.hero.line1}
                  </MaskedLine>
                  <MaskedLine immediate delay={0.13}>
                    {t.hero.line2}
                  </MaskedLine>
                  <MaskedLine immediate delay={0.22}>
                    {t.hero.line3Prefix}
                    <span className="text-[#b0f127]">{t.hero.line3Accent}</span>
                  </MaskedLine>
                </h1>

                <ScrollReveal immediate delay={0.28} y={14}>
                  <p className="mt-6 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[395px]">
                    {t.hero.description}
                  </p>
                </ScrollReveal>

                <ScrollReveal immediate delay={0.36} y={14}>
                  <div className="mt-9 flex flex-wrap items-center gap-4">
                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setProposalOpen(true))}
                      className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-9 py-4 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                    >
                      {t.hero.primaryCta}
                    </button>

                    <button
                      type="button"
                      onClick={() => runViewTransition(() => setApiDocsOpen(true))}
                      className="bg-transparent hover:bg-white/[0.04] text-white font-medium text-[14px] px-8 py-4 leading-none border border-[#737373] hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                    >
                      {t.hero.secondaryCta}
                    </button>
                  </div>
                </ScrollReveal>
              </div>

              {/* Right Isometric Artwork — Foto Viva */}
              <div className="lg:col-span-7 flex justify-center lg:justify-end">
                <LivingMedia
                  parallaxDistance={16}
                  tiltMax={3.6}
                  subtleZoom={false}
                  sheen={false}
                  className="w-full max-w-[740px] lg:w-[124%] lg:-mr-20 lg:-my-7 select-none mix-blend-lighten"
                >
                  {!illustrationFailed ? (
                    <img
                      src="/assets/aistudio/Carteira_Isom_trica_com_S_mbolos_Pix_e_USDT_Pretos_bc45b6d7.png"
                      alt="Ilustração isométrica da carteira COINPAG com ícones PIX e USDT"
                      referrerPolicy="no-referrer"
                      onError={() => setIllustrationFailed(true)}
                      className="w-full h-auto block hero-artwork-float"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full aspect-[1467/1072] border border-[#202020] bg-[#0b0b0b] flex flex-col items-center justify-center p-8 text-center">
                      <span className="font-display text-xl font-semibold text-[#b0f127]">
                        COINPAG PIX &amp; USDT
                      </span>
                    </div>
                  )}
                </LivingMedia>
              </div>
            </div>
          </div>
        </main>

        {/* Bottom B2B Verticals Strip */}
        <CompanyLogos t={t.logos} />
      </div>

      {/* Second Section: Segregated KYC USDT Wallets */}
      <WalletFeatureSection t={t.wallet} onOpenProposal={() => setProposalOpen(true)} />

      {/* Third Section: Compliance & Audit Metrics */}
      <SecurityFeatureSection t={t.security} />

      {/* Fourth Section: B2B PIX & USDT Modules Bento */}
      <FeaturesBentoSection
        t={t.bento}
        onOpenProposal={() => setProposalOpen(true)}
        onBrowseFeatures={() => setSectionModal('markets')}
      />

      {/* Fifth Section: Full-width Lime Integration Banner */}
      <CtaBannerSection
        t={t.limeBanner}
        onOpenProposal={() => setProposalOpen(true)}
        onOpenApiDocs={() => setApiDocsOpen(true)}
      />

      {/* Sixth Section: 3-Step Integration Walkthrough */}
      <VideoWalkthroughSection t={t.walkthrough} onOpenProposal={() => setProposalOpen(true)} />

      {/* Seventh Section: Integrated Modules Horizontal Carousel */}
      <IntegrationsCarouselSection
        t={t.integrations}
        onOpenProposal={() => setProposalOpen(true)}
        onOpenApiDocs={() => setApiDocsOpen(true)}
      />

      {/* Eighth Section: B2B Testimonials Vertical Marquee */}
      <TestimonialsSection t={t.testimonials} onOpenProposal={() => setProposalOpen(true)} />

      {/* Ninth Section: Technical Guides & Resources */}
      <LatestResourcesSection
        t={t.resources}
        onBrowseAllArticles={() => setApiDocsOpen(true)}
        onOpenProposal={() => setProposalOpen(true)}
      />

      {/* Tenth Section: Final Conversion Banner */}
      <DownloadBannerSection
        t={t.downloadBanner}
        onOpenProposal={() => setProposalOpen(true)}
        onOpenApiDocs={() => setApiDocsOpen(true)}
      />
        </>
      )}

      {/* Footer Section */}
      <FooterSection
        t={t.footer}
        onSelectNav={handleSelectNav}
        onNavigateHomeSection={(sectionId) => navigateToHome(sectionId)}
        onOpenPitchDeck={handleOpenPitchDeck}
        onOpenApiDocs={() => setApiDocsOpen(true)}
        onOpenProposal={() => setProposalOpen(true)}
      />

      {/* Interactive Modals */}
      <ProposalModal
        open={proposalOpen}
        t={t.modals.proposal}
        onClose={() => setProposalOpen(false)}
      />
      <ApiDocsModal
        open={apiDocsOpen}
        t={t.modals.apiDocs}
        onClose={() => setApiDocsOpen(false)}
        onOpenProposal={() => setProposalOpen(true)}
      />
      <SectionModal
        section={sectionModal}
        t={t.modals.sections}
        onClose={() => {
          setSectionModal(null);
          setActiveNav('home');
        }}
        onOpenProposal={() => setProposalOpen(true)}
      />
    </div>
  );
}
