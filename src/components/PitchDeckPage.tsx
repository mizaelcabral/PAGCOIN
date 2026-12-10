import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, Check, Printer, Code2 } from 'lucide-react';
import { motion } from 'motion/react';
import {
  LivingMedia,
  ScrollParallax,
  ScrollReveal,
  AnimatedMetricValue,
  EDITORIAL_EASE,
} from './MotionPrimitives';
import { PixIcon, UsdtIcon } from './CurrencyIcons';
import { smoothScrollTo } from '../utils/smoothScroll';
import ctaPixUsdtImg from '../assets/images/oncoin_cta_pix_usdt_1796775352514.jpg';
import type { PitchDeckContent } from '../i18n/pitchDeckTranslations';
import type { Locale } from '../i18n/translations';

interface PitchDeckPageProps {
  t: PitchDeckContent;
  locale: Locale;
  onBackToHome: () => void;
  onOpenProposal: () => void;
  onOpenApiDocs: () => void;
}

function formatBRLCompact(millions: number, locale: Locale): string {
  const value = millions * 1_000_000;
  if (value >= 1_000_000) {
    const m = value / 1_000_000;
    const formatted = m.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', {
      minimumFractionDigits: m < 10 ? 2 : 1,
      maximumFractionDigits: m < 10 ? 2 : 1,
    });
    return `R$ ${formatted}M`;
  }
  const k = value / 1_000;
  const formatted = k.toLocaleString(locale === 'en' ? 'en-US' : 'pt-BR', {
    maximumFractionDigits: 0,
  });
  return `R$ ${formatted}k`;
}

