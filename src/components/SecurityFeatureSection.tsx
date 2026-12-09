import { useState } from 'react';
import { Search, Menu, ArrowLeft, ShieldCheck } from 'lucide-react';
import {
  MaskedLine,
  ScrollParallax,
  ScrollReveal,
  AnimatedMetricValue,
} from './MotionPrimitives';
import type { TranslationContent } from '../i18n/translations';

interface SecurityFeatureSectionProps {
  t: TranslationContent['security'];
}

export function SecurityFeatureSection({ t }: SecurityFeatureSectionProps) {
  const [pin, setPin] = useState<string>('');
  const [lastPressed, setLastPressed] = useState<string>('1');
  const [statusKind, setStatusKind] = useState<'none' | 'success' | 'minError' | 'resent'>('none');

  const handleKeyPress = (key: string) => {
    setStatusKind('none');
    if (key === 'back') {
      setPin((prev) => prev.slice(0, -1));
      setLastPressed('back');
      return;
    }
    if (key === '.') {
      setLastPressed('.');
      return;
    }
    setLastPressed(key);
    setPin((prev) => (prev.length < 6 ? prev + key : prev));
  };

  const handleSubmitCode = () => {
    if (pin.length >= 4) {
      setStatusKind('success');
      setPin('');
    } else {
      setStatusKind('minError');
    }
  };

  const statusText =
    statusKind === 'success'
      ? t.verifySuccess
      : statusKind === 'minError'
        ? t.verifyMinError
        : statusKind === 'resent'
          ? t.verifyResent
          : null;

  const keypadRows = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', 'back'],
  ];

  return (
    <section
      id="security-section"
      aria-labelledby="security-feature-heading"
      className="w-full bg-[#141414] pt-12 pb-28 md:pt-16 md:pb-36 overflow-x-clip"
    >
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-center gap-16 lg:gap-10">
          {/* Left Column: Verification iPhone Mockup + 3D Isometric Padlock Preserved */}
          <div className="lg:col-span-6 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[430px] flex justify-center lg:justify-start lg:pl-6">
              <div className="relative z-10 w-[275px] sm:w-[295px] rounded-[42px] p-[3px] bg-gradient-to-b from-[#6a6a6a] via-[#3a3a3a] to-[#5a5a5a] shadow-[0_34px_70px_rgba(0,0,0,0.88)]">
                <div className="rounded-[39px] bg-[#060606] p-[8px]">
                  <div className="rounded-[32px] bg-[#060606] px-5 pt-3 pb-7 overflow-hidden">
                    {/* Status Bar */}
                    <div className="flex items-center justify-between px-0.5 text-[10px] font-semibold text-white">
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
                    <div className="mt-4 flex items-center justify-between">
                      <Search className="w-3.5 h-3.5 text-[#d4d4d4]" strokeWidth={1.8} />
                      <span className="font-display text-[11.5px] font-medium text-white">
                        {t.phoneTitle}
                      </span>
                      <Menu className="w-4 h-4 text-[#d4d4d4]" strokeWidth={1.8} />
                    </div>

                    {/* Shield Icon Badge */}
                    <div className="mt-7 flex justify-center">
                      <div className="w-11 h-11 rounded-full bg-white flex items-center justify-center shadow-md">
                        <ShieldCheck
                          className="w-6 h-6 text-[#060606] fill-[#060606] stroke-white"
                          strokeWidth={2.2}
                        />
                      </div>
                    </div>

                    {/* Verification Title & Subtitle */}
                    <div className="mt-5 text-center">
                      <div className="font-display text-[15px] font-semibold text-white tracking-[-0.01em]">
                        {t.verifyTitle}
                      </div>
                      <p className="mt-1.5 text-[8.5px] text-[#8a8a8a] leading-snug">
                        {statusText ? (
                          <span className="text-[#b0f127]">{statusText}</span>
                        ) : pin.length > 0 ? (
                          <span className="tracking-[0.35em] text-white font-semibold tabular-nums">
                            {'•'.repeat(pin.length)}
                          </span>
                        ) : (
                          t.verifyHint
                        )}
                      </p>
                    </div>

                    {/* Numeric Keypad */}
                    <div className="mt-6 grid grid-cols-3 gap-y-3.5 gap-x-2 text-center select-none">
                      {keypadRows.flat().map((key) => {
                        const isHighlighted = lastPressed === key && key !== '.' && key !== 'back';
                        return (
                          <button
                            key={key}
                            type="button"
                            onClick={() => handleKeyPress(key)}
                            aria-label={key === 'back' ? 'Delete digit' : `Digit ${key}`}
                            className={`w-10 h-10 mx-auto rounded-full flex items-center justify-center text-[15px] font-medium transition-colors duration-150 cursor-pointer tabular-nums ${
                              isHighlighted
                                ? 'bg-[#1c1c1c] text-white'
                                : 'text-[#d8d8d8] hover:bg-white/[0.06] hover:text-white'
                            }`}
                          >
                            {key === 'back' ? (
                              <ArrowLeft className="w-4 h-4 text-[#c8c8c8]" strokeWidth={1.75} />
                            ) : (
                              key
                            )}
                          </button>
                        );
                      })}
                    </div>

                    {/* Confirm CTA */}
                    <div className="mt-6 px-1">
                      <button
                        type="button"
                        onClick={handleSubmitCode}
                        className="w-full bg-[#b0f127] hover:bg-[#c0fb42] active:bg-[#a3e31e] text-[#060606] font-semibold text-[11px] py-3 rounded-full transition-colors cursor-pointer"
                      >
                        {t.enterCodeBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setPin('');
                          setStatusKind('resent');
                        }}
                        className="mt-3 block mx-auto text-[9px] text-[#9a9a9a] hover:text-white transition-colors cursor-pointer"
                      >
                        {t.forgotPin}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating 3D Isometric Padlock Preserved — Scrollytelling depth */}
              <ScrollParallax
                offsetY={-24}
                rotateRange={[4, -4]}
                ariaHidden={true}
                className="absolute right-1 sm:right-5 bottom-[14px] sm:bottom-[18px] z-20 w-[148px] sm:w-[164px] pointer-events-none select-none drop-shadow-[0_24px_34px_rgba(0,0,0,0.75)]"
              >
                <svg viewBox="0 0 180 230" fill="none" className="w-full h-full">
                  <path
                    d="M52 108V66C52 38 69 24 91 35L114 47C134 57 146 77 146 102V132"
                    stroke="#060606"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M52 105V66C52 44 65 32 85 41L111 54C128 63 139 80 139 102V128"
                    stroke="#171717"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                  <path
                    d="M19 98L48 82C53 79.5 59 79.5 64 82L156 130C162 133 162 139 156 142L130 156L19 98Z"
                    fill="#b0f127"
                    stroke="#060606"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <ellipse cx="56" cy="98" rx="11" ry="6.2" fill="#060606" />
                  <ellipse cx="131" cy="136" rx="11" ry="6.2" fill="#060606" />
                  <path
                    d="M45 98V68C45 41 64 25 89 37L115 50C134 60 142 78 142 102V135"
                    stroke="#060606"
                    strokeWidth="17"
                    strokeLinecap="round"
                  />
                  <path
                    d="M130 155L160 139V202C160 209 155 215 148 218L130 225V155Z"
                    fill="#060606"
                    stroke="#1c1c1c"
                    strokeWidth="1.5"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M19 98L124 152C129 154.5 132 160 132 166V218C132 225 125 229 118 225.5L26 177C21.5 174.5 19 169.5 19 164V98Z"
                    fill="#FFFFFF"
                    stroke="#060606"
                    strokeWidth="2.4"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M20.5 134L130.5 191V218C130.5 223.8 124.5 227 118.5 224L27 175.8C22.8 173.6 20.5 169 20.5 164V134Z"
                    fill="#EAEAEA"
                  />
                  <g transform="translate(75 164) skewY(27)">
                    <ellipse
                      cx="0"
                      cy="0"
                      rx="27"
                      ry="29"
                      fill="#CFCFCF"
                      stroke="#060606"
                      strokeWidth="2.4"
                    />
                    <ellipse
                      cx="-2.5"
                      cy="1"
                      rx="21.5"
                      ry="23.5"
                      fill="#FFFFFF"
                      stroke="#060606"
                      strokeWidth="2"
                    />
                    <rect x="-5.5" y="-11" width="6.5" height="22" rx="3.2" fill="#060606" />
                  </g>
                </svg>
              </ScrollParallax>
            </div>
          </div>

          {/* Right Column: Compliance & Audit Metrics */}
          <div className="lg:col-span-6 lg:pl-4">
            <h2
              id="security-feature-heading"
              className="font-display font-medium text-[clamp(2.25rem,3.9vw,3.35rem)] leading-[1.12] tracking-[-0.025em]"
            >
              <MaskedLine delay={0} className="text-[#b0f127]">
                {t.line1Accent}
              </MaskedLine>
              <MaskedLine delay={0.1} className="text-white">
                {t.line2}
              </MaskedLine>
            </h2>

            <ScrollReveal delay={0.15}>
              <p className="mt-5 text-[14.5px] leading-[1.68] text-[#a8a8a8] max-w-[435px]">
                {t.description}
              </p>
            </ScrollReveal>

            {/* 2x2 Metrics Container */}
            <ScrollReveal delay={0.22} y={20}>
              <div className="mt-9 max-w-[455px] rounded-xl border border-[#262626] bg-[#141414] shadow-[0_24px_60px_rgba(0,0,0,0.45)] overflow-hidden">
                <div className="grid grid-cols-2">
                  {t.metrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className={`py-8 px-5 text-center ${
                        idx % 2 === 0 ? 'border-r border-[#242424]' : ''
                      } ${idx < 2 ? 'border-b border-[#242424]' : ''}`}
                    >
                      <div className="font-display text-[28px] sm:text-[32px] font-semibold tracking-[-0.02em] leading-none tabular-nums">
                        <span className="text-white">
                          <AnimatedMetricValue value={metric.value} />
                        </span>
                        <span className="text-[#b0f127]">{metric.suffix}</span>
                      </div>
                      <div className="mt-2.5 text-[13px] text-[#9e9e9e]">{metric.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
