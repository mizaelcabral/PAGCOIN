import { useState } from 'react';
import { Check, Search, Menu } from 'lucide-react';
import { motion } from 'motion/react';
import { MaskedLine, ScrollParallax, ScrollReveal, EDITORIAL_EASE } from './MotionPrimitives';
import { PixIcon, UsdtIcon } from './CurrencyIcons';
import type { TranslationContent } from '../i18n/translations';

interface WalletFeatureSectionProps {
  t: TranslationContent['wallet'];
  onOpenProposal: () => void;
}

type Timeframe = '1D' | '7D' | '1M' | '6M' | '1Y';

const CHART_SERIES: Record<
  Timeframe,
  { points: string; area: string; dotX: number; dotY: number; valueOffset: number }
> = {
  '1D': {
    points:
      '0,124 14,98 34,98 54,78 72,96 86,96 106,80 124,80 142,60 166,94 182,94 210,48 228,48 242,26 258,26 274,6',
    area: '0,124 14,98 34,98 54,78 72,96 86,96 106,80 124,80 142,60 166,94 182,94 210,48 228,48 242,26 258,26 274,6 274,132 0,132',
    dotX: 142,
    dotY: 60,
    valueOffset: 0,
  },
  '7D': {
    points: '0,112 22,102 44,108 66,84 92,84 114,68 142,52 170,74 196,56 226,38 250,32 274,16',
    area: '0,112 22,102 44,108 66,84 92,84 114,68 142,52 170,74 196,56 226,38 250,32 274,16 274,132 0,132',
    dotX: 142,
    dotY: 52,
    valueOffset: 410,
  },
  '1M': {
    points: '0,118 28,90 54,94 82,70 110,76 142,46 176,62 204,40 238,24 274,10',
    area: '0,118 28,90 54,94 82,70 110,76 142,46 176,62 204,40 238,24 274,10 274,132 0,132',
    dotX: 142,
    dotY: 46,
    valueOffset: 920,
  },
  '6M': {
    points: '0,122 36,104 68,88 102,92 142,54 180,44 214,32 246,18 274,8',
    area: '0,122 36,104 68,88 102,92 142,54 180,44 214,32 246,18 274,8 274,132 0,132',
    dotX: 142,
    dotY: 54,
    valueOffset: 1580,
  },
  '1Y': {
    points: '0,126 42,110 78,96 112,72 142,50 184,38 220,22 252,14 274,5',
    area: '0,126 42,110 78,96 112,72 142,50 184,38 220,22 252,14 274,5 274,132 0,132',
    dotX: 142,
    dotY: 50,
    valueOffset: 2450,
  },
};

function AssetIcon({ symbol }: { symbol: string }) {
  const isPix = symbol === 'ETH' || symbol === 'DAI';
  return (
    <span className="w-7 h-7 rounded-full border border-[#3a3a3a] bg-[#0e0e0e] flex items-center justify-center text-white shrink-0">
      {isPix ? <PixIcon size={12} /> : <UsdtIcon size={13} />}
    </span>
  );
}

