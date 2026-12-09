import {
  useRef,
  useEffect,
  useState,
  type ReactNode,
  type PointerEvent,
  type CSSProperties,
} from 'react';
import { ArrowUp } from 'lucide-react';
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValue,
  useMotionValueEvent,
  useInView,
  useReducedMotion,
} from 'motion/react';
import { smoothScrollTo } from '../utils/smoothScroll';

export const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

/**
 * Effect 1 (Smooth Scroll): Subtle 2px spring-driven top reading progress bar.
 * Fixed position with zero layout impact.
 */
export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2px] bg-[#b0f127] origin-left z-50 pointer-events-none"
      style={{ scaleX }}
    />
  );
}

/**
 * Dynamic Floating Scroll-to-Top button with live circular page-scroll progress ring.
 * Appears smoothly as soon as the user scrolls down and stays visible across all sections.
 */
export function FloatingScrollToTop({ hidden = false }: { hidden?: boolean }) {
  const prefersReduced = useReducedMotion();
  const { scrollY, scrollYProgress } = useScroll();
  const [visible, setVisible] = useState(false);

  const pathLength = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 180);
  });

  const shouldShow = visible && !hidden;

  return (
    <AnimatePresence>
      {shouldShow && (
        <motion.button
          type="button"
          onClick={() => smoothScrollTo(0)}
          aria-label="Back to top"
          title="Back to top"
          initial={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.88 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={prefersReduced ? { opacity: 0 } : { opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
          className="group fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full bg-[#0e0e0e]/95 backdrop-blur-md hover:bg-[#161616] flex items-center justify-center text-white hover:text-[#b0f127] shadow-[0_12px_32px_rgba(0,0,0,0.75)] transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b0f127]"
        >
          <svg
            className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none"
            viewBox="0 0 48 48"
            aria-hidden="true"
          >
            <circle
              cx="24"
              cy="24"
              r="21.5"
              fill="none"
              stroke="#262626"
              strokeWidth="2"
            />
            {prefersReduced ? (
              <circle
                cx="24"
                cy="24"
                r="21.5"
                fill="none"
                stroke="#b0f127"
                strokeWidth="2"
                strokeLinecap="round"
              />
            ) : (
              <motion.circle
                cx="24"
                cy="24"
                r="21.5"
                fill="none"
                stroke="#b0f127"
                strokeWidth="2"
                strokeLinecap="round"
                style={{ pathLength }}
              />
            )}
          </svg>
          <ArrowUp
            className="w-4 h-4 relative z-10 transition-transform duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5"
            strokeWidth={2.2}
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

/**
 * Effect 2 (Texto por Máscara): Masked line-by-line typographic reveal.
 * Preserves exact block flow, line-height, and descenders via overflow-hidden clip mask.
 */
interface MaskedLineProps {
  children: ReactNode;
  delay?: number;
  immediate?: boolean;
  className?: string;
}

export function MaskedLine({
  children,
  delay = 0,
  immediate = false,
  className = '',
}: MaskedLineProps) {
  const prefersReduced = useReducedMotion();
  const maskRef = useRef<HTMLSpanElement>(null);
  const inView = useInView(maskRef, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <span className={`block ${className}`}>{children}</span>;
  }

  const isVisible = immediate || inView;

  return (
    <span ref={maskRef} className="block overflow-hidden pb-[0.07em] -mb-[0.07em]">
      <motion.span
        className={`block will-change-transform ${className}`}
        initial={{ y: '105%', opacity: 0 }}
        animate={isVisible ? { y: '0%', opacity: 1 } : { y: '105%', opacity: 0 }}
        transition={{
          duration: 0.72,
          delay,
          ease: EDITORIAL_EASE,
        }}
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Effect 3 (Foto Viva): Living Photo / Artwork container.
 * Combines subtle scroll-linked parallax + micro-zoom, gentle interactive 3D pointer tilt,
 * and a soft specular light sheen on hover — with zero change to outer layout dimensions.
 */
interface LivingMediaProps {
  children: ReactNode;
  className?: string;
  parallaxDistance?: number;
  tiltMax?: number;
  clipOverflow?: boolean;
  subtleZoom?: boolean;
  sheen?: boolean;
  style?: CSSProperties;
}

export function LivingMedia({
  children,
  className = '',
  parallaxDistance = 14,
  tiltMax = 3.2,
  clipOverflow = false,
  subtleZoom = true,
  sheen = true,
  style,
}: LivingMediaProps) {
  const prefersReduced = useReducedMotion();
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const scrollY = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [parallaxDistance, -parallaxDistance]
  );
  const scrollScale = useTransform(
    scrollYProgress,
    [0, 0.5, 1],
    prefersReduced || !subtleZoom ? [1, 1, 1] : [1.045, 1.01, 1.03]
  );

  const rawRotateX = useMotionValue(0);
  const rawRotateY = useMotionValue(0);
  const [hovered, setHovered] = useState(false);

  const rotateX = useSpring(rawRotateX, { stiffness: 180, damping: 22 });
  const rotateY = useSpring(rawRotateY, { stiffness: 180, damping: 22 });

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (prefersReduced || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    rawRotateY.set((px - 0.5) * tiltMax * 2);
    rawRotateX.set((0.5 - py) * tiltMax * 2);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    rawRotateX.set(0);
    rawRotateY.set(0);
  };

  return (
    <div
      ref={containerRef}
      onPointerEnter={() => setHovered(true)}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative ${clipOverflow ? 'overflow-hidden' : ''} ${className}`}
      style={{ perspective: 1000, ...style }}
    >
      <motion.div
        className="w-full h-full will-change-transform"
        style={{
          y: scrollY,
          scale: scrollScale,
          rotateX: prefersReduced ? 0 : rotateX,
          rotateY: prefersReduced ? 0 : rotateY,
          transformStyle: 'preserve-3d',
        }}
      >
        {children}
      </motion.div>

      {sheen && !prefersReduced && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: hovered ? 1 : 0,
            background:
              'radial-gradient(340px circle at 50% 40%, rgba(176, 241, 39, 0.08), transparent 70%)',
          }}
        />
      )}
    </div>
  );
}

/**
 * Effect 4 (Scrollytelling): Scroll-linked spatial depth layer for floating UI cards & 3D elements.
 */
interface ScrollParallaxProps {
  children: ReactNode;
  className?: string;
  offsetY?: number;
  rotateRange?: [number, number];
  ariaHidden?: boolean;
}

export function ScrollParallax({
  children,
  className = '',
  offsetY = 20,
  rotateRange,
  ariaHidden,
}: ScrollParallaxProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced ? [0, 0] : [offsetY, -offsetY]
  );

  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    prefersReduced || !rotateRange ? [0, 0] : rotateRange
  );

  return (
    <motion.div
      ref={ref}
      aria-hidden={ariaHidden}
      className={`will-change-transform ${className}`}
      style={{ y, rotate }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Effect 4 (Scrollytelling): Progressive content reveal synchronized with scroll entry.
 */
interface ScrollRevealProps {
  children: ReactNode;
  delay?: number;
  y?: number;
  immediate?: boolean;
  className?: string;
}

export function ScrollReveal({
  children,
  delay = 0,
  y = 18,
  immediate = false,
  className = '',
}: ScrollRevealProps) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });

  if (prefersReduced) {
    return <div className={className}>{children}</div>;
  }

  const isVisible = immediate || inView;

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={{ opacity: 0, y }}
      animate={isVisible ? { opacity: 1, y: 0 } : { opacity: 0, y }}
      transition={{ duration: 0.65, delay, ease: EDITORIAL_EASE }}
    >
      {children}
    </motion.div>
  );
}

/**
 * Effect 4 (Scrollytelling): Numeric count-up when metric tiles scroll into view.
 */
export function AnimatedMetricValue({ value }: { value: string }) {
  const prefersReduced = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 'some' });
  const [display, setDisplay] = useState(value);

  useEffect(() => {
    const parsed = Number.parseFloat(value);
    if (prefersReduced || Number.isNaN(parsed) || parsed === 0) {
      setDisplay(value);
      return;
    }
    if (!inView) {
      setDisplay(value.includes('.') ? '0.0' : '0');
      return;
    }

    const decimals = value.includes('.') ? value.split('.')[1].length : 0;
    const duration = 900;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = parsed * eased;
      setDisplay(decimals > 0 ? current.toFixed(decimals) : Math.round(current).toString());
      if (progress < 1) {
        frame = window.requestAnimationFrame(tick);
      } else {
        setDisplay(value);
      }
    };

    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [inView, value, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {display}
    </span>
  );
}
