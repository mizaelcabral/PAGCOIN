import { MaskedLine, ScrollReveal } from './MotionPrimitives';
import type { TranslationContent } from '../i18n/translations';

interface TestimonialsSectionProps {
  t: TranslationContent['testimonials'];
  onOpenProposal: () => void;
}

type TestimonialItem = TranslationContent['testimonials']['columns'][number][number];

function MonochromeAvatar({ variant }: { variant: TestimonialItem['avatarVariant'] }) {
  return (
    <div
      className="w-10 h-10 rounded-full bg-[#1a1a1a] border border-[#2a2a2a] overflow-hidden shrink-0 flex items-end justify-center"
      aria-hidden="true"
    >
      <svg viewBox="0 0 40 40" className="w-full h-full">
        <defs>
          <radialGradient id={`avbg-${variant}`} cx="50%" cy="35%" r="65%">
            <stop offset="0%" stopColor="#2e2e2e" />
            <stop offset="100%" stopColor="#121212" />
          </radialGradient>
        </defs>
        <rect width="40" height="40" fill={`url(#avbg-${variant})`} />
        <path
          d="M7 40C7.5 31.8 13.2 27.5 20 27.5C26.8 27.5 32.5 31.8 33 40H7Z"
          fill={variant === 'longHair' ? '#dcdcdc' : variant === 'beard' ? '#c8c8c8' : '#3a3a3a'}
        />
        <path d="M16.5 27.8L20 33L23.5 27.8" fill="#181818" opacity="0.5" />

        {variant === 'longHair' && (
          <path
            d="M11 18C11 10.8 14.8 7.5 20 7.5C25.2 7.5 29 10.8 29 18L30 29H10L11 18Z"
            fill="#1c1c1c"
          />
        )}
        {variant === 'bob' && (
          <path
            d="M11.5 17.5C11.5 11.2 15 8 20 8C25 8 28.5 11.2 28.5 17.5L28 25.5H12L11.5 17.5Z"
            fill="#202020"
          />
        )}

        <rect x="17.2" y="23" width="5.6" height="5.5" rx="2" fill="#bdbdbd" />
        <ellipse cx="20" cy="17.5" rx="6.6" ry="7.8" fill="#d8d8d8" />

        {variant === 'beard' && (
          <>
            <path
              d="M13.2 16.5C13.2 11.5 16 8.5 20 8.5C24 8.5 26.8 11.5 26.8 16.5C25.2 13.2 14.8 13.2 13.2 16.5Z"
              fill="#1e1e1e"
            />
            <path
              d="M14 19.5C14.8 24.4 17.2 25.8 20 25.8C22.8 25.8 25.2 24.4 26 19.5C24.2 21.5 22.4 22.3 20 22.3C17.6 22.3 15.8 21.5 14 19.5Z"
              fill="#242424"
            />
          </>
        )}
        {variant === 'shortHair' && (
          <path
            d="M13.3 16.2C13.5 10.8 16.2 8.2 20 8.2C23.8 8.2 26.5 10.8 26.7 16.2C25 12.6 22.8 11.8 20 11.8C17.2 11.8 15 12.6 13.3 16.2Z"
            fill="#222222"
          />
        )}
        {variant === 'glasses' && (
          <>
            <path
              d="M13.4 15.5C13.6 10.8 16.2 8.5 20 8.5C23.8 8.5 26.4 10.8 26.6 15.5C24.4 12.6 15.6 12.6 13.4 15.5Z"
              fill="#1f1f1f"
            />
            <rect
              x="14.6"
              y="15.8"
              width="4.5"
              height="3.2"
              rx="1"
              fill="none"
              stroke="#181818"
              strokeWidth="1"
            />
            <rect
              x="20.9"
              y="15.8"
              width="4.5"
              height="3.2"
              rx="1"
              fill="none"
              stroke="#181818"
              strokeWidth="1"
            />
            <line x1="19.1" y1="17.2" x2="20.9" y2="17.2" stroke="#181818" strokeWidth="1" />
          </>
        )}
        {variant === 'cap' && (
          <path
            d="M13 14.8C13.5 10 16.4 8 20 8C23.6 8 26.5 10 27 14.8H13Z"
            fill="#2a2a2a"
          />
        )}
        {variant === 'longHair' && (
          <path
            d="M13.5 15.5C15.5 11.8 21.5 11 26.5 15.5C25.5 10.2 22.8 8.5 20 8.5C16.2 8.5 14 11 13.5 15.5Z"
            fill="#1b1b1b"
          />
        )}
        {variant === 'bob' && (
          <path
            d="M13.4 15.2C15.4 11.6 23 11.4 26.6 15.2C25.6 10.2 23 8.5 20 8.5C16.5 8.5 14 10.8 13.4 15.2Z"
            fill="#202020"
          />
        )}

        <circle cx="17.3" cy="17.4" r="0.85" fill="#1e1e1e" />
        <circle cx="22.7" cy="17.4" r="0.85" fill="#1e1e1e" />
      </svg>
    </div>
  );
}

