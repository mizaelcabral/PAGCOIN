import { useState } from 'react';
import { ArrowRight, Code2 } from 'lucide-react';
import { LivingMedia, MaskedLine, ScrollReveal } from './MotionPrimitives';
import type { TranslationContent } from '../i18n/translations';

interface DownloadBannerSectionProps {
  t: TranslationContent['downloadBanner'];
  onOpenProposal: () => void;
  onOpenApiDocs: () => void;
}

function highlightPixUsdt(text: string) {
  return text.split(/(PIX|USDT)/g).map((part, idx) =>
    part === 'PIX' || part === 'USDT' ? (
      <span key={`${part}-${idx}`} className="text-[#b0f127]">
        {part}
      </span>
    ) : (
      part
    )
  );
}

export function DownloadBannerSection({
  t,
  onOpenProposal,
  onOpenApiDocs,
}: DownloadBannerSectionProps) {
  const [imageFailed, setImageFailed] = useState(false);

  return (
    <section
      id="download-banner"
      aria-labelledby="download-banner-heading"
      className="w-full bg-[#141414] text-white relative overflow-hidden"
    >
      <div
        className="pointer-events-none absolute inset-y-0 right-0 w-full lg:w-[58%] opacity-70"
        aria-hidden="true"
      >
        <svg className="w-full h-full">
          <defs>
            <pattern
              id="downloadBannerIsoGrid"
              width="124"
              height="72"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M62 0L124 36L62 72L0 36Z"
                fill="none"
                stroke="#1f1f1f"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="downloadBannerGridFade" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#141414" stopOpacity="1" />
              <stop offset="35%" stopColor="#141414" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="100%" height="100%" fill="url(#downloadBannerIsoGrid)" />
          <rect width="100%" height="100%" fill="url(#downloadBannerGridFade)" />
        </svg>
      </div>

      <div className="max-w-[1140px] mx-auto px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-10 lg:gap-4">
          <div className="lg:col-span-6 pt-16 pb-4 lg:py-24 relative z-20">
            <h2
              id="download-banner-heading"
              className="font-display font-medium text-[clamp(2.15rem,3.8vw,3.15rem)] leading-[1.13] tracking-[-0.025em] text-white"
            >
              <MaskedLine delay={0}>
                {highlightPixUsdt(`${t.line1Accent}${t.line1Suffix}`)}
              </MaskedLine>
              <MaskedLine delay={0.1}>{highlightPixUsdt(t.line2)}</MaskedLine>
            </h2>

            <ScrollReveal delay={0.14}>
              <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[405px]">
                {t.description}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.22} y={14}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onOpenProposal}
                  className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-7 py-4 leading-none inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  <span>{t.primaryCta}</span>
                  <ArrowRight className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>

                <button
                  type="button"
                  onClick={onOpenApiDocs}
                  className="bg-transparent hover:bg-white/[0.04] active:bg-white/[0.08] text-white font-medium text-[14px] px-7 py-4 leading-none border border-[#737373] hover:border-white inline-flex items-center gap-2.5 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
                >
                  <span>{t.secondaryCta}</span>
                  <Code2 className="w-4 h-4 shrink-0" strokeWidth={2} />
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Isometric Laptop Artwork Preserved — Foto Viva */}
          <div className="lg:col-span-6 flex justify-center lg:justify-end self-stretch items-end">
            <LivingMedia
              parallaxDistance={14}
              tiltMax={3.2}
              subtleZoom={false}
              sheen={false}
              className="w-full max-w-[560px] lg:w-[114%] lg:-mr-14 relative"
            >
              {!imageFailed ? (
                <img
                  src="/assets/coinpag-laptop-pix-usdt.png"
                  alt="Isometric COINPAG operations laptop displaying balance, 3D bar charts, cards, and stacked PIX and USDT coins"
                  referrerPolicy="no-referrer"
                  onError={() => setImageFailed(true)}
                  className="w-full h-auto block select-none"
                  draggable={false}
                />
              ) : (
                <div className="w-full aspect-[566/400] border border-[#242424] bg-[#0e0e0e] flex flex-col items-center justify-center p-8 my-8 text-center">
                  <span className="font-display text-xl font-semibold text-[#b0f127]">
                    COINPAG PIX &amp; USDT
                  </span>
                </div>
              )}
            </LivingMedia>
          </div>
        </div>
      </div>
    </section>
  );
}
