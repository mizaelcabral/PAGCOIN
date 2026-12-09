import { useState, useEffect } from 'react';
import { ArrowRight, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { LivingMedia, MaskedLine, ScrollReveal, EDITORIAL_EASE } from './MotionPrimitives';
import { runViewTransition, setSmoothScrollLocked } from '../utils/smoothScroll';
import type { TranslationContent } from '../i18n/translations';

interface LatestResourcesSectionProps {
  t: TranslationContent['resources'];
  onBrowseAllArticles: () => void;
  onOpenProposal: () => void;
}

export function LatestResourcesSection({
  t,
  onBrowseAllArticles,
  onOpenProposal,
}: LatestResourcesSectionProps) {
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const selectedArticle =
    t.articles.find((article) => article.id === selectedArticleId) ?? null;

  useEffect(() => {
    setSmoothScrollLocked(selectedArticleId !== null);
    return () => setSmoothScrollLocked(false);
  }, [selectedArticleId]);

  const openArticle = (id: string) => {
    runViewTransition(() => setSelectedArticleId(id));
  };

  const closeArticle = () => {
    runViewTransition(() => setSelectedArticleId(null));
  };

  return (
    <section
      id="resources-section"
      aria-labelledby="latest-resources-heading"
      className="w-full bg-[#060606] border-t border-[#1b1b1b] py-24 md:py-32 overflow-x-clip"
    >
      <div className="max-w-[1000px] mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5 mb-12">
          <h2
            id="latest-resources-heading"
            className="font-display font-medium text-[clamp(2.15rem,3.6vw,3.1rem)] leading-[1.12] tracking-[-0.025em] text-white shrink-0"
          >
            <MaskedLine delay={0}>
              {t.titlePrefix}
              <span className="text-[#b0f127]">{t.titleAccent}</span>
            </MaskedLine>
          </h2>

          <ScrollReveal delay={0.12}>
            <p className="text-[13.5px] leading-[1.68] text-[#9e9e9e] max-w-[390px]">
              {t.description}
            </p>
          </ScrollReveal>
        </div>

        {/* Two-Column Article Cards with Existing Artwork Preserved — Foto Viva + View Transition */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {t.articles.map((article, idx) => (
            <ScrollReveal key={article.id} delay={0.08 * idx} y={20}>
              <article
                onClick={() => openArticle(article.id)}
                className="group rounded-2xl border border-[#1f1f1f] hover:border-[#343434] bg-[#080808] overflow-hidden flex flex-col h-full transition-colors duration-200 cursor-pointer"
              >
                <LivingMedia
                  clipOverflow
                  parallaxDistance={10}
                  tiltMax={2.8}
                  subtleZoom
                  sheen
                  className="relative aspect-[350/248] w-full bg-[#0c0c0c] border-b border-[#191919]"
                  style={{
                    viewTransitionName:
                      selectedArticleId === article.id ? undefined : `resource-art-${article.id}`,
                  }}
                >
                  {!failedImages[article.id] ? (
                    <img
                      src={article.image}
                      alt={article.imageAlt}
                      referrerPolicy="no-referrer"
                      onError={() =>
                        setFailedImages((prev) => ({
                          ...prev,
                          [article.id]: true,
                        }))
                      }
                      className="w-full h-full object-cover living-photo-breath transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      draggable={false}
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[#0f0f0f]">
                      <span className="font-display text-lg font-medium text-[#b0f127]">
                        {article.category}
                      </span>
                      <span className="mt-1 text-[13px] text-[#9e9e9e]">{article.title}</span>
                    </div>
                  )}
                </LivingMedia>

                <div className="p-7 sm:p-9 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-3 text-[12.5px] text-[#9a9a9a]">
                      <span>{article.category}</span>
                      <span className="w-4 h-[1px] bg-[#555555]" aria-hidden="true" />
                      <span>{article.date}</span>
                    </div>

                    <h3 className="mt-4 font-display text-[21px] sm:text-[23px] font-medium leading-[1.3] tracking-[-0.015em] text-white">
                      {article.title}
                    </h3>
                  </div>

                  <div className="mt-6">
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        openArticle(article.id);
                      }}
                      className="inline-flex items-center gap-2 text-[13.5px] font-medium text-white group-hover:text-[#b0f127] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#b0f127]"
                    >
                      <span>{t.learnMore}</span>
                      <ArrowRight
                        className="w-4 h-4 text-[#b0f127] transition-transform duration-150 group-hover:translate-x-1"
                        strokeWidth={2}
                      />
                    </button>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          ))}
        </div>

        <ScrollReveal delay={0.14} y={14} className="mt-12 flex justify-center">
          <button
            type="button"
            onClick={onBrowseAllArticles}
            className="bg-transparent hover:bg-white/[0.04] text-white font-medium text-[13.5px] px-7 py-3.5 leading-none border border-[#737373] hover:border-white transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
          >
            {t.browseAll}
          </button>
        </ScrollReveal>
      </div>

      {/* Article Reader Modal — View Transition */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            data-lenis-prevent
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4 overflow-y-auto"
            onClick={closeArticle}
            role="dialog"
            aria-modal="true"
            aria-labelledby="resource-reader-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="w-full max-w-xl bg-[#0c0c0c] border border-[#262626] overflow-hidden relative my-8"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={closeArticle}
                className="absolute top-4 right-4 z-10 w-9 h-9 bg-[#060606]/85 border border-[#2d2d2d] text-[#c8c8c8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
                aria-label={t.close}
              >
                <X className="w-4 h-4" />
              </button>

              <div
                className="aspect-[350/200] w-full bg-[#0a0a0a] overflow-hidden border-b border-[#1f1f1f]"
                style={{ viewTransitionName: `resource-art-${selectedArticle.id}` }}
              >
                <img
                  src={selectedArticle.image}
                  alt={selectedArticle.imageAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-7">
                <div className="flex items-center gap-3 text-[12.5px] text-[#9a9a9a]">
                  <span className="text-[#b0f127]">{selectedArticle.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.date}</span>
                  <span aria-hidden="true">·</span>
                  <span>{selectedArticle.readTime}</span>
                </div>

                <h3
                  id="resource-reader-title"
                  className="mt-3 font-display text-2xl font-semibold text-white tracking-tight leading-snug"
                >
                  {selectedArticle.title}
                </h3>

                <p className="mt-3 text-[14.5px] text-[#d0d0d0] leading-relaxed">
                  {selectedArticle.summary}
                </p>

                <div className="mt-4 space-y-3 text-[14px] text-[#a0a0a0] leading-relaxed">
                  {selectedArticle.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>

                <div className="mt-7 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() => {
                      closeArticle();
                      onOpenProposal();
                    }}
                    className="bg-[#b0f127] hover:bg-[#c0fb42] text-[#060606] font-medium text-[13.5px] px-7 py-3 transition-colors cursor-pointer"
                  >
                    {t.cta}
                  </button>
                  <button
                    type="button"
                    onClick={closeArticle}
                    className="text-[13.5px] text-[#a8a8a8] hover:text-white transition-colors cursor-pointer"
                  >
                    {t.close}
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
