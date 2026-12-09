import type { TranslationContent } from '../i18n/translations';

interface CompanyLogosProps {
  t: TranslationContent['logos'];
}

export function CompanyLogos({ t }: CompanyLogosProps) {
  return (
    <section aria-label="B2B verticals" className="w-full pt-8 pb-10">
      <div className="max-w-[1140px] mx-auto px-6 lg:px-8">
        <p className="text-center font-display text-[15px] md:text-[16px] font-medium tracking-[-0.01em] text-white mb-7">
          {t.prefix}
          <span className="text-[#b0f127]">{t.accent}</span>
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:flex lg:items-center lg:justify-between gap-x-8 gap-y-6 text-[#939393]">
          {/* Vertical 1 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="24" height="24" viewBox="0 0 28 28" fill="none" aria-hidden="true">
              <path
                d="M21.8 14C21.8 18.308 18.308 21.8 14 21.8C9.692 21.8 6.2 18.308 6.2 14C6.2 9.692 9.692 6.2 14 6.2C16.65 6.2 18.99 7.52 20.4 9.54"
                stroke="currentColor"
                strokeWidth="4.6"
                strokeLinecap="butt"
              />
              <rect x="14.5" y="11.2" width="7.2" height="5.2" fill="currentColor" />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[0]}
            </span>
          </div>

          {/* Vertical 2 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="28" height="20" viewBox="0 0 34 22" fill="none" aria-hidden="true">
              <path
                d="M9.5 20.5H25.2C29.066 20.5 32.2 17.466 32.2 13.72C32.2 10.22 29.46 7.34 25.95 7.01C24.85 3.25 21.37 0.5 17.25 0.5C12.75 0.5 9.02 3.78 8.33 8.07C4.68 8.51 1.85 11.57 1.85 15.29C1.85 18.17 4.21 20.5 7.12 20.5H9.5Z"
                fill="currentColor"
              />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[1]}
            </span>
          </div>

          {/* Vertical 3 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <path
                d="M13 2.5L23.5 13L13 23.5L2.5 13L13 2.5Z"
                stroke="currentColor"
                strokeWidth="4.2"
                strokeLinejoin="miter"
              />
              <path d="M13 13L21 5" stroke="#060606" strokeWidth="3" />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[2]}
            </span>
          </div>

          {/* Vertical 4 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <rect x="3" y="10" width="12.5" height="12.5" rx="2.5" fill="currentColor" />
              <rect x="10.5" y="3" width="12.5" height="12.5" rx="2.5" fill="currentColor" />
              <rect x="10.5" y="10" width="5" height="5.5" fill="#060606" />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[3]}
            </span>
          </div>

          {/* Vertical 5 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="23" height="23" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <path
                d="M21.2 13C21.2 17.529 17.529 21.2 13 21.2C8.471 21.2 4.8 17.529 4.8 13C4.8 8.471 8.471 4.8 13 4.8C14.78 4.8 16.43 5.367 17.78 6.33"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
              <path
                d="M13 13L21.5 4.5"
                stroke="currentColor"
                strokeWidth="3.8"
                strokeLinecap="round"
              />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[4]}
            </span>
          </div>

          {/* Vertical 6 */}
          <div className="inline-flex items-center justify-center lg:justify-start gap-2.5 transition-colors duration-150 hover:text-[#d4d4d4]">
            <svg width="22" height="22" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <circle cx="13" cy="13" r="10.2" fill="currentColor" />
              <circle cx="9.2" cy="10" r="3" fill="#060606" />
              <circle cx="16.8" cy="16" r="3" fill="#060606" />
              <path d="M5.5 18.5L20.5 7.5" stroke="#060606" strokeWidth="2.4" />
            </svg>
            <span className="font-display font-bold text-[19px] tracking-[-0.03em] leading-none">
              {t.items[5]}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