export function WalletFeatureSection({ t, onOpenProposal }: WalletFeatureSectionProps) {
  const [timeframe, setTimeframe] = useState<Timeframe>('1D');
  const [selectedSymbol, setSelectedSymbol] = useState<string>('BTC');

  const activeAsset =
    t.assets.find((asset) => asset.symbol === selectedSymbol) ?? t.assets[0];
  const chart = CHART_SERIES[timeframe];

  const baseNumber = Number(activeAsset.tooltipValue.replace(/[^0-9]/g, ''));
  const formattedTooltip = `$${(baseNumber + chart.valueOffset).toLocaleString('en-US')}`;

  return (
    <section
      id="wallet-section"
      aria-labelledby="wallet-feature-heading"
      className="w-full bg-[#141414] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-16 lg:gap-8">
          {/* Left Copy Column */}
          <div className="lg:col-span-5">
            <h2
              id="wallet-feature-heading"
              className="font-display font-medium text-[clamp(2.25rem,3.9vw,3.35rem)] leading-[1.12] tracking-[-0.025em] text-white"
            >
              <MaskedLine delay={0}>{t.line1}</MaskedLine>
              <MaskedLine delay={0.1}>
                {t.line2Prefix}
                <span className="text-[#b0f127]">{t.line2Accent}</span>
              </MaskedLine>
            </h2>

            <ScrollReveal delay={0.15}>
              <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[390px]">
                {t.description}
              </p>
            </ScrollReveal>

            <ul className="mt-7 space-y-4">
              {t.bullets.map((benefit, idx) => (
                <ScrollReveal key={benefit} delay={0.2 + idx * 0.07} y={12}>
                  <li className="flex items-center gap-3.5 text-[15px] font-medium text-white">
                    <span
                      className="w-[22px] h-[22px] rounded-full bg-[#b0f127] flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Check className="w-3.5 h-3.5 text-[#060606]" strokeWidth={3} />
                    </span>
                    <span>{benefit}</span>
                  </li>
                </ScrollReveal>
              ))}
            </ul>

            <ScrollReveal delay={0.36} y={14}>
              <div className="mt-9">
                <button
                  type="button"
                  onClick={onOpenProposal}
                  className="bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-medium text-[14px] px-9 py-4 leading-none transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                >
                  {t.cta}
                </button>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Composition: Floating Chart Card + 3D Coin + iPhone Mockup */}
          <div className="lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[540px] min-h-[510px] sm:min-h-[550px] flex items-center justify-end">
              {/* iPhone Mockup */}
              <div className="relative z-10 w-[275px] sm:w-[295px] rounded-[42px] p-[3px] bg-gradient-to-b from-[#6a6a6a] via-[#3a3a3a] to-[#5a5a5a] shadow-[0_32px_70px_rgba(0,0,0,0.85)]">
                <div className="rounded-[39px] bg-[#060606] p-[8px]">
                  <div className="rounded-[32px] bg-[#060606] px-4 pt-3 pb-4 overflow-hidden">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-1 text-[10px] font-semibold text-white">
                      <span className="tabular-nums">9:41</span>
                      <div className="w-[74px] h-[20px] rounded-full bg-black border border-[#141414] flex items-center justify-end pr-2">
                        <span className="w-2 h-2 rounded-full bg-[#101828] border border-[#1d2939]" />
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
                        <div className="w-[17px] h-[9px] rounded-[2.5px] border border-white/60 p-[1.5px] flex items-center">
                          <div className="w-full h-full bg-white rounded-[1px]" />
                        </div>
                      </div>
                    </div>

                    {/* App Header */}
                    <div className="mt-4 flex items-center justify-between px-1">
                      <Search className="w-3.5 h-3.5 text-[#d4d4d4]" strokeWidth={1.8} />
                      <span className="font-display text-[12px] font-medium text-white">
                        {t.phoneTitle}
                      </span>
                      <Menu className="w-4 h-4 text-[#d4d4d4]" strokeWidth={1.8} />
                    </div>

                    {/* Segregated Balance */}
                    <div className="mt-5 text-center">
                      <div className="font-display text-[28px] font-semibold tracking-[-0.02em] text-white tabular-nums leading-tight">
                        $48,296.24
                      </div>
                      <div className="mt-1 text-[9.5px] tabular-nums">
                        <span className="text-[#b0f127]">+$12,480</span>{' '}
                        <span className="text-[#8a8a8a]">(</span>
                        <span className="text-[#b0f127]">↑ 12.4%</span>
                        <span className="text-[#8a8a8a]">)</span>{' '}
                        <span className="text-[#cccccc]">{t.allTime}</span>
                      </div>

                      {/* Convert & Settle Buttons */}
                      <div className="mt-4 flex items-center justify-center gap-2.5">
                        <button
                          type="button"
                          onClick={onOpenProposal}
                          className="bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] text-[10px] font-semibold px-5 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t.depositBtn}
                        </button>
                        <button
                          type="button"
                          onClick={onOpenProposal}
                          className="border border-[#505050] hover:border-white text-white text-[10px] font-medium px-5 py-2 rounded-full transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t.withdrawBtn}
                        </button>
                      </div>
                    </div>

                    {/* Unit Wallets List */}
                    <div className="mt-6">
                      <div className="text-[11px] font-medium text-white mb-2.5 px-0.5">
                        {t.assetsLabel}
                      </div>
                      <div className="rounded-xl border border-[#1b1b1b] bg-[#0a0a0a] divide-y divide-[#171717]">
                        {t.assets.map((asset) => {
                          const isSelected = asset.symbol === activeAsset.symbol;
                          return (
                            <button
                              key={asset.symbol}
                              type="button"
                              onClick={() => setSelectedSymbol(asset.symbol)}
                              className={`w-full px-3 py-2.5 flex items-center justify-between text-left transition-colors cursor-pointer ${
                                isSelected ? 'bg-white/[0.04]' : 'hover:bg-white/[0.02]'
                              }`}
                            >
                              <div className="flex items-center gap-2.5 min-w-0">
                                <AssetIcon symbol={asset.symbol} />
                                <div className="min-w-0">
                                  <div className="text-[10.5px] font-medium text-white leading-tight truncate">
                                    {asset.name}
                                  </div>
                                  <div className="text-[8.5px] text-[#7a7a7a] leading-tight mt-0.5">
                                    USDT · KYC
                                  </div>
                                </div>
                              </div>
                              <div className="text-right tabular-nums shrink-0">
                                <div className="text-[10.5px] font-medium text-white leading-tight">
                                  {asset.balance}
                                </div>
                                <div className="text-[8.5px] text-[#9e9e9e] leading-tight mt-0.5">
                                  <span className="text-[#b0f127]">↑</span> {asset.change}
                                </div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Overlapping Conversion Chart Card — Scrollytelling depth */}
              <ScrollParallax
                offsetY={20}
                className="absolute left-0 sm:left-2 top-[72px] sm:top-[82px] z-20 w-[268px] sm:w-[305px] rounded-2xl bg-[#141414] border border-[#242424] shadow-[0_24px_65px_rgba(0,0,0,0.88)] p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2.5">
                    <AssetIcon symbol={activeAsset.symbol} />
                    <div>
                      <div className="text-[12.5px] font-medium text-white leading-tight">
                        {activeAsset.name}
                      </div>
                      <div className="text-[10px] text-[#808080] leading-tight mt-0.5">
                        BRL / USDT
                      </div>
                    </div>
                  </div>
                  <div className="text-right tabular-nums">
                    <div className="text-[13px] font-medium text-white leading-tight">
                      {activeAsset.spotPrice}
                    </div>
                    <div className="text-[10.5px] text-[#a5a5a5] leading-tight mt-1">
                      <span className="text-[#b0f127]">↑</span> {activeAsset.change}
                    </div>
                  </div>
                </div>

                {/* Line Chart */}
                <div className="mt-6 relative h-[138px] w-full">
                  <svg
                    viewBox="0 0 274 132"
                    className="w-full h-full overflow-visible"
                    aria-label={`${activeAsset.name} settlement chart`}
                  >
                    <defs>
                      <linearGradient id="oncoinLineArea" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#b0f127" stopOpacity="0.11" />
                        <stop offset="100%" stopColor="#b0f127" stopOpacity="0" />
                      </linearGradient>
                    </defs>

                    {[46, 92, 138, 184, 230].map((x) => (
                      <line
                        key={`v-${x}`}
                        x1={x}
                        y1="0"
                        x2={x}
                        y2="132"
                        stroke="#202020"
                        strokeWidth="0.8"
                      />
                    ))}

                    {[20, 56, 92, 128].map((y) => (
                      <line
                        key={`h-${y}`}
                        x1="0"
                        y1={y}
                        x2="274"
                        y2={y}
                        stroke="#222222"
                        strokeWidth="0.8"
                        strokeDasharray="3 4"
                      />
                    ))}

                    <polygon points={chart.area} fill="url(#oncoinLineArea)" />

                    <polyline
                      fill="none"
                      stroke="#b0f127"
                      strokeWidth="1.25"
                      strokeLinejoin="miter"
                      points={chart.points}
                    />

                    <circle
                      cx={chart.dotX}
                      cy={chart.dotY}
                      r="5.5"
                      fill="#b0f127"
                      fillOpacity="0.22"
                    />
                    <circle cx={chart.dotX} cy={chart.dotY} r="2.8" fill="#b0f127" />
                  </svg>

                  <div
                    className="absolute -translate-x-1/2 -translate-y-full pointer-events-none bg-white text-[#060606] font-display font-semibold text-[11px] px-3 py-1 rounded-full shadow-[0_8px_20px_rgba(0,0,0,0.45)] tabular-nums transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
                    style={{
                      left: `${(chart.dotX / 274) * 100}%`,
                      top: `${(chart.dotY / 132) * 100 - 10}%`,
                    }}
                  >
                    {formattedTooltip}
                  </div>
                </div>

                {/* Timeframe Controls */}
                <div className="mt-3 flex items-center justify-between text-[10px] text-[#7c7c7c]">
                  {(['1D', '7D', '1M', '6M', '1Y'] as Timeframe[]).map((tf) => (
                    <button
                      key={tf}
                      type="button"
                      onClick={() => setTimeframe(tf)}
                      className={`relative px-1.5 py-0.5 transition-colors cursor-pointer ${
                        timeframe === tf ? 'text-white font-medium' : 'hover:text-[#c8c8c8]'
                      }`}
                    >
                      {tf}
                      {timeframe === tf && (
                        <motion.span
                          layoutId="wallet-tf-underline"
                          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                          className="absolute left-1 right-1 -bottom-0.5 h-[1.5px] bg-[#b0f127]"
                        />
                      )}
                    </button>
                  ))}
                </div>
              </ScrollParallax>

              {/* Floating 3D Isometric USDT Coin — Scrollytelling depth */}
              <ScrollParallax
                offsetY={-26}
                rotateRange={[-6, 6]}
                ariaHidden={true}
                className="absolute left-[155px] sm:left-[182px] bottom-[36px] sm:bottom-[42px] z-30 w-[108px] h-[116px] pointer-events-none select-none drop-shadow-[0_18px_28px_rgba(0,0,0,0.7)]"
              >
                <svg viewBox="0 0 120 130" fill="none" className="w-full h-full">
                  <ellipse
                    cx="63"
                    cy="64"
                    rx="37"
                    ry="51"
                    transform="rotate(-24 63 64)"
                    fill="#b0f127"
                    stroke="#060606"
                    strokeWidth="2"
                  />
                  <ellipse
                    cx="56"
                    cy="66"
                    rx="36"
                    ry="50"
                    transform="rotate(-24 56 66)"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="1.8"
                  />
                  <g transform="translate(56 66) rotate(-24) scale(0.84, 1) translate(-56 -66)">
                    {/* Bold USDT Tether symbol */}
                    <rect x="35" y="42" width="42" height="8.5" rx="1" fill="#060606" />
                    <rect x="51" y="49" width="10" height="40" rx="1" fill="#060606" />
                    <path
                      d="M48.5 58.2C38.5 59.3 31.5 62.6 31.5 66.8C31.5 71.5 42.5 75.2 56 75.2C69.5 75.2 80.5 71.5 80.5 66.8C80.5 62.6 73.5 59.3 63.5 58.2"
                      stroke="#060606"
                      strokeWidth="5.2"
                      strokeLinecap="round"
                      fill="none"
                    />
                  </g>
                </svg>
              </ScrollParallax>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
