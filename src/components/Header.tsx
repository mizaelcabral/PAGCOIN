import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { EDITORIAL_EASE } from './MotionPrimitives';
import type { Locale, TranslationContent } from '../i18n/translations';

export type NavSection =
  | 'home'
  | 'about'
  | 'blog'
  | 'contact'
  | 'markets'
  | 'security'
  | 'wallet'
  | 'help';

interface HeaderProps {
  activeNav: NavSection;
  locale: Locale;
  t: TranslationContent['header'];
  onChangeLocale: (locale: Locale) => void;
  onSelectNav: (section: NavSection) => void;
  onOpenApiDocs: () => void;
  onOpenProposal: () => void;
}

const LOCALES: { code: Locale; label: string }[] = [
  { code: 'pt', label: 'PT' },
  { code: 'en', label: 'EN' },
  { code: 'es', label: 'ES' },
];

export function Header({
  activeNav,
  locale,
  t,
  onChangeLocale,
  onSelectNav,
  onOpenApiDocs,
  onOpenProposal,
}: HeaderProps) {
  const [pagesOpen, setPagesOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const pagesMenu: {
    label: string;
    action: 'markets' | 'security' | 'wallet' | 'pricing' | 'help';
  }[] = [
    { label: t.pagesMenu.markets, action: 'markets' },
    { label: t.pagesMenu.wallet, action: 'wallet' },
    { label: t.pagesMenu.security, action: 'security' },
    { label: t.pagesMenu.pricing, action: 'pricing' },
    { label: t.pagesMenu.help, action: 'help' },
  ];

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setPagesOpen(false);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setPagesOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handlePageChoice = (action: (typeof pagesMenu)[number]['action']) => {
    setPagesOpen(false);
    setMobileOpen(false);
    if (action === 'pricing') {
      onOpenApiDocs();
    } else {
      onSelectNav(action);
    }
  };

  return (
    <header className="w-full bg-[#060606] relative z-30">
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8 h-[88px] flex items-center justify-between gap-8">
        {/* Brand Zone — PAGCOIN Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            onSelectNav('home');
          }}
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
          aria-label="PAGCOIN Home"
        >
          <img
            src="/assets/aistudio/Logo_neon_PAGCOIN_em_preto_d2ea8969.png"
            alt="PAGCOIN"
            referrerPolicy="no-referrer"
            draggable={false}
            className="h-[60px] sm:h-[74px] w-auto object-contain block mix-blend-lighten select-none -ml-3"
          />
        </a>

        {/* Desktop Nav + Language Switcher + Primary CTA */}
        <div className="hidden lg:flex items-center gap-7">
          <nav aria-label="Main navigation" className="flex items-center gap-7 text-[14px]">
            <button
              type="button"
              onClick={() => onSelectNav('home')}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127] ${
                activeNav === 'home' ? 'text-white font-medium' : 'text-[#b5b5b5] hover:text-white'
              }`}
            >
              {t.home}
            </button>

            <button
              type="button"
              onClick={() => onSelectNav('about')}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127] ${
                activeNav === 'about' ? 'text-white font-medium' : 'text-[#b5b5b5] hover:text-white'
              }`}
            >
              {t.about}
            </button>

            <button
              type="button"
              onClick={() => onSelectNav('blog')}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127] ${
                activeNav === 'blog' ? 'text-white font-medium' : 'text-[#b5b5b5] hover:text-white'
              }`}
            >
              {t.blog}
            </button>

            {/* Modules Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setPagesOpen((prev) => !prev)}
                aria-expanded={pagesOpen}
                aria-haspopup="menu"
                className={`inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127] ${
                  pagesOpen || ['markets', 'security', 'wallet', 'help'].includes(activeNav)
                    ? 'text-white font-medium'
                    : 'text-[#b5b5b5] hover:text-white'
                }`}
              >
                <span>{t.pages}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-150 ${
                    pagesOpen ? 'rotate-180 text-[#b0f127]' : ''
                  }`}
                  strokeWidth={1.75}
                />
              </button>

              <AnimatePresence>
                {pagesOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, y: 6, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: EDITORIAL_EASE }}
                    className="absolute right-0 top-full mt-3 w-48 bg-[#0e0e0e] border border-[#242424] py-1.5 shadow-2xl z-50"
                  >
                    {pagesMenu.map((item) => (
                      <button
                        key={item.action}
                        type="button"
                        role="menuitem"
                        onClick={() => handlePageChoice(item.action)}
                        className="w-full text-left px-4 py-2.5 text-[13px] text-[#c8c8c8] hover:text-white hover:bg-white/[0.04] transition-colors duration-150 flex items-center justify-between cursor-pointer"
                      >
                        <span>{item.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() => onSelectNav('contact')}
              className={`transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127] ${
                activeNav === 'contact' ? 'text-white font-medium' : 'text-[#b5b5b5] hover:text-white'
              }`}
            >
              {t.contact}
            </button>

            {/* Compact Trilingual Selector (PT / EN / ES) */}
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center gap-1.5 text-[12.5px] tracking-wide whitespace-nowrap shrink-0"
            >
              {LOCALES.map((item, idx) => (
                <span key={item.code} className="inline-flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => onChangeLocale(item.code)}
                    aria-pressed={locale === item.code}
                    className={`relative py-0.5 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127] ${
                      locale === item.code
                        ? 'text-[#b0f127] font-semibold'
                        : 'text-[#7f7f7f] hover:text-white'
                    }`}
                  >
                    {item.label}
                    {locale === item.code && (
                      <motion.span
                        layoutId="locale-underline"
                        transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                        className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#b0f127]"
                      />
                    )}
                  </button>
                  {idx < LOCALES.length - 1 && (
                    <span className="text-[#363636]" aria-hidden="true">
                      /
                    </span>
                  )}
                </span>
              ))}
            </div>
          </nav>

          <button
            type="button"
            onClick={onOpenProposal}
            className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[13.5px] px-5 py-2.5 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cta}
          </button>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-3.5">
          <div role="group" aria-label="Language" className="inline-flex items-center gap-1.5 text-[12px]">
            {LOCALES.map((item, idx) => (
              <span key={item.code} className="inline-flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onChangeLocale(item.code)}
                  aria-pressed={locale === item.code}
                  className={`cursor-pointer ${
                    locale === item.code ? 'text-[#b0f127] font-semibold' : 'text-[#8a8a8a]'
                  }`}
                >
                  {item.label}
                </button>
                {idx < LOCALES.length - 1 && (
                  <span className="text-[#363636]" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="p-2 text-white hover:text-[#b0f127] transition-colors cursor-pointer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#0c0c0c] border-t border-b border-[#1f1f1f] px-6 py-5">
          <nav className="flex flex-col gap-3.5 text-[15px]">
            <button
              type="button"
              onClick={() => {
                onSelectNav('home');
                setMobileOpen(false);
              }}
              className="text-left py-1 text-white font-medium cursor-pointer"
            >
              {t.home}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectNav('about');
                setMobileOpen(false);
              }}
              className="text-left py-1 text-[#b5b5b5] hover:text-white cursor-pointer"
            >
              {t.about}
            </button>
            <button
              type="button"
              onClick={() => {
                onSelectNav('blog');
                setMobileOpen(false);
              }}
              className="text-left py-1 text-[#b5b5b5] hover:text-white cursor-pointer"
            >
              {t.blog}
            </button>
            <div className="border-t border-[#1e1e1e] pt-3 pb-1">
              <div className="text-[12px] text-[#7a7a7a] mb-2">{t.pages}</div>
              <div className="grid grid-cols-2 gap-2">
                {pagesMenu.map((item) => (
                  <button
                    key={item.action}
                    type="button"
                    onClick={() => handlePageChoice(item.action)}
                    className="text-left py-1 text-[14px] text-[#b5b5b5] hover:text-white cursor-pointer"
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onSelectNav('contact');
                setMobileOpen(false);
              }}
              className="text-left py-1 text-[#b5b5b5] hover:text-white cursor-pointer"
            >
              {t.contact}
            </button>
            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenProposal();
              }}
              className="mt-2 bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-medium text-[14px] px-5 py-3 text-center transition-colors cursor-pointer"
            >
              {t.cta}
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
