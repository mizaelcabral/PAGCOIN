import { useState, useEffect, useRef } from 'react';
import { Plus, Minus, Search, Menu, Play, Pause, RotateCcw } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValueEvent,
  useReducedMotion,
} from 'motion/react';
import { MaskedLine, ScrollReveal, EDITORIAL_EASE } from './MotionPrimitives';
import { PixIcon, UsdtIcon } from './CurrencyIcons';
import type { TranslationContent } from '../i18n/translations';

interface VideoWalkthroughSectionProps {
  t: TranslationContent['walkthrough'];
  onOpenProposal: () => void;
}

function StepIcon({ index, active }: { index: number; active: boolean }) {
  return (
    <div
      className={`w-14 h-14 rounded-full flex items-center justify-center shrink-0 transition-colors duration-200 ${
        active ? 'bg-[#b0f127]' : 'bg-[#121212]'
      }`}
      aria-hidden="true"
    >
      {index === 0 && (
        <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
          <path
            d="M15 29L29 36C33.2 38 36.5 35.8 36.5 31.6C36.5 28.4 34.4 25.1 31.4 23.4C30.8 18.6 27.6 14 23.2 11.7C19 9.5 15.2 10.6 13.7 13.7C10.5 12.8 8 14.9 8 18.7C8 22.7 10.9 27 15 29Z"
            fill="#060606"
          />
          <path
            d="M13 30L27 37C31.2 39 34.5 36.8 34.5 32.6C34.5 29.4 32.4 26.1 29.4 24.4C28.8 19.6 25.6 15 21.2 12.7C17 10.5 13.2 11.6 11.7 14.7C8.5 13.8 6 15.9 6 19.7C6 23.7 8.9 28 13 30Z"
            fill="#FFFFFF"
            stroke="#060606"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M21 19V30M21 30L16.5 26M21 30L25.5 28"
            stroke="#060606"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}

      {index === 1 && (
        <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
          <path
            d="M9 17L19 11L35 20L25 26L9 17Z"
            fill="#141414"
            stroke="#FFFFFF"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
          <path
            d="M9 18L29 29V39L9 28V18Z"
            fill="#FFFFFF"
            stroke="#060606"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M29 29L35 25.5V35.5L29 39V29Z"
            fill={active ? '#060606' : '#b0f127'}
            stroke="#060606"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M9 21L17 25.5V31L9 26.5V21Z"
            fill="#FFFFFF"
            stroke="#060606"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <circle cx="13" cy="26.5" r="1.6" fill="#060606" />
        </svg>
      )}

      {index === 2 && (
        <svg width="36" height="36" viewBox="0 0 44 44" fill="none">
          <ellipse
            cx="24"
            cy="22"
            rx="11"
            ry="15"
            transform="rotate(-24 24 22)"
            fill={active ? '#060606' : '#b0f127'}
            stroke="#060606"
            strokeWidth="1.5"
          />
          <ellipse
            cx="21"
            cy="22.5"
            rx="11"
            ry="15"
            transform="rotate(-24 21 22.5)"
            fill="#FFFFFF"
            stroke="#060606"
            strokeWidth="1.5"
          />
          <g transform="translate(21 22.5) rotate(-24) scale(0.84, 1) rotate(45)">
            <rect x="-5.4" y="-5.4" width="4.6" height="4.6" rx="1.2" fill="#060606" />
            <rect x="0.8" y="-5.4" width="4.6" height="4.6" rx="1.2" fill="#060606" />
            <rect x="-5.4" y="0.8" width="4.6" height="4.6" rx="1.2" fill="#060606" />
            <rect x="0.8" y="0.8" width="4.6" height="4.6" rx="1.2" fill="#060606" />
          </g>
        </svg>
      )}
    </div>
  );
}

export function VideoWalkthroughSection({ t, onOpenProposal }: VideoWalkthroughSectionProps) {
  const [activeStep, setActiveStep] = useState<number>(0);
  const [userLockedStep, setUserLockedStep] = useState<boolean>(false);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [progress, setProgress] = useState<number>(0);
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start 0.8', 'end 0.35'],
  });

  const phoneParallaxY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [48, 48] : [64, 28]
  );
  const phoneParallaxRotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [10, 10] : [13, 7]
  );
  const crystalLeftY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [20, -24]);
  const crystalRightY = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [-18, 22]);

  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (isPlaying || userLockedStep || prefersReduced) return;
    if (latest < 0.38) setActiveStep(0);
    else if (latest < 0.68) setActiveStep(1);
    else setActiveStep(2);
  });

  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          setIsPlaying(false);
          return 100;
        }
        const next = prev + 1.5;
        if (next < 33) setActiveStep(0);
        else if (next < 66) setActiveStep(1);
        else setActiveStep(2);
        return next;
      });
    }, 120);

    return () => window.clearInterval(timer);
  }, [isPlaying]);

  const handleTogglePlay = () => {
    setUserLockedStep(true);
    if (progress >= 100) {
      setProgress(0);
      setActiveStep(0);
    }
    setIsPlaying((prev) => !prev);
  };

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      aria-labelledby="video-walkthrough-heading"
      className="w-full bg-[#060606] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
        {/* Centered 2-Line Heading — Texto por Máscara */}
        <h2
          id="video-walkthrough-heading"
          className="text-center font-display font-medium text-[clamp(2.1rem,3.6vw,3.1rem)] leading-[1.15] tracking-[-0.025em] text-white mb-12"
        >
          <MaskedLine delay={0}>{t.line1}</MaskedLine>
          <MaskedLine delay={0.1}>
            {t.line2Prefix}
            <span className="text-[#b0f127]">{t.line2Accent}</span>
          </MaskedLine>
        </h2>

        {/* Unified 50/50 Split Container */}
        <div className="rounded-2xl border border-[#1f1f1f] bg-[#060606] overflow-hidden grid grid-cols-1 lg:grid-cols-2">
          {/* Left Half: Dark Isometric Grid + Tilted Phone Preview + Play Button */}
          <div className="relative min-h-[380px] sm:min-h-[430px] bg-[#070707] border-b lg:border-b-0 lg:border-r border-[#1f1f1f] overflow-hidden flex items-center justify-center">
            <svg
              className="absolute inset-0 w-full h-full pointer-events-none opacity-65"
              aria-hidden="true"
            >
              <defs>
                <pattern id="isoDiamondGrid" width="96" height="56" patternUnits="userSpaceOnUse">
                  <path
                    d="M48 0L96 28L48 56L0 28Z"
                    fill="none"
                    stroke="#171717"
                    strokeWidth="1"
                  />
                </pattern>
              </defs>
              <rect width="100%" height="100%" fill="url(#isoDiamondGrid)" />
            </svg>

            <motion.svg
              width="74"
              height="96"
              viewBox="0 0 74 96"
              fill="none"
              aria-hidden="true"
              style={{ y: crystalLeftY }}
              className="absolute left-7 top-16 pointer-events-none opacity-80 will-change-transform"
            >
              <polygon points="37,4 8,44 37,58" fill="#3a5210" />
              <polygon points="37,4 66,44 37,58" fill="#5e8718" />
              <polygon points="37,65 14,52 37,92" fill="#2d400c" />
              <polygon points="37,65 60,52 37,92" fill="#507414" />
            </motion.svg>

            <motion.svg
              width="46"
              height="54"
              viewBox="0 0 46 54"
              fill="none"
              aria-hidden="true"
              style={{ y: crystalRightY }}
              className="absolute right-6 bottom-20 pointer-events-none opacity-85 will-change-transform"
            >
              <polygon points="23,4 4,30 23,40" fill="#3b5410" />
              <polygon points="23,4 42,30 23,40" fill="#638e1a" />
              <polygon points="23,40 4,30 23,50" fill="#24330a" />
              <polygon points="23,40 42,30 23,50" fill="#476612" />
            </motion.svg>

            {/* Tilted Phone Preview — Scrollytelling parallax */}
            <motion.div
              style={{ y: phoneParallaxY, rotate: phoneParallaxRotate }}
              className="relative z-10 w-[235px] sm:w-[255px] rounded-[34px] p-[3px] bg-gradient-to-b from-[#3d3d3d] via-[#1f1f1f] to-[#2c2c2c] shadow-[0_28px_60px_rgba(0,0,0,0.95)] pointer-events-none select-none will-change-transform"
              aria-hidden="true"
            >
              <div className="rounded-[31px] bg-[#060606] p-[7px]">
                <div className="rounded-[25px] bg-[#080808] px-4 pt-3 pb-8">
                  <div className="flex items-center justify-between text-[8.5px] font-semibold text-white/70">
                    <span className="tabular-nums">9:41</span>
                    <div className="w-[58px] h-[16px] rounded-full bg-black border border-[#171717]" />
                    <div className="w-3.5 h-2 border border-white/50 rounded-[1.5px] p-[1px]">
                      <div className="w-full h-full bg-white/70" />
                    </div>
                  </div>

                  <div className="mt-3.5 flex items-center justify-between text-white/60">
                    <Search className="w-3 h-3" strokeWidth={1.8} />
                    <span className="text-[9.5px] font-medium text-white/80">{t.phoneTitle}</span>
                    <Menu className="w-3.5 h-3.5" strokeWidth={1.8} />
                  </div>

                  <div className="mt-4 text-center">
                    <div className="font-display text-[22px] font-semibold text-white/85 tracking-tight tabular-nums">
                      $48,296.24
                    </div>
                    <div className="mt-0.5 text-[8px] text-[#8a8a8a] tabular-nums">
                      <span className="text-[#b0f127]/75">99.2%</span> · 1.8s BRL/USDT
                    </div>
                  </div>

                  <div className="mt-6">
                    <div className="text-[9px] text-white/70 font-medium mb-2">
                      {t.currentAssets}
                    </div>
                    <div className="space-y-1.5">
                      {[
                        { kind: 'usdt', name: 'PIX → USDT', code: 'op_8F2A', price: '2,214.18 USDT', pct: '200 OK' },
                        { kind: 'pix', name: 'Split #20931', code: '3 units', price: 'R$ 1.249,90', pct: '1.8s' },
                        { kind: 'usdt', name: 'Webhook HMAC', code: 'settled', price: 'R$ 12.480,00', pct: '200 OK' },
                      ].map((row) => (
                        <div
                          key={row.code}
                          className="flex items-center justify-between rounded-lg border border-[#1a1a1a] bg-[#0c0c0c]/90 px-2.5 py-2"
                        >
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full border border-[#303030] flex items-center justify-center text-white/80">
                              {row.kind === 'pix' ? <PixIcon size={10} /> : <UsdtIcon size={11} />}
                            </span>
                            <div>
                              <div className="text-[9px] text-white/85 leading-none">{row.name}</div>
                              <div className="text-[7px] text-[#666] mt-0.5">{row.code}</div>
                            </div>
                          </div>
                          <div className="text-right tabular-nums">
                            <div className="text-[9px] text-white/85 leading-none">{row.price}</div>
                            <div className="text-[7px] text-[#b0f127]/80 mt-0.5">{row.pct}</div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <div className="absolute inset-0 bg-gradient-to-t from-[#060606]/75 via-[#060606]/25 to-transparent pointer-events-none z-10" />

            {/* Centered Lime Play / Pause Button */}
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'Pause walkthrough' : 'Play walkthrough'}
              className="relative z-20 w-[72px] h-[72px] rounded-full bg-[#b0f127] hover:bg-[#c0fb42] active:scale-95 text-[#060606] flex items-center justify-center shadow-[0_14px_40px_rgba(176,241,39,0.3)] transition-all duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 fill-[#060606] text-[#060606]" />
              ) : (
                <Play className="w-7 h-7 fill-[#060606] text-[#060606] ml-1" />
              )}
            </button>

            {(isPlaying || progress > 0) && (
              <div className="absolute inset-x-4 bottom-4 z-20 bg-[#0d0d0d]/95 border border-[#242424] px-4 py-3">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] font-medium text-[#b0f127]">
                      {t.steps[activeStep].screenLabel}
                    </div>
                    <div className="text-[13px] font-medium text-white mt-0.5">
                      {t.steps[activeStep].screenHeadline}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setProgress(0);
                      setActiveStep(0);
                      setIsPlaying(false);
                    }}
                    className="p-1.5 text-[#9a9a9a] hover:text-white transition-colors cursor-pointer"
                    aria-label="Reset walkthrough"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                </div>
                <div className="mt-2.5 h-1 w-full bg-[#222222] overflow-hidden">
                  <div
                    className="h-full bg-[#b0f127] transition-[width] duration-150"
                    style={{ width: `${Math.min(100, progress)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* Right Half: 3-Step Interactive Accordion */}
          <div className="flex flex-col divide-y divide-[#1f1f1f]">
            {t.steps.map((step, index) => {
              const isOpen = activeStep === index;
              return (
                <div
                  key={step.title}
                  className={`flex-1 flex flex-col justify-center px-7 sm:px-9 transition-colors duration-150 ${
                    isOpen ? 'py-8 bg-[#080808]' : 'py-7 hover:bg-white/[0.015]'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => {
                      setUserLockedStep(true);
                      setActiveStep(index);
                    }}
                    aria-expanded={isOpen}
                    className="w-full flex items-start gap-5 text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
                  >
                    <StepIcon index={index} active={isOpen} />

                    <div className="flex-1 min-w-0 pt-1">
                      <div className="flex items-center justify-between gap-4">
                        <h3 className="font-display text-[17px] sm:text-[18px] font-medium text-white tracking-[-0.01em]">
                          {step.title}
                        </h3>
                        <span className="shrink-0" aria-hidden="true">
                          {isOpen ? (
                            <Minus className="w-4 h-4 text-[#d4d4d4]" strokeWidth={1.75} />
                          ) : (
                            <Plus className="w-4 h-4 text-[#b0f127]" strokeWidth={1.75} />
                          )}
                        </span>
                      </div>

                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.div
                            key={step.title}
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                            className="overflow-hidden"
                          >
                            <p className="mt-3 pr-6 text-[13.5px] leading-[1.68] text-[#9e9e9e]">
                              {step.description}
                            </p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Centered CTA */}
        <ScrollReveal delay={0.12} y={14} className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={onOpenProposal}
            className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-9 py-4 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            {t.cta}
          </button>
        </ScrollReveal>
      </div>
    </section>
  );
}
