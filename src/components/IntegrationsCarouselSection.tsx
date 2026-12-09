import { useState, useRef, type PointerEvent } from 'react';
import { ArrowRight, ArrowLeft, Search, Menu } from 'lucide-react';
import { MaskedLine, ScrollReveal } from './MotionPrimitives';
import { PixIcon, UsdtIcon } from './CurrencyIcons';
import type { TranslationContent } from '../i18n/translations';

interface IntegrationsCarouselSectionProps {
  t: TranslationContent['integrations'];
  onOpenProposal: () => void;
  onOpenApiDocs: () => void;
}

function CryptoGlyph({ id }: { id: string }) {
  switch (id) {
    case 'ethereum':
    case 'litecoin':
    case 'cardano':
      return <PixIcon size={18} />;
    default:
      return <UsdtIcon size={19} />;
  }
}

const CARD_WIDTH = 296;
const CARD_GAP = 32;
const STEP_PX = CARD_WIDTH + CARD_GAP;

export function IntegrationsCarouselSection({
  t,
  onOpenProposal,
  onOpenApiDocs,
}: IntegrationsCarouselSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffset, setDragOffset] = useState(0);
  const dragStartX = useRef<number | null>(null);

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % t.cards.length);
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + t.cards.length) % t.cards.length);
  };

  const handlePointerDown = (e: PointerEvent<HTMLDivElement>) => {
    if ((e.target as HTMLElement).closest('button')) return;
    dragStartX.current = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (dragStartX.current === null) return;
    const delta = e.clientX - dragStartX.current;
    setDragOffset(delta);
  };

  const handlePointerUp = () => {
    if (dragStartX.current === null) return;
    if (dragOffset < -50) {
      handleNext();
    } else if (dragOffset > 50) {
      handlePrev();
    }
    dragStartX.current = null;
    setDragOffset(0);
  };

  return (
    <section
      id="integrations-section"
      aria-labelledby="integrations-heading"
      className="w-full bg-[#141414] pt-24 md:pt-28 pb-0 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-end gap-14 lg:gap-6">
          {/* Left Copy Column */}
          <div className="lg:col-span-5 pb-4 lg:pb-20">
            <h2
              id="integrations-heading"
              className="font-display font-medium text-[clamp(1.75rem,2.85vw,2.35rem)] leading-[1.15] tracking-[-0.025em]"
            >
              <MaskedLine delay={0} className="text-white md:whitespace-nowrap">
                {t.line1}
              </MaskedLine>
              <MaskedLine delay={0.09} className="text-white md:whitespace-nowrap">
                {t.line2}
              </MaskedLine>
              <MaskedLine delay={0.18} className="text-[#b0f127] md:whitespace-nowrap">
                {t.line3Accent}
              </MaskedLine>
            </h2>

            <ScrollReveal delay={0.2}>
              <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[405px]">
                {t.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.28} y={14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenProposal}
                  className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-8 py-4 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {t.primaryCta}
                </button>

                <button
                  type="button"
                  onClick={onOpenApiDocs}
                  className="bg-transparent hover:bg-white/[0.04] text-white font-medium text-[14px] px-7 py-4 leading-none border border-[#737373] hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                >
                  {t.secondaryCta}
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Column: Wireframe iPhone Frame + Working Horizontal Module Carousel */}
          <div className="lg:col-span-7 relative">
            <div className="relative lg:ml-8">
              <div className="relative w-[332px] h-[448px] rounded-t-[48px] border-t border-x border-[#9a9a9a]/80 bg-[#141414]">
                <div
                  className="absolute -left-[4px] top-[108px] w-[4px] h-[22px] rounded-l bg-white"
                  aria-hidden="true"
                />
                <div
                  className="absolute -left-[3px] top-[148px] w-[3px] h-[42px] rounded-l border-y border-l border-[#8f8f8f]/80 bg-[#141414]"
                  aria-hidden="true"
                />
                <div
                  className="absolute -left-[3px] top-[202px] w-[3px] h-[42px] rounded-l border-y border-l border-[#8f8f8f]/80 bg-[#141414]"
                  aria-hidden="true"
                />
                <div
                  className="absolute -right-[3px] top-[168px] w-[3px] h-[64px] rounded-r border-y border-r border-[#8f8f8f]/80 bg-[#141414]"
                  aria-hidden="true"
                />

                <div className="pt-5 px-7 flex items-center justify-between text-[11px] font-semibold text-white">
                  <span className="tabular-nums">9:41</span>
                  <div className="w-[82px] h-[22px] rounded-full border border-[#8e8e8e]/85 flex items-center justify-end pr-2">
                    <span className="w-3 h-3 rounded-full bg-white" />
                  </div>
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <svg width="13" height="9" viewBox="0 0 13 9" fill="currentColor">
                      <rect x="0" y="5.5" width="2" height="3.5" rx="0.5" />
                      <rect x="3.2" y="3.8" width="2" height="5.2" rx="0.5" />
                      <rect x="6.4" y="2" width="2" height="7" rx="0.5" />
                      <rect x="9.6" y="0" width="2" height="9" rx="0.5" />
                    </svg>
                    <svg
                      width="12"
                      height="9"
                      viewBox="0 0 12 9"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.2"
                    >
                      <path d="M1 3C3.8 0.6 8.2 0.6 11 3" strokeLinecap="round" />
                      <path d="M3 5.3C4.7 3.8 7.3 3.8 9 5.3" strokeLinecap="round" />
                      <circle cx="6" cy="7.6" r="0.9" fill="currentColor" stroke="none" />
                    </svg>
                    <div className="w-[18px] h-[9.5px] rounded-[2.5px] border border-white/75 p-[1.5px] flex items-center">
                      <div className="w-full h-full bg-white rounded-[1px]" />
                    </div>
                  </div>
                </div>

                <div className="mt-6 px-6 flex items-center justify-between">
                  <Search className="w-4 h-4 text-[#d4d4d4]" strokeWidth={1.75} />
                  <span className="font-display text-[14px] font-medium text-white">
                    {t.phoneHeader}
                  </span>
                  <Menu className="w-4 h-4 text-[#d4d4d4]" strokeWidth={1.75} />
                </div>
              </div>

              {/* Sliding Horizontal Track */}
              <div
                className="absolute top-[134px] left-[18px] right-[-100vw] overflow-hidden cursor-grab active:cursor-grabbing select-none z-20"
                onPointerDown={handlePointerDown}
                onPointerMove={handlePointerMove}
                onPointerUp={handlePointerUp}
                onPointerCancel={handlePointerUp}
              >
                <div
                  className="flex items-stretch"
                  style={{
                    gap: `${CARD_GAP}px`,
                    transform: `translateX(${-activeIndex * STEP_PX + dragOffset}px)`,
                    transition:
                      dragOffset === 0
                        ? 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)'
                        : 'none',
                  }}
                >
                  {t.cards.map((card, idx) => {
                    const isActive = idx === activeIndex;
                    return (
                      <article
                        key={card.id}
                        style={{ width: `${CARD_WIDTH}px` }}
                        className={`shrink-0 rounded-2xl bg-[#060606] border p-6 transition-colors duration-200 ${
                          isActive ? 'border-[#3a3a3a]' : 'border-[#2c2c2c]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3">
                          <div className="flex items-center gap-3.5 min-w-0">
                            <span className="w-11 h-11 rounded-full bg-[#1f1f1f] text-white flex items-center justify-center shrink-0">
                              <CryptoGlyph id={card.id} />
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display text-[16px] font-medium text-white leading-tight truncate">
                                {card.name}
                              </h3>
                              <p className="text-[12.5px] text-[#8a8a8a] leading-tight mt-1">
                                {card.category}
                              </p>
                            </div>
                          </div>

                          <span className="bg-[#b0f127] text-[#060606] text-[11px] font-semibold px-3 py-1 rounded-full leading-none shrink-0">
                            {card.badge}
                          </span>
                        </div>

                        <div className="my-5 border-t border-[#242424]" />

                        <p className="text-[13px] leading-[1.68] text-[#a5a5a5]">
                          {card.description}
                        </p>

                        <button
                          type="button"
                          onClick={onOpenProposal}
                          className="mt-5 inline-flex items-center gap-2 text-[13px] font-medium text-white hover:text-[#b0f127] transition-colors duration-150 group cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
                        >
                          <span>
                            {t.cardCtaPrefix}
                            {card.name}
                          </span>
                          <ArrowRight
                            className="w-3.5 h-3.5 text-[#b0f127] transition-transform duration-150 group-hover:translate-x-1"
                            strokeWidth={2}
                          />
                        </button>
                      </article>
                    );
                  })}
                </div>
              </div>

              {activeIndex > 0 && (
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous module"
                  className="absolute top-[236px] left-[-22px] z-30 w-[44px] h-[44px] rounded-full bg-[#0c0c0c] hover:bg-[#1a1a1a] border border-[#3a3a3a] hover:border-white text-white flex items-center justify-center shadow-[0_10px_28px_rgba(0,0,0,0.7)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                >
                  <ArrowLeft className="w-4 h-4" strokeWidth={2} />
                </button>
              )}

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next module"
                className="absolute top-[232px] left-[306px] z-30 w-[52px] h-[52px] rounded-full bg-[#b0f127] hover:bg-[#c0fb42] active:scale-95 text-[#060606] flex items-center justify-center shadow-[0_12px_30px_rgba(0,0,0,0.75)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <ArrowRight className="w-5 h-5" strokeWidth={2} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