export function PitchDeckPage({
  t,
  locale,
  onBackToHome,
  onOpenProposal,
  onOpenApiDocs,
}: PitchDeckPageProps) {
  const [activeSlideId, setActiveSlideId] = useState<string>(t.slideNav[0].id);
  const [scenarioId, setScenarioId] = useState<string>('100m');
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [laptopImgFailed, setLaptopImgFailed] = useState(false);
  const [ctaImgFailed, setCtaImgFailed] = useState(false);

  const activeScenario =
    t.businessModel.simulator.scenarios.find((s) => s.id === scenarioId) ??
    t.businessModel.simulator.scenarios[1];

  const takeRate = 0.0065; // 0.65% blended B2B take rate
  const monthlyRevenueMillions = activeScenario.tpvMillions * takeRate;
  const annualRunRateMillions = monthlyRevenueMillions * 12;

  useEffect(() => {
    const sectionIds = t.slideNav.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSlideId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.1, 0.35, 0.6] }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [t.slideNav]);

  const handleJumpToSlide = (id: string) => {
    setActiveSlideId(id);
    smoothScrollTo(id);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-[#060606] text-white">
      {/* Compact Sticky Investor Slide Index Strip */}
      <div className="sticky top-0 z-20 w-full bg-[#060606]/92 backdrop-blur-md border-y border-[#1b1b1b] print:hidden">
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8 h-12 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToHome}
            className="inline-flex items-center gap-2 text-[12.5px] font-medium text-[#b5b5b5] hover:text-[#b0f127] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
          >
            <ArrowLeft className="w-3.5 h-3.5" strokeWidth={2} />
            <span>{t.backToHome}</span>
          </button>

          <nav
            aria-label="Pitch deck slides"
            className="hidden md:flex items-center gap-5 overflow-x-auto"
          >
            {t.slideNav.map((slide) => {
              const isActive = activeSlideId === slide.id;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => handleJumpToSlide(slide.id)}
                  className={`relative py-3 text-[12.5px] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127] ${
                    isActive ? 'text-white font-medium' : 'text-[#848484] hover:text-[#d4d4d4]'
                  }`}
                >
                  <span className="text-[#b0f127] tabular-nums mr-1.5">{slide.num}</span>
                  <span>{slide.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="deck-slide-underline"
                      transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-[#b0f127]"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-[12px] font-medium text-[#b5b5b5] hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
          >
            <Printer className="w-3.5 h-3.5 text-[#b0f127]" strokeWidth={1.8} />
            <span className="hidden sm:inline">{t.hero.printCta}</span>
            <span className="sm:hidden">PDF</span>
          </button>
        </div>
      </div>

      {/* SLIDE 01: COVER / HERO (Exact Homepage 12-Col Rhythm) */}
      <section
        id="deck-cover"
        aria-labelledby="deck-cover-heading"
        className="w-full bg-[#060606] pt-10 pb-16 md:pt-14 md:pb-20 overflow-x-clip"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-12 lg:gap-6">
            {/* Left Institutional Thesis */}
            <div className="lg:col-span-6 relative z-10">
              <ScrollReveal immediate delay={0} y={8}>
                <p className="text-[12.5px] font-medium text-[#9e9e9e] tracking-wide mb-5">
                  {t.kicker}
                </p>
              </ScrollReveal>

              <ScrollReveal immediate delay={0.06} y={14}>
                <h1
                  id="deck-cover-heading"
                  className="font-display font-medium text-[clamp(2.15rem,3.85vw,3.35rem)] leading-[1.1] tracking-[-0.025em] text-white text-balance max-w-[540px]"
                >
                  {t.hero.line1} {t.hero.line2}{' '}
                  <span className="text-[#b0f127]">{t.hero.line3Accent}</span>
                </h1>
              </ScrollReveal>

              <ScrollReveal immediate delay={0.26} y={14}>
                <p className="mt-6 text-[15px] leading-[1.68] text-[#a8a8a8] max-w-[470px]">
                  {t.hero.description}
                </p>
              </ScrollReveal>

              <ScrollReveal immediate delay={0.34} y={14}>
                <div className="mt-9 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenProposal}
                    className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-8 py-4 leading-none inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{t.hero.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                  </button>

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="bg-transparent hover:bg-white/[0.04] text-white font-medium text-[14px] px-7 py-4 leading-none border border-[#737373] hover:border-white inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                  >
                    <Printer className="w-4 h-4 shrink-0" strokeWidth={1.8} />
                    <span>{t.hero.printCta}</span>
                  </button>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Isometric PIX & USDT Artwork */}
            <div className="lg:col-span-6 flex justify-center lg:justify-end">
              <LivingMedia
                parallaxDistance={14}
                tiltMax={3.4}
                subtleZoom={false}
                sheen={false}
                className="w-full max-w-[660px] lg:w-[116%] lg:-mr-14 lg:-my-6 select-none mix-blend-lighten"
              >
                {!heroImgFailed ? (
                  <img
                    src="/assets/aistudio/Carteira_Isom_trica_com_S_mbolos_Pix_e_USDT_Pretos_bc45b6d7.png"
                    alt="Ilustração isométrica da infraestrutura PIX e USDT da COINPAG"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-auto block hero-artwork-float"
                    draggable={false}
                  />
                ) : (
                  <div className="w-full aspect-[1467/1072] border border-[#202020] bg-[#0b0b0b] flex items-center justify-center p-8">
                    <span className="font-display text-xl font-semibold text-[#b0f127]">
                      COINPAG PIX &amp; USDT
                    </span>
                  </div>
                )}
              </LivingMedia>
            </div>
          </div>

          {/* 4-Column Executive KPI Strip Below Hero Split */}
          <ScrollReveal immediate delay={0.4} y={16}>
            <div className="mt-14 pt-10 border-t border-[#1c1c1c] grid grid-cols-2 lg:grid-cols-4 gap-8">
              {t.hero.kpis.map((kpi) => (
                <div key={kpi.label}>
                  <div className="font-display text-[30px] sm:text-[36px] font-semibold tracking-[-0.025em] leading-none tabular-nums">
                    <span className="text-white">
                      <AnimatedMetricValue value={kpi.value} />
                    </span>
                    <span className="text-[#b0f127]">{kpi.suffix}</span>
                  </div>
                  <p className="mt-2.5 text-[13px] leading-snug text-[#9e9e9e]">{kpi.label}</p>
                </div>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* SLIDE 02: THE PROBLEM & LEGACY VS COINPAG MATRIX */}
      <section
        id="deck-problem"
        aria-labelledby="deck-problem-heading"
        className="w-full bg-[#141414] py-24 md:py-28 overflow-x-clip"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10">
            {/* Left Copy */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#b0f127] mb-3">{t.problem.index}</p>
              <ScrollReveal delay={0.04} y={14}>
                <h2
                  id="deck-problem-heading"
                  className="font-display font-medium text-[clamp(1.85rem,3.1vw,2.65rem)] leading-[1.14] tracking-[-0.025em] text-white text-balance"
                >
                  {t.problem.line1} {t.problem.line2}{' '}
                  <span className="text-[#b0f127]">{t.problem.line3Accent}</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8]">
                  {t.problem.description}
                </p>
              </ScrollReveal>
            </div>

            {/* Right Comparison Table */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.16} y={18}>
                <div className="rounded-2xl border border-[#242424] bg-[#0a0a0a] overflow-hidden">
                  <div className="grid grid-cols-12 border-b border-[#222222] bg-[#0f0f0f] px-5 sm:px-6 py-4 text-[12px] font-medium text-[#9e9e9e]">
                    <div className="col-span-4">{t.problem.tableHeaders.dimension}</div>
                    <div className="col-span-4">{t.problem.tableHeaders.legacy}</div>
                    <div className="col-span-4 text-[#b0f127]">{t.problem.tableHeaders.coinpag}</div>
                  </div>

                  <div className="divide-y divide-[#1a1a1a]">
                    {t.problem.rows.map((row) => (
                      <div
                        key={row.dimension}
                        className="grid grid-cols-12 items-center px-5 sm:px-6 py-4 text-[13px] sm:text-[13.5px] gap-2"
                      >
                        <div className="col-span-4 font-medium text-white">{row.dimension}</div>
                        <div className="col-span-4 text-[#848484] tabular-nums">{row.legacy}</div>
                        <div className="col-span-4 font-medium text-[#b0f127] tabular-nums">
                          {row.coinpag}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>

          {/* 3 Equal-Width Aligned Pain-Point Cards Below */}
          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {t.problem.bullets.map((bullet, idx) => (
              <ScrollReveal key={bullet} delay={0.14 + idx * 0.07} y={14} className="h-full">
                <div className="h-full rounded-2xl border border-[#242424] bg-[#0a0a0a] p-6 sm:p-7 flex flex-col justify-between gap-5 transition-colors duration-150 hover:border-[#343434]">
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className="w-8 h-8 rounded-full bg-[#b0f127]/12 border border-[#b0f127]/45 flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 text-[#b0f127]" strokeWidth={2.5} />
                    </span>
                    <span className="font-display text-[12px] font-medium text-[#6f6f6f] tabular-nums">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-[14.5px] leading-[1.64] text-[#d8d8d8]">{bullet}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* SLIDE 03: SOLUTION & ARCHITECTURAL MOAT (Homepage Asymmetric Bento Style) */}
      <section
        id="deck-solution"
        aria-labelledby="deck-solution-heading"
        className="w-full bg-[#060606] py-24 md:py-28 overflow-x-clip"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="max-w-[680px] mb-12">
            <p className="text-[13px] font-medium text-[#b0f127] mb-3">{t.solution.index}</p>
            <ScrollReveal delay={0.04} y={14}>
              <h2
                id="deck-solution-heading"
                className="font-display font-medium text-[clamp(1.85rem,3.2vw,2.85rem)] leading-[1.14] tracking-[-0.025em] text-white text-balance"
              >
                {t.solution.line1Prefix}
                <span className="text-[#b0f127]">{t.solution.line1Accent}</span> {t.solution.line2}
              </h2>
            </ScrollReveal>
            <ScrollReveal delay={0.14}>
              <p className="mt-4 text-[14.5px] leading-[1.68] text-[#a8a8a8]">
                {t.solution.description}
              </p>
            </ScrollReveal>
          </div>

          {/* Unified Asymmetric Bento Grid */}
          <div className="rounded-2xl border border-[#1f1f1f] bg-[#060606] overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
              {/* Wide 2-col Card with Transparent Isometric Laptop PIX & USDT Artwork */}
              <div className="md:col-span-2 lg:col-span-2 relative overflow-hidden border-b border-[#1f1f1f] lg:border-r min-h-[300px] sm:min-h-[330px] p-8 sm:p-10 flex flex-col justify-between">
                <div className="relative z-10 max-w-[310px]">
                  <p className="text-[12px] font-medium text-[#b0f127] mb-3">
                    {t.solution.wide.tag}
                  </p>
                  <h3 className="font-display text-[22px] sm:text-[24px] font-medium text-white tracking-[-0.015em] leading-snug text-balance">
                    {t.solution.wide.title}
                  </h3>
                  <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                    {t.solution.wide.body}
                  </p>
                </div>

                <ScrollParallax
                  offsetY={14}
                  ariaHidden={true}
                  className="pointer-events-none select-none mt-8 sm:mt-0 sm:absolute sm:right-[-16px] sm:bottom-[-24px] w-[280px] sm:w-[355px] mx-auto sm:mx-0"
                >
                  {!laptopImgFailed ? (
                    <img
                      src="/assets/coinpag-laptop-pix-usdt.png"
                      alt="Painel isométrico COINPAG com PIX e USDT"
                      referrerPolicy="no-referrer"
                      onError={() => setLaptopImgFailed(true)}
                      className="w-full h-auto block"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full aspect-[4/3] bg-[#0e0e0e] border border-[#222222]" />
                  )}
                </ScrollParallax>
              </div>

              {/* Card 2: Top-Right */}
              <div className="border-b border-[#1f1f1f] p-8 sm:p-10 min-h-[260px] flex flex-col justify-between transition-colors duration-150 hover:bg-white/[0.015]">
                <div className="w-12 h-12 rounded-full bg-[#121212] border border-[#242424] text-[#b0f127] flex items-center justify-center">
                  <UsdtIcon size={20} />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                    {t.solution.cards[0].title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                    {t.solution.cards[0].body}
                  </p>
                </div>
              </div>

              {/* Card 3: Bottom-Left */}
              <div className="border-b md:border-b-0 md:border-r border-[#1f1f1f] p-8 sm:p-10 min-h-[245px] flex flex-col justify-between transition-colors duration-150 hover:bg-white/[0.015]">
                <div className="w-12 h-12 rounded-full bg-[#121212] border border-[#242424] text-[#b0f127] flex items-center justify-center">
                  <PixIcon size={18} />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                    {t.solution.cards[1].title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                    {t.solution.cards[1].body}
                  </p>
                </div>
              </div>

              {/* Card 4: Bottom-Middle */}
              <div className="border-b lg:border-b-0 lg:border-r border-[#1f1f1f] p-8 sm:p-10 min-h-[245px] flex flex-col justify-between transition-colors duration-150 hover:bg-white/[0.015]">
                <div className="w-12 h-12 rounded-full bg-[#121212] border border-[#242424] text-white flex items-center justify-center">
                  <UsdtIcon size={20} />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                    {t.solution.cards[2].title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                    {t.solution.cards[2].body}
                  </p>
                </div>
              </div>

              {/* Card 5: Bottom-Right */}
              <div className="p-8 sm:p-10 min-h-[245px] flex flex-col justify-between transition-colors duration-150 hover:bg-white/[0.015]">
                <div className="w-12 h-12 rounded-full bg-[#121212] border border-[#242424] text-white flex items-center justify-center">
                  <PixIcon size={18} />
                </div>
                <div className="mt-6">
                  <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em]">
                    {t.solution.cards[3].title}
                  </h3>
                  <p className="mt-2.5 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                    {t.solution.cards[3].body}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 04: MARKET OPPORTUNITY TAM / SAM / SOM (Signature Full-Width Neon Lime Banner) */}
      <section
        id="deck-market"
        aria-labelledby="deck-market-heading"
        className="w-full bg-[#b0f127] text-[#060606] overflow-hidden"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-8">
            {/* Left Isometric Mobile PIX & USDT Artwork */}
            <div className="lg:col-span-5 flex justify-center lg:justify-start self-stretch items-end pt-12 lg:pt-0">
              {!ctaImgFailed ? (
                <LivingMedia
                  parallaxDistance={12}
                  tiltMax={2.8}
                  subtleZoom={false}
                  sheen={false}
                  className="w-full max-w-[390px] lg:max-w-[430px]"
                >
                  <img
                    src={ctaPixUsdtImg}
                    alt="Ilustração isométrica da carteira móvel COINPAG com PIX e USDT"
                    referrerPolicy="no-referrer"
                    onError={() => setCtaImgFailed(true)}
                    className="w-full h-auto block select-none"
                    draggable={false}
                  />
                </LivingMedia>
              ) : (
                <div className="w-full max-w-[390px] aspect-square border border-[#060606]/25 flex items-center justify-center my-8">
                  <span className="font-display text-xl font-semibold text-[#060606]">
                    TAM · SAM · SOM
                  </span>
                </div>
              )}
            </div>

            {/* Right Market Sizing Breakdown */}
            <div className="lg:col-span-7 py-12 lg:py-20">
              <p className="text-[13px] font-semibold text-[#1f2908] mb-3">{t.market.index}</p>
              <ScrollReveal delay={0.04} y={14}>
                <h2
                  id="deck-market-heading"
                  className="font-display font-medium text-[clamp(1.85rem,3.15vw,2.75rem)] leading-[1.14] tracking-[-0.025em] text-[#060606] text-balance"
                >
                  {t.market.line1} {t.market.line2}
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#1f2908] max-w-[540px]">
                  {t.market.description}
                </p>
              </ScrollReveal>

              <div className="mt-8 space-y-3.5">
                {t.market.tiers.map((tier, idx) => (
                  <ScrollReveal key={tier.code} delay={0.16 + idx * 0.07} y={12}>
                    <div className="rounded-xl bg-[#060606] text-white p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="min-w-0">
                        <div className="text-[11.5px] font-medium text-[#a3a3a3]">{tier.code}</div>
                        <div className="mt-1 font-display text-[15.5px] font-medium text-white">
                          {tier.label}
                        </div>
                        <p className="mt-1 text-[12.5px] leading-relaxed text-[#9a9a9a]">
                          {tier.detail}
                        </p>
                      </div>
                      <div className="font-display text-[28px] sm:text-[32px] font-semibold text-[#b0f127] tracking-tight tabular-nums whitespace-nowrap shrink-0">
                        {tier.value}
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 05: BUSINESS MODEL & INTERACTIVE UNIT ECONOMICS SIMULATOR */}
      <section
        id="deck-model"
        aria-labelledby="deck-model-heading"
        className="w-full bg-[#141414] py-24 md:py-28 overflow-x-clip"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-10">
            {/* Left Revenue Streams */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#b0f127] mb-3">{t.businessModel.index}</p>
              <ScrollReveal delay={0.04} y={14}>
                <h2
                  id="deck-model-heading"
                  className="font-display font-medium text-[clamp(1.85rem,3.1vw,2.65rem)] leading-[1.14] tracking-[-0.025em] text-white text-balance"
                >
                  {t.businessModel.line1}{' '}
                  <span className="text-[#b0f127]">{t.businessModel.line2Accent}</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#a8a8a8]">
                  {t.businessModel.description}
                </p>
              </ScrollReveal>

              <div className="mt-8 divide-y divide-[#242424] border-y border-[#242424]">
                {t.businessModel.streams.map((stream) => (
                  <div key={stream.num} className="py-5">
                    <div className="flex items-baseline justify-between gap-3">
                      <h3 className="font-display text-[16px] font-medium text-white">
                        <span className="text-[#b0f127] tabular-nums mr-2">{stream.num}.</span>
                        {stream.title}
                      </h3>
                      <span className="text-[12px] text-[#b0f127] tabular-nums shrink-0">
                        {stream.metric}
                      </span>
                    </div>
                    <p className="mt-2 text-[13.5px] leading-[1.64] text-[#9e9e9e]">{stream.body}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive TPV Revenue Simulator */}
            <div className="lg:col-span-7">
              <ScrollReveal delay={0.16} y={18}>
                <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a] p-7 sm:p-9">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-display text-[20px] font-medium text-white tracking-[-0.015em] text-balance">
                        {t.businessModel.simulator.title}
                      </h3>
                      <p className="mt-1.5 text-[13.5px] text-[#9a9a9a] leading-relaxed">
                        {t.businessModel.simulator.subtitle}
                      </p>
                    </div>
                  </div>

                  {/* Interactive TPV Selector */}
                  <div className="mt-7">
                    <div className="text-[12px] font-medium text-[#9e9e9e] mb-3">
                      {t.businessModel.simulator.scenarioLabel}
                    </div>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                      {t.businessModel.simulator.scenarios.map((sc) => {
                        const isSelected = sc.id === activeScenario.id;
                        return (
                          <button
                            key={sc.id}
                            type="button"
                            onClick={() => setScenarioId(sc.id)}
                            aria-pressed={isSelected}
                            className={`px-3 py-3 text-[12.5px] font-medium tabular-nums transition-colors duration-150 whitespace-nowrap cursor-pointer border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127] ${
                              isSelected
                                ? 'bg-[#b0f127] border-[#b0f127] text-[#060606] font-semibold'
                                : 'bg-[#121212] border-[#262626] text-[#c8c8c8] hover:border-[#4a4a4a] hover:text-white'
                            }`}
                          >
                            {sc.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Live Calculated Unit Economics Grid */}
                  <div className="mt-7 rounded-xl border border-[#202020] bg-[#111111] grid grid-cols-2 overflow-hidden">
                    <div className="p-5 sm:p-6 border-r border-b border-[#202020]">
                      <div className="text-[12px] text-[#8f8f8f]">
                        {t.businessModel.simulator.monthlyRevLabel}
                      </div>
                      <div className="mt-2 font-display text-[24px] sm:text-[28px] font-semibold text-white tabular-nums leading-none">
                        {formatBRLCompact(monthlyRevenueMillions, locale)}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 border-b border-[#202020]">
                      <div className="text-[12px] text-[#8f8f8f]">
                        {t.businessModel.simulator.annualRunRateLabel}
                      </div>
                      <div className="mt-2 font-display text-[24px] sm:text-[28px] font-semibold text-[#b0f127] tabular-nums leading-none">
                        {formatBRLCompact(annualRunRateMillions, locale)}
                      </div>
                    </div>

                    <div className="p-5 sm:p-6 border-r border-[#202020]">
                      <div className="text-[12px] text-[#8f8f8f]">
                        {t.businessModel.simulator.takeRateLabel}
                      </div>
                      <div className="mt-2 font-display text-[22px] sm:text-[24px] font-semibold text-white tabular-nums leading-none">
                        0.65%
                      </div>
                    </div>

                    <div className="p-5 sm:p-6">
                      <div className="text-[12px] text-[#8f8f8f]">
                        {t.businessModel.simulator.grossMarginLabel}
                      </div>
                      <div className="mt-2 font-display text-[22px] sm:text-[24px] font-semibold text-white tabular-nums leading-none">
                        74%
                      </div>
                    </div>
                  </div>

                  <p className="mt-4 text-[12px] text-[#7a7a7a] leading-relaxed">
                    {t.businessModel.simulator.disclaimer}
                  </p>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 06: TRACTION PROOF & EXECUTION ROADMAP */}
      <section
        id="deck-roadmap"
        aria-labelledby="deck-roadmap-heading"
        className="w-full bg-[#060606] py-24 md:py-28 overflow-x-clip"
      >
        <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-12">
            {/* Left Copy + 2x2 Metrics Matrix (Exact SecurityFeatureSection DNA) */}
            <div className="lg:col-span-5">
              <p className="text-[13px] font-medium text-[#b0f127] mb-3">{t.traction.index}</p>
              <ScrollReveal delay={0.04} y={14}>
                <h2
                  id="deck-roadmap-heading"
                  className="font-display font-medium text-[clamp(1.85rem,3.1vw,2.65rem)] leading-[1.14] tracking-[-0.025em] text-white text-balance"
                >
                  {t.traction.line1}{' '}
                  <span className="text-[#b0f127]">{t.traction.line2Accent}</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className="mt-4 text-[14.5px] leading-[1.68] text-[#a8a8a8]">
                  {t.traction.description}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.2} y={16}>
                <div className="mt-9 rounded-xl border border-[#242424] bg-[#0c0c0c] overflow-hidden">
                  <div className="grid grid-cols-2">
                    {t.traction.metrics.map((metric, idx) => (
                      <div
                        key={metric.label}
                        className={`py-7 px-5 text-center ${
                          idx % 2 === 0 ? 'border-r border-[#202020]' : ''
                        } ${idx < 2 ? 'border-b border-[#202020]' : ''}`}
                      >
                        <div className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-none tabular-nums">
                          <span className="text-white">
                            <AnimatedMetricValue value={metric.value} />
                          </span>
                          <span className="text-[#b0f127]">{metric.suffix}</span>
                        </div>
                        <div className="mt-2.5 text-[12.5px] text-[#9e9e9e]">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>

            {/* Right 2026–2027 Execution Roadmap */}
            <div className="lg:col-span-7">
              <div className="text-[14px] font-medium text-white mb-6">
                {t.traction.roadmapTitle}
              </div>

              <div className="rounded-2xl border border-[#1f1f1f] bg-[#0a0a0a] divide-y divide-[#1b1b1b] overflow-hidden">
                {t.traction.milestones.map((item, idx) => (
                  <ScrollReveal key={item.period} delay={0.08 * idx} y={12}>
                    <div className="p-6 sm:p-7 flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-6">
                      <div className="sm:w-[116px] shrink-0">
                        <span
                          className={`font-display text-[13px] font-semibold tabular-nums ${
                            item.active ? 'text-[#b0f127]' : 'text-[#8f8f8f]'
                          }`}
                        >
                          {item.period}
                        </span>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="font-display text-[17px] font-medium text-white leading-snug text-balance">
                          {item.title}
                        </h3>
                        <p className="mt-2 text-[13.5px] leading-[1.65] text-[#9a9a9a]">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SLIDE 07: THE ROUND & CAPITAL ALLOCATION (DownloadBannerSection Isometric Grid Texture) */}
      <section
        id="deck-round"
        aria-labelledby="deck-round-heading"
        className="w-full bg-[#141414] text-white relative overflow-hidden py-24 md:py-28"
      >
        {/* Subtle Isometric Diamond Grid Backdrop */}
        <div
          className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[60%] opacity-65"
          aria-hidden="true"
        >
          <svg className="w-full h-full">
            <defs>
              <pattern id="pitchDeckRoundGrid" width="124" height="72" patternUnits="userSpaceOnUse">
                <path
                  d="M62 0L124 36L62 72L0 36Z"
                  fill="none"
                  stroke="#1f1f1f"
                  strokeWidth="1"
                />
              </pattern>
              <linearGradient id="pitchDeckRoundFade" x1="0" y1="0" x2="1" y2="0">
                <stop offset="0%" stopColor="#141414" stopOpacity="1" />
                <stop offset="35%" stopColor="#141414" stopOpacity="0" />
              </linearGradient>
            </defs>
            <rect width="100%" height="100%" fill="url(#pitchDeckRoundGrid)" />
            <rect width="100%" height="100%" fill="url(#pitchDeckRoundFade)" />
          </svg>
        </div>

        <div className="max-w-[1140px] mx-auto px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-start gap-12 lg:gap-10">
            {/* Left Round Thesis & Investor CTA */}
            <div className="lg:col-span-6">
              <p className="text-[13px] font-medium text-[#b0f127] mb-3">{t.round.index}</p>
              <ScrollReveal delay={0.04} y={14}>
                <h2
                  id="deck-round-heading"
                  className="font-display font-medium text-[clamp(1.9rem,3.2vw,2.8rem)] leading-[1.13] tracking-[-0.025em] text-white text-balance"
                >
                  {t.round.line1}{' '}
                  <span className="text-[#b0f127]">{t.round.line2Accent}</span>
                </h2>
              </ScrollReveal>

              <ScrollReveal delay={0.14}>
                <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[475px]">
                  {t.round.description}
                </p>
              </ScrollReveal>

              <ScrollReveal delay={0.18} y={12}>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 border-y border-[#242424] py-6">
                  {t.round.highlights.map((hl) => (
                    <div key={hl.label}>
                      <div className="text-[11.5px] text-[#8a8a8a]">{hl.label}</div>
                      <div className="mt-1 font-display text-[14px] font-medium text-white">
                        {hl.value}
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollReveal>

              <ScrollReveal delay={0.24} y={14}>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenProposal}
                    className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-7 py-4 leading-none inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <span>{t.round.primaryCta}</span>
                    <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                  </button>

                  <button
                    type="button"
                    onClick={onOpenApiDocs}
                    className="bg-transparent hover:bg-white/[0.04] active:bg-white/[0.08] text-white font-medium text-[14px] px-7 py-4 leading-none border border-[#737373] hover:border-white inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                  >
                    <span>{t.round.secondaryCta}</span>
                    <Code2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                  </button>
                </div>
              </ScrollReveal>
            </div>

            {/* Right Use of Funds Allocation Bars */}
            <div className="lg:col-span-6">
              <ScrollReveal delay={0.18} y={16}>
                <div className="rounded-2xl border border-[#262626] bg-[#0a0a0a]/95 p-7 sm:p-9">
                  <h3 className="font-display text-[19px] font-medium text-white tracking-[-0.015em] text-balance">
                    {t.round.allocationTitle}
                  </h3>

                  <div className="mt-7 space-y-6">
                    {t.round.allocations.map((alloc) => (
                      <div key={alloc.label}>
                        <div className="flex items-baseline justify-between gap-3">
                          <span className="text-[14px] font-medium text-white">{alloc.label}</span>
                          <span className="font-display text-[15px] font-semibold text-[#b0f127] tabular-nums">
                            {alloc.pct}%
                          </span>
                        </div>
                        <div className="mt-2 h-2 w-full bg-[#1d1d1d] overflow-hidden">
                          <div
                            className="h-full bg-[#b0f127]"
                            style={{ width: `${alloc.pct}%` }}
                          />
                        </div>
                        <p className="mt-1.5 text-[12.5px] text-[#929292] leading-relaxed">
                          {alloc.detail}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