function TestimonialCard({ item }: { item: TestimonialItem }) {
  return (
    <article className="rounded-xl border border-[#1f1f1f] bg-[#060606] p-7 transition-colors duration-150 hover:border-[#323232]">
      <h3 className="font-display text-[17px] font-medium text-white tracking-[-0.015em] leading-snug">
        {item.title}
      </h3>
      <p className="mt-3 text-[13.5px] leading-[1.68] text-[#9a9a9a]">{item.quote}</p>

      <div className="mt-6 flex items-center gap-3">
        <MonochromeAvatar variant={item.avatarVariant} />
        <div className="min-w-0">
          <div className="text-[13px] font-medium text-white leading-tight truncate">
            {item.name}
          </div>
          <div className="text-[12px] text-[#b0f127] leading-tight mt-1 truncate">
            {item.handle}
          </div>
        </div>
      </div>
    </article>
  );
}

export function TestimonialsSection({ t, onOpenProposal }: TestimonialsSectionProps) {
  const columns = [
    { id: 'col-1', items: t.columns[0], animClass: 'testimonial-scroll-col-1', offsetClass: 'md:pt-8' },
    { id: 'col-2', items: t.columns[1], animClass: 'testimonial-scroll-col-2', offsetClass: 'md:pt-0' },
    { id: 'col-3', items: t.columns[2], animClass: 'testimonial-scroll-col-3', offsetClass: 'md:pt-8' },
  ];

  return (
    <section
      id="testimonials-section"
      aria-labelledby="testimonials-heading"
      className="w-full bg-[#060606] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1040px] mx-auto px-6 lg:px-8">
        <div className="text-center max-w-[680px] mx-auto">
          <h2
            id="testimonials-heading"
            className="font-display font-medium text-[clamp(1.8rem,3.6vw,3.05rem)] leading-[1.13] tracking-[-0.025em] text-white"
          >
            <MaskedLine delay={0} className="sm:whitespace-nowrap">
              {t.line1}
            </MaskedLine>
            <MaskedLine delay={0.1} className="sm:whitespace-nowrap">
              {t.line2Prefix}
              <span className="text-[#b0f127]">{t.line2Accent}</span>
            </MaskedLine>
          </h2>

          <ScrollReveal delay={0.16}>
            <p className="mt-4 text-[14px] leading-[1.68] text-[#9e9e9e] max-w-[460px] mx-auto">
              {t.description}
            </p>
          </ScrollReveal>
        </div>

        {/* 3-Column Vertical Scrolling Carousel Stage */}
        <div className="mt-12 relative h-[520px] sm:h-[550px] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
            {columns.map((col, colIndex) => (
              <div
                key={col.id}
                className={`testimonial-column relative h-full overflow-hidden ${
                  colIndex > 0 ? 'hidden md:block' : 'block'
                } ${col.offsetClass}`}
              >
                <div
                  className={`testimonial-scroll-track ${col.animClass} flex flex-col will-change-transform`}
                >
                  <div className="flex flex-col gap-6 pb-6">
                    {col.items.map((item) => (
                      <TestimonialCard key={item.id} item={item} />
                    ))}
                  </div>
                  <div className="flex flex-col gap-6 pb-6" aria-hidden="true">
                    {col.items.map((item) => (
                      <TestimonialCard key={`${item.id}-dup`} item={item} />
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div
            className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-[#060606] to-transparent z-10"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-gradient-to-t from-[#060606] via-[#060606]/90 to-transparent z-10"
            aria-hidden="true"
          />
        </div>

        <ScrollReveal delay={0.1} y={14} className="mt-8 flex justify-center relative z-20">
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
