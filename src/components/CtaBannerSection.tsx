import { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { LivingMedia, MaskedLine, ScrollReveal } from './MotionPrimitives';
import ctaPixUsdtImg from '../assets/images/oncoin_cta_pix_usdt_1796775352514.jpg';
import type { TranslationContent } from '../i18n/translations';

interface CtaBannerSectionProps {
  t: TranslationContent['limeBanner'];
  onOpenProposal: () => void;
  onOpenApiDocs: () => void;
}

export function CtaBannerSection({ t, onOpenProposal, onOpenApiDocs }: CtaBannerSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="cta-banner"
      aria-labelledby="cta-banner-heading"
      className="w-full bg-[#b0f127] text-[#060606] overflow-hidden"
    >
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-6">
          {/* Left Flush Top-to-Bottom Isometric Illustration Preserved — Foto Viva */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start self-stretch items-end">
            {!imageFailed ? (
              <LivingMedia
                parallaxDistance={12}
                tiltMax={3}
                subtleZoom={false}
                sheen={false}
                className="w-full max-w-[420px] lg:max-w-[465px]"
              >
                <img
                  src={ctaPixUsdtImg}
                  alt="Isometric COINPAG mobile wallet showcasing USDT settlement card, portfolio chart, and floating PIX and USDT coins"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-auto block select-none"
                  draggable={false}
                />
              </LivingMedia>
            ) : (
              <div className="w-full max-w-[420px] aspect-square border border-[#060606]/25 flex flex-col items-center justify-center p-8 my-8 text-center">
                <span className="font-display text-xl font-semibold text-[#060606]">
                  COINPAG PIX &amp; USDT
                </span>
              </div>
            )}
          </div>

          {/* Right Copy + Primary Proposal & Sandbox Buttons */}
          <div className="lg:col-span-6 pb-16 pt-2 lg:py-24 lg:pl-4">
            <h2
              id="cta-banner-heading"
              className="font-display font-medium text-[clamp(2.15rem,3.8vw,3.15rem)] leading-[1.12] tracking-[-0.025em] text-[#060606]"
            >
              <MaskedLine delay={0}>{t.line1}</MaskedLine>
              <MaskedLine delay={0.1}>{t.line2}</MaskedLine>
            </h2>

            <ScrollReveal delay={0.14}>
              <p className="mt-5 text-[14.5px] leading-[1.68] text-[#1f2908] max-w-[430px]">
                {t.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22} y={14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenProposal}
                  className="bg-[#060606] hover:bg-[#1a1a1a] active:bg-black text-[#b0f127] font-medium text-[14px] px-7 py-4 leading-none inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606]"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onOpenApiDocs}
                  className="bg-transparent hover:bg-[#060606]/[0.07] active:bg-[#060606]/[0.12] text-[#060606] font-medium text-[14px] px-7 py-4 leading-none border border-[#060606]/70 hover:border-[#060606] inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#060606]"
                >
                  <span>{t.secondaryCta}</span>
                  <Code2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
