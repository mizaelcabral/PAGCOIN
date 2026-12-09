import { ArrowRight, Search, Menu } from 'lucide-react';
import { MaskedLine, ScrollParallax, ScrollReveal } from './MotionPrimitives';
import { PixIcon, UsdtIcon } from './CurrencyIcons';
import type { TranslationContent } from '../i18n/translations';

interface FeaturesBentoSectionProps {
  t: TranslationContent['bento'];
  onOpenProposal: () => void;
  onBrowseFeatures: () => void;
}

export function FeaturesBentoSection({
  t,
  onOpenProposal,
  onBrowseFeatures,
}: FeaturesBentoSectionProps) {
  return (
    <section
      id="features-section"
      aria-labelledby="features-bento-heading"
      className="w-full bg-[#060606] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        {/* Top Row: Display Heading + Two Sharp Action Buttons */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-7 mb-10 lg:mb-12">
          <h2
            id="features-bento-heading"
            className="font-display font-medium text-[clamp(1.85rem,7.8vw,2.15rem)] sm:text-[clamp(2.15rem,3.8vw,3.15rem)] leading-[1.15] sm:leading-[1.12] tracking-[-0.025em] text-white"
          >
            {/* Mobile: unified 3-line flow with even line spacing */}
            <span className="block sm:hidden max-w-[19ch]">
              <MaskedLine delay={0}>
                {t.line1Prefix}
                <span className="text-[#b0f127]">
                  {t.line1Accent} {t.line2Accent}
                </span>
                {t.line2Suffix}
              </MaskedLine>
            </span>

            {/* Desktop/Tablet: preserved 2-line masked headline */}
            <span className="hidden sm:block">
              <MaskedLine delay={0}>
                {t.line1Prefix}
                <span className="text-[#b0f127]">{t.line1Accent}</span>
              </MaskedLine>
              <MaskedLine delay={0.1}>
                <span className="text-[#b0f127]">{t.line2Accent}</span>
                {t.line2Suffix}
              </MaskedLine>
            </span>
          </h2>

          <ScrollReveal
            delay={0.14}
            y={14}
            className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 w-full sm:w-auto shrink-0"
          >
            <button
              type="button"
              onClick={onOpenProposal}
              className="w-full sm:w-auto text-center bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-8 py-4 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              {t.primaryCta}
            </button>
            <button
              type="button"
              onClick={onBrowseFeatures}
              className="w-full sm:w-auto text-center bg-transparent hover:bg-white/[0.04] text-white font-medium text-[14px] px-7 py-4 leading-none border border-[#737373] hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
            >
              {t.secondaryCta}
            </button>
          </ScrollReveal>
        </div>

        {/* Unified Asymmetric 3-Column Bento Grid Container */}
        <div className="rounded-2xl border border-[#1f1f1f] bg-[#060606] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {/* Card 1 (Wide 2-col): PIX & USDT in one API */}
            <div className="md:col-span-2 lg:col-span-2 relative overflow-hidden border-b border-[#1f1f1f] lg:border-r min-h-[300px] sm:min-h-[320px] p-8 sm:p-10 flex flex-col justify-between">
              <div className="relative z-10 max-w-[275px]">
                <h3 className="font-display text-[21px] sm:text-[22px] font-medium text-white tracking-[-0.015em]">
                  {t.cards.wide.title}
                </h3>
                <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                  {t.cards.wide.body}
                </p>
                <button
                  type="button"
                  onClick={onBrowseFeatures}
                  className="mt-6 inline-flex items-center gap-2 text-[13.5px] font-medium text-white hover:text-[#b0f127] transition-colors duration-150 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
                >
                  <span>{t.learnMore}</span>
                  <ArrowRight
                    className="w-4 h-4 text-[#b0f127] transition-transform duration-150 group-hover:translate-x-1"
                    strokeWidth={2}
                  />
                </button>
              </div>

              {/* Tilted Isometric iPhone Screen Preserved — Scrollytelling parallax */}
              <ScrollParallax
                offsetY={16}
                ariaHidden={true}
                className="pointer-events-none select-none mt-8 sm:mt-0 sm:absolute sm:right-[-18px] md:right-[-8px] sm:bottom-[-52px] w-[300px] sm:w-[360px] mx-auto sm:mx-0"
              >
                <div
                  className="rounded-[34px] p-[3px] bg-gradient-to-tr from-[#2e2e2e] via-[#5c5c5c] to-[#3a3a3a] shadow-[-16px_22px_40px_rgba(0,0,0,0.9)]"
                  style={{
                    transform: 'perspective(1000px) rotateX(42deg) rotateY(10deg) rotateZ(-33deg)',
                    transformOrigin: 'center center',
                  }}
                >
                  <div className="absolute -left-[4px] top-[76px] w-[3px] h-7 bg-[#4d4d4d] rounded-l" />
                  <div className="absolute -left-[4px] top-[112px] w-[3px] h-11 bg-[#4d4d4d] rounded-l" />

                  <div className="rounded-[31px] bg-[#050505] p-[7px] border-l-[3px] border-b-[4px] border-[#1f1f1f]">
                    <div className="rounded-[25px] bg-[#070707] px-4 pt-2.5 pb-5 overflow-hidden">
                      <div className="flex items-center justify-between text-[9px] font-semibold text-white">
                        <span className="tabular-nums">9:41</span>
                        <div className="w-[62px] h-[16px] rounded-full bg-black border border-[#181818]" />
                        <div className="flex items-center gap-1">
                          <span className="inline-block w-2.5 h-1.5 border border-white/70 rounded-[1px] bg-white/90" />
                        </div>
                      </div>

                      <div className="mt-3 flex items-center justify-between text-[#d0d0d0]">
                        <Search className="w-3 h-3" strokeWidth={1.8} />
                        <span className="text-[9.5px] font-medium text-white">{t.phoneHeader}</span>
                        <Menu className="w-3.5 h-3.5" strokeWidth={1.8} />
                      </div>

                      <div className="mt-3.5 flex items-end justify-between">
                        <div>
                          <div className="text-[8px] text-[#8a8a8a]">{t.totalVolume}</div>
                          <div className="font-display text-[20px] font-semibold text-white tracking-tight leading-none mt-1 tabular-nums">
                            R$ 284.910,40
                          </div>
                        </div>
                        <div className="text-[8.5px] text-[#b0f127] tabular-nums">(↑ 12.4%)</div>
                      </div>

                      <div className="mt-3 relative h-[68px]">
                        <svg viewBox="0 0 220 68" className="w-full h-full overflow-visible">
                          {[16, 36, 56].map((y) => (
                            <line
                              key={y}
                              x1="0"
                              y1={y}
                              x2="220"
                              y2={y}
                              stroke="#1c1c1c"
                              strokeWidth="0.7"
                              strokeDasharray="2 3"
                            />
                          ))}
                          <polyline
                            fill="none"
                            stroke="#b0f127"
                            strokeWidth="1.2"
                            points="0,62 18,48 34,52 54,36 74,44 96,28 114,34 134,18 158,32 184,12 204,16 220,4"
                          />
                          <circle cx="134" cy="18" r="2.6" fill="#b0f127" />
                        </svg>
                        <div className="absolute left-[56%] top-[6%] -translate-x-1/2 bg-white text-[#060606] font-display font-bold text-[8px] px-2 py-0.5 rounded-full shadow tabular-nums">
                          2,214 USDT
                        </div>
                      </div>

                      <div className="mt-3 pt-2 border-t border-[#161616]">
                        <div className="text-[8.5px] font-medium text-white mb-2">
                          {t.currentAssets}
                        </div>
                        <div className="space-y-1.5">
                          <div className="flex items-center justify-between text-[8.5px] bg-[#0c0c0c] border border-[#181818] rounded-md px-2 py-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="w-4 h-4 rounded-full border border-[#3a3a3a] flex items-center justify-center text-white">
                                <UsdtIcon size={9} />
                              </span>
                              <div>
                                <div className="text-white font-medium leading-none">BRL → USDT</div>
                                <div className="text-[6.5px] text-[#777] mt-0.5">op_8F2A</div>
                              </div>
                            </div>
                            <div className="text-right tabular-nums">
                              <div className="text-white font-medium leading-none">2,214.18 USDT</div>
                              <div className="text-[6.5px] text-[#b0f127] mt-0.5">1.8s · OK</div>
                            </div>
                          </div>

                          <div className="flex items-center justify-between text-[8.5px] bg-[#0c0c0c] border border-[#181818] rounded-md px-2 py-1.5">
                            <div className="flex items-center gap-1.5">
                              <span className="w-4 h-4 rounded-full border border-[#3a3a3a] flex items-center justify-center text-white">
                                <PixIcon size={9} />
                              </span>
                              <div>
                                <div className="text-white font-medium leading-none">Split #20931</div>
                                <div className="text-[6.5px] text-[#777] mt-0.5">3 wallets</div>
                              </div>
                            </div>
                            <div className="text-right tabular-nums">
                              <div className="text-white font-medium leading-none">R$ 1.249,90</div>
                              <div className="text-[6.5px] text-[#b0f127] mt-0.5">200 OK</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollParallax>
            </div>

            {/* Card 2 (Top-Right): KYC Wallets */}
            <div className="border-b border-[#1f1f1f] p-8 sm:p-10 min-h-[290px] sm:min-h-[320px] flex flex-col items-center justify-center text-center transition-colors duration-150 hover:bg-white/[0.015]">
              <div
                className="w-16 h-16 rounded-full bg-[#121212] flex items-center justify-center mb-6 shrink-0"
                aria-hidden="true"
              >
                <svg width="46" height="46" viewBox="0 0 56 56" fill="none">
                  <path
                    d="M11 20L24 12L46 24L33 32L11 20Z"
                    fill="#141414"
                    stroke="#FFFFFF"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 23L34 36V29L10 16V23Z"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="1.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M10 22L36 36V48L10 34V22Z"
                    fill="#b0f127"
                    stroke="#060606"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M36 36L45 31V43L36 48V36Z"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M28 34L42 26.5V34.5L28 42V34Z"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <circle cx="33.5" cy="35.5" r="2.2" fill="#060606" />
                </svg>
              </div>
              <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                {t.cards.wallet.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e] max-w-[245px]">
                {t.cards.wallet.body}
              </p>
            </div>

            {/* Card 3 (Bottom-Left): Split & Settlement */}
            <div className="border-b md:border-b-0 md:border-r border-[#1f1f1f] p-8 sm:p-10 min-h-[275px] flex flex-col items-center justify-center text-center transition-colors duration-150 hover:bg-white/[0.015]">
              <div
                className="w-16 h-16 rounded-full bg-[#121212] flex items-center justify-center mb-6 shrink-0"
                aria-hidden="true"
              >
                <svg width="46" height="46" viewBox="0 0 56 56" fill="none">
                  <path
                    d="M19 8L30 22L25 20V37L14 31V14L9 11.5L19 8Z"
                    fill="#b0f127"
                    stroke="#060606"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M25 20L28.5 18V35L25 37V20Z"
                    fill="#6e9915"
                    stroke="#060606"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M37 48L26 34L31 36V19L42 25V42L47 44.5L37 48Z"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M31 19L27.5 21V35L31 36V19Z"
                    fill="#C9C9C9"
                    stroke="#060606"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>
              <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                {t.cards.split.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e] max-w-[255px]">
                {t.cards.split.body}
              </p>
            </div>

            {/* Card 4 (Bottom-Middle): Webhooks & Reconciliation */}
            <div className="border-b lg:border-b-0 lg:border-r border-[#1f1f1f] p-8 sm:p-10 min-h-[275px] flex flex-col items-center justify-center text-center transition-colors duration-150 hover:bg-white/[0.015]">
              <div
                className="w-16 h-16 rounded-full bg-[#121212] flex items-center justify-center mb-6 shrink-0"
                aria-hidden="true"
              >
                <svg width="48" height="48" viewBox="0 0 58 56" fill="none">
                  <ellipse cx="20" cy="27" rx="11" ry="7" fill="#b0f127" stroke="#060606" strokeWidth="1.4" />
                  <ellipse cx="20" cy="24" rx="11" ry="7" fill="#FFFFFF" stroke="#060606" strokeWidth="1.4" />
                  {/* Isometric PIX emblem on left coin */}
                  <g transform="translate(20 24) scale(1, 0.62) rotate(45)">
                    <rect x="-4.4" y="-4.4" width="3.7" height="3.7" rx="0.9" fill="#060606" />
                    <rect x="0.7" y="-4.4" width="3.7" height="3.7" rx="0.9" fill="#060606" />
                    <rect x="-4.4" y="0.7" width="3.7" height="3.7" rx="0.9" fill="#060606" />
                    <rect x="0.7" y="0.7" width="3.7" height="3.7" rx="0.9" fill="#060606" />
                  </g>
                  <ellipse cx="35" cy="36" rx="12" ry="7.2" fill="#b0f127" stroke="#060606" strokeWidth="1.4" />
                  <ellipse cx="35" cy="32.5" rx="12" ry="7.2" fill="#b0f127" stroke="#060606" strokeWidth="1.4" />
                  <ellipse cx="35" cy="29" rx="12" ry="7.2" fill="#b0f127" stroke="#060606" strokeWidth="1.4" />
                  <ellipse cx="35" cy="25.5" rx="12" ry="7.2" fill="#FFFFFF" stroke="#060606" strokeWidth="1.4" />
                  {/* Isometric USDT Tether symbol on stacked coin */}
                  <g transform="translate(35 25.5) scale(1, 0.62)">
                    <rect x="-5.2" y="-5.4" width="10.4" height="2.2" rx="0.4" fill="#060606" />
                    <rect x="-1.3" y="-3.6" width="2.6" height="9.4" rx="0.4" fill="#060606" />
                    <path
                      d="M-2 -1C-4.6 -0.7 -6.4 0.1 -6.4 1.2C-6.4 2.4 -3.5 3.3 0 3.3C3.5 3.3 6.4 2.4 6.4 1.2C6.4 0.1 4.6 -0.7 2 -1"
                      stroke="#060606"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                </svg>
              </div>
              <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                {t.cards.webhooks.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e] max-w-[255px]">
                {t.cards.webhooks.body}
              </p>
            </div>

            {/* Card 5 (Bottom-Right): Dashboard, Queues & APIs */}
            <div className="p-8 sm:p-10 min-h-[275px] flex flex-col items-center justify-center text-center transition-colors duration-150 hover:bg-white/[0.015]">
              <div
                className="w-16 h-16 rounded-full bg-[#121212] flex items-center justify-center mb-6 shrink-0"
                aria-hidden="true"
              >
                <svg width="46" height="46" viewBox="0 0 56 56" fill="none">
                  <polygon points="10,33 17,29 22,32 15,36" fill="#FFFFFF" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="10,33 15,36 15,45 10,42" fill="#D9D9D9" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="15,36 22,32 22,41 15,45" fill="#FFFFFF" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="21,23 28,19 33,22 26,26" fill="#FFFFFF" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="21,23 26,26 26,45 21,42" fill="#D9D9D9" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="26,26 33,22 33,41 26,45" fill="#FFFFFF" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="32,14 39,10 44,13 37,17" fill="#b0f127" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="32,14 37,17 37,45 32,42" fill="#82b817" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                  <polygon points="37,17 44,13 44,41 37,45" fill="#b0f127" stroke="#060606" strokeWidth="1.3" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                {t.cards.analytics.title}
              </h3>
              <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e] max-w-[255px]">
                {t.cards.analytics.body}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
