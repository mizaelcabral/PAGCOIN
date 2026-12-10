import Lenis from 'lenis';
import { flushSync } from 'react-dom';

let lenisInstance: Lenis | null = null;
let rafId: number | null = null;

function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function initSmoothScroll(): () => void {
  if (typeof window === 'undefined' || prefersReducedMotion()) {
    return () => {};
  }

  const lenis = new Lenis({
    duration: 1.15,
    easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    wheelMultiplier: 0.95,
    touchMultiplier: 1.4,
    autoRaf: false,
  });

  lenisInstance = lenis;

  const raf = (time: number) => {
    lenis.raf(time);
    rafId = window.requestAnimationFrame(raf);
  };
  rafId = window.requestAnimationFrame(raf);

  return () => {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lenis.destroy();
    lenisInstance = null;
  };
}

export function setSmoothScrollLocked(locked: boolean): void {
  if (!lenisInstance) return;
  if (locked) {
    lenisInstance.stop();
  } else {
    lenisInstance.start();
  }
}

export function smoothScrollTo(
  target: string | number,
  offsetOrOptions: number | { offset?: number; immediate?: boolean } = 0
): void {
  if (typeof window === 'undefined') return;

  const offset =
    typeof offsetOrOptions === 'number' ? offsetOrOptions : (offsetOrOptions.offset ?? 0);
  const immediate =
    typeof offsetOrOptions === 'number' ? false : Boolean(offsetOrOptions.immediate);

  if (lenisInstance && !prefersReducedMotion()) {
    if (typeof target === 'number') {
      lenisInstance.scrollTo(target, immediate ? { immediate: true } : { duration: 1.1 });
      return;
    }
    const el = document.getElementById(target.replace(/^#/, ''));
    if (el) {
      lenisInstance.scrollTo(
        el,
        immediate ? { offset, immediate: true } : { offset, duration: 1.15 }
      );
    }
    return;
  }

  const behavior: ScrollBehavior = immediate || prefersReducedMotion() ? 'auto' : 'smooth';
  if (typeof target === 'number') {
    window.scrollTo({ top: target, behavior });
  } else {
    const el = document.getElementById(target.replace(/^#/, ''));
    el?.scrollIntoView({ behavior });
  }
}

type ViewTransitionDoc = Document & {
  startViewTransition?: (updateCallback: () => void) => {
    finished: Promise<void>;
    ready: Promise<void>;
    updateCallbackDone: Promise<void>;
  };
};

export function runViewTransition(update: () => void): void {
  if (typeof document === 'undefined' || prefersReducedMotion()) {
    update();
    return;
  }

  const doc = document as ViewTransitionDoc;
  if (typeof doc.startViewTransition === 'function') {
    try {
      doc.startViewTransition(() => {
        flushSync(() => {
          update();
        });
      });
      return;
    } catch {
      // Fallback safely if another transition is active
    }
  }

  update();
}
