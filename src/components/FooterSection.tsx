import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { LivingMedia, MaskedLine } from './MotionPrimitives';
import footerPixUsdtImg from '../assets/images/oncoin_footer_pix_usdt_1796775356722.jpg';
import type { NavSection } from './Header';
import type { TranslationContent } from '../i18n/translations';

interface FooterSectionProps {
  t: TranslationContent['footer'];
  onSelectNav: (section: NavSection) => void;
  onNavigateHomeSection: (sectionId: string) => void;
  onOpenPitchDeck: (sectionId?: string) => void;
  onOpenApiDocs: () => void;
  onOpenProposal: () => void;
}

export function FooterSection({
  t,
  onSelectNav,
  onNavigateHomeSection,
  onOpenPitchDeck,
  onOpenApiDocs,
  onOpenProposal,
}: FooterSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  const scrollTo = (id: string) => {
    onNavigateHomeSection(id);
  };

  const mainCol1Actions = [
    () => scrollTo('wallet-section'),
    () => scrollTo('integrations-section'),
    () => scrollTo('features-section'),
    () => scrollTo('features-section'),
    () => scrollTo('features-section'),
    () => scrollTo('security-section'),
  ];

  const mainCol2Actions = [
    () => scrollTo('features-section'),
    onOpenApiDocs,
    () => onSelectNav('about'),
    () => onSelectNav('about'),
    () => onSelectNav('about'),
  ];

  const mainCol3Actions = [
    () => onSelectNav('about'),
    () => onSelectNav('about'),
    onOpenProposal,
  ];

  const utilityActions = [
    () => scrollTo('features-section'),
    onOpenApiDocs,
    () => scrollTo('integrations-section'),
    onOpenApiDocs,
  ];

  const templateActions = [
    () => onSelectNav('home'),
    () => onSelectNav('about'),
    () => scrollTo('security-section'),
    () => onSelectNav('security'),
    () => onSelectNav('security'),
    () => onSelectNav('help'),
  ];

  const investorActions = [
    () => onOpenPitchDeck(),
    () => onOpenPitchDeck('deck-market'),
    () => onOpenPitchDeck('deck-model'),
    () => onOpenPitchDeck('deck-round'),
  ];

  return (
    <footer className="w-full bg-[#060606] text-white overflow-x-clip">
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8 pt-16 pb-16 md:pt-20 md:pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Bright Lime Promo Card with Preserved Isometric Artwork */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#b0f127] text-[#060606] overflow-hidden relative min-h-[455px] sm:min-h-[475px] flex flex-col justify-between max-w-[400px] mx-auto lg:mx-0">
              <div className="p-8 sm:p-10 pb-0 relative z-10">
                <h2 className="font-display text-[26px] sm:text-[29px] font-medium tracking-[-0.02em] leading-[1.15] text-[#060606]">
                  <MaskedLine delay={0}>{t.cardTitle}</MaskedLine>
                </h2>
                <p className="mt-3 text-[13.5px] leading-[1.65] text-[#1f2908] max-w-[265px]">
                  {t.cardDescription}
                </p>
                <div className="mt-6">
                  <button
                    type="button"
                    onClick={onOpenProposal}
                    className="bg-[#060606] hover:bg-[#1a1a1a] active:bg-black text-[#b0f127] font-medium text-[13.5px] px-7 py-3.5 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606]"
                  >
                    {t.cardCta}
                  </button>
                </div>
              </div>

              <LivingMedia
                parallaxDistance={10}
                tiltMax={2.5}
                subtleZoom={false}
                sheen={false}
                className="w-full mt-2 select-none flex justify-end"
              >
                {!imageFailed ? (
                  <img
                    src={footerPixUsdtImg}
                    alt="Isometric COINPAG PIX and USDT portfolio artwork"
                    referrerPolicy="no-referrer"
                    onError={() => setImageFailed(true)}
                    className="w-full h-auto block"
                    draggable={false}
                  />
                ) : (
                  <div className="w-full h-44 bg-[#9fda21]/40" />
                )}
              </LivingMedia>
            </div>
          </div>

          {/* Right Navigation Directory */}
          <div className="lg:col-span-7 lg:pt-2">
            <div>
              <h3 className="font-display text-[15px] font-semibold text-white mb-6">
                {t.mainPagesTitle}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-3.5 text-[13.5px]">
                <ul className="space-y-3.5">
                  {t.mainCol1.map((label, idx) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={mainCol1Actions[idx]}
                        className="text-[#9e9e9e] hover:text-white transition-colors duration-150 text-left cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-3.5">
                  {t.mainCol2.map((label, idx) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={mainCol2Actions[idx]}
                        className="text-[#9e9e9e] hover:text-white transition-colors duration-150 text-left cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>

                <ul className="space-y-3.5 col-span-2 sm:col-span-1">
                  {t.mainCol3.map((label, idx) => {
                    const isAccent = idx === t.mainCol3.length - 1;
                    return (
                      <li key={label}>
                        <button
                          type="button"
                          onClick={mainCol3Actions[idx]}
                          className={`inline-flex items-center gap-2 transition-colors duration-150 text-left cursor-pointer ${
                            isAccent
                              ? 'text-white font-medium hover:text-[#b0f127] group'
                              : 'text-[#9e9e9e] hover:text-white'
                          }`}
                        >
                          <span>{label}</span>
                          {isAccent && (
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#b0f127] transition-transform duration-150 group-hover:translate-x-1"
                              strokeWidth={2}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>

            <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 gap-x-8 gap-y-10 text-[13.5px]">
              <div>
                <h3 className="font-display text-[15px] font-semibold text-white mb-6">
                  {t.utilityPagesTitle}
                </h3>
                <ul className="space-y-3.5">
                  {t.utilityCol.map((label, idx) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={utilityActions[idx]}
                        className="text-[#9e9e9e] hover:text-white transition-colors duration-150 text-left cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="font-display text-[15px] font-semibold text-white mb-6">
                  {t.templatePagesTitle}
                </h3>
                <ul className="space-y-3.5">
                  {t.templateCol.map((label, idx) => (
                    <li key={label}>
                      <button
                        type="button"
                        onClick={templateActions[idx]}
                        className="text-[#9e9e9e] hover:text-white transition-colors duration-150 text-left cursor-pointer"
                      >
                        {label}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="col-span-2 sm:col-span-1">
                <h3 className="font-display text-[15px] font-semibold text-white mb-6">
                  {t.investorsTitle}
                </h3>
                <ul className="space-y-3.5">
                  {t.investorsCol.map((label, idx) => {
                    const isPitchDeck = idx === 0;
                    return (
                      <li key={label}>
                        <button
                          type="button"
                          onClick={investorActions[idx]}
                          className={`inline-flex items-center gap-2 transition-colors duration-150 text-left cursor-pointer ${
                            isPitchDeck
                              ? 'text-white font-medium hover:text-[#b0f127] group'
                              : 'text-[#9e9e9e] hover:text-white'
                          }`}
                        >
                          <span>{label}</span>
                          {isPitchDeck && (
                            <ArrowRight
                              className="w-3.5 h-3.5 text-[#b0f127] transition-transform duration-150 group-hover:translate-x-1"
                              strokeWidth={2}
                            />
                          )}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar — COINPAG Logo */}
      <div className="border-t border-[#1e1e1e]">
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8 py-7 flex flex-col md:flex-row items-center justify-between gap-5">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              onSelectNav('home');
            }}
            className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
            aria-label="COINPAG Home"
          >
            <img
              src="/assets/aistudio/Logo_COINPAG_em_Neon_Lime_058869d5.png"
              alt="COINPAG"
              referrerPolicy="no-referrer"
              draggable={false}
              className="h-[56px] sm:h-[66px] w-auto object-contain block mix-blend-lighten select-none -ml-3"
            />
          </a>

          <p className="text-[13px] text-[#9e9e9e] text-center">
            {t.copyrightPrefix}
            <button
              type="button"
              onClick={onOpenProposal}
              className="text-[#b0f127] underline underline-offset-4 hover:text-[#c8ff4d] transition-colors cursor-pointer"
            >
              {t.copyrightLink1}
            </button>
            {t.copyrightMid}
            <button
              type="button"
              onClick={onOpenApiDocs}
              className="text-[#b0f127] underline underline-offset-4 hover:text-[#c8ff4d] transition-colors cursor-pointer"
            >
              {t.copyrightLink2}
            </button>
          </p>

          <div className="flex items-center gap-4 text-white">
            <button
              type="button"
              onClick={() => onSelectNav('contact')}
              aria-label="Facebook"
              className="p-1 hover:text-[#b0f127] transition-colors duration-150 cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M14 13.5H16.5L17.5 9.5H14V7.5C14 6.47 14 5.5 16 5.5H17.5V2.14C17.174 2.097 15.943 2 14.643 2C11.928 2 10 3.657 10 6.7V9.5H7V13.5H10V22H14V13.5Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('contact')}
              aria-label="Twitter"
              className="p-1 hover:text-[#b0f127] transition-colors duration-150 cursor-pointer"
            >
              <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M22.162 5.656C21.398 5.995 20.589 6.218 19.76 6.316C20.634 5.793 21.288 4.969 21.6 4C20.779 4.487 19.881 4.83 18.944 5.015C18.315 4.342 17.48 3.895 16.571 3.744C15.662 3.594 14.728 3.749 13.915 4.184C13.103 4.619 12.456 5.311 12.077 6.15C11.698 6.99 11.608 7.93 11.821 8.826C10.155 8.742 8.525 8.31 7.038 7.556C5.55 6.803 4.238 5.745 3.186 4.451C2.821 5.079 2.63 5.792 2.631 6.519C2.631 7.946 3.357 9.206 4.462 9.944C3.797 9.923 3.146 9.744 2.565 9.42V9.471C2.565 10.42 2.893 11.341 3.494 12.075C4.095 12.809 4.931 13.312 5.861 13.499C5.244 13.667 4.597 13.692 3.969 13.571C4.231 14.388 4.743 15.103 5.432 15.615C6.121 16.128 6.953 16.413 7.812 16.43C6.332 17.592 4.504 18.223 2.622 18.22C2.288 18.22 1.954 18.2 1.622 18.16C3.524 19.383 5.737 20.032 7.997 20.029C15.649 20.029 19.833 13.691 19.833 8.193C19.833 8.013 19.828 7.833 19.82 7.655C20.634 7.066 21.337 6.337 21.894 5.503L22.162 5.656Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('contact')}
              aria-label="LinkedIn"
              className="p-1 hover:text-[#b0f127] transition-colors duration-150 cursor-pointer"
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M6.94 5C6.93974 5.53042 6.72877 6.03903 6.35351 6.41391C5.97825 6.7888 5.46942 6.99926 4.939 6.999C4.40858 6.99874 3.89997 6.78777 3.52509 6.41251C3.1502 6.03725 2.93974 5.52842 2.94 4.998C2.94026 4.46758 3.15123 3.95897 3.52649 3.58409C3.90175 3.2092 4.41058 2.99874 4.941 2.999C5.47142 2.99926 5.98003 3.21023 6.35491 3.58549C6.7298 3.96075 6.94026 4.46958 6.94 5ZM7 8.48H3V21H7V8.48ZM13.32 8.48H9.34V21H13.28V14.43C13.28 10.77 18.05 10.43 18.05 14.43V21H22V13.07C22 6.9 14.94 7.13 13.28 10.16L13.32 8.48Z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => onSelectNav('contact')}
              aria-label="YouTube"
              className="p-1 hover:text-[#b0f127] transition-colors duration-150 cursor-pointer"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M23.498 6.186C23.222 5.154 22.408 4.34 21.376 4.064C19.505 3.562 12 3.562 12 3.562C12 3.562 4.495 3.562 2.624 4.064C1.592 4.34 0.778 5.154 0.502 6.186C0 8.057 0 11.96 0 11.96C0 11.96 0 15.863 0.502 17.734C0.778 18.766 1.592 19.58 2.624 19.856C4.495 20.358 12 20.358 12 20.358C12 20.358 19.505 20.358 21.376 19.856C22.408 19.58 23.222 18.766 23.498 17.734C24 15.863 24 11.96 24 11.96C24 11.96 24 8.057 23.498 6.186ZM9.545 15.568V8.352L15.818 11.96L9.545 15.568Z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
