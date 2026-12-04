'use client';

import React, { useEffect, useLayoutEffect, useRef } from 'react';

const useIsomorphicLayoutEffect =
  typeof window !== 'undefined' ? useLayoutEffect : useEffect;

type RevealEntry = {
  reveal: () => void;
};

// Un único observador + barrido pasivo compartido para toda la página (0 elementos atascados en saltos rápidos)
const pendingElements = new Map<HTMLElement, RevealEntry>();
let sharedObserver: IntersectionObserver | null = null;
let scrollListenerAttached = false;
let scrollRafId: number | null = null;

function revealIfReached(el: HTMLElement, entry: RevealEntry, thresholdRatio: number) {
  const rect = el.getBoundingClientRect();
  if (rect.top <= window.innerHeight * thresholdRatio) {
    entry.reveal();
    unregisterElement(el);
  }
}

function sweepPending() {
  scrollRafId = null;
  pendingElements.forEach((entry, el) => {
    revealIfReached(el, entry, 0.93);
  });
}

function handlePassiveScroll() {
  if (scrollRafId !== null) return;
  scrollRafId = window.requestAnimationFrame(sweepPending);
}

function syncScrollListener() {
  if (pendingElements.size > 0 && !scrollListenerAttached) {
    scrollListenerAttached = true;
    window.addEventListener('scroll', handlePassiveScroll, { passive: true });
    window.addEventListener('resize', handlePassiveScroll, { passive: true });
  } else if (pendingElements.size === 0 && scrollListenerAttached) {
    scrollListenerAttached = false;
    window.removeEventListener('scroll', handlePassiveScroll);
    window.removeEventListener('resize', handlePassiveScroll);
    if (scrollRafId !== null) {
      window.cancelAnimationFrame(scrollRafId);
      scrollRafId = null;
    }
  }
}

function getObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') {
    return null;
  }
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const ioEntry of entries) {
          const el = ioEntry.target as HTMLElement;
          const record = pendingElements.get(el);
          if (!record) continue;
          if (ioEntry.isIntersecting || ioEntry.boundingClientRect.top <= window.innerHeight * 0.93) {
            record.reveal();
            unregisterElement(el);
          }
        }
      },
      { rootMargin: '0px 0px -7% 0px', threshold: 0.01 }
    );
  }
  return sharedObserver;
}

function registerElement(el: HTMLElement, reveal: () => void) {
  pendingElements.set(el, { reveal });
  getObserver()?.observe(el);
  syncScrollListener();
}

function unregisterElement(el: HTMLElement) {
  pendingElements.delete(el);
  sharedObserver?.unobserve(el);
  syncScrollListener();
}

export type ScrollRevealVariant = 'up' | 'heading' | 'scale' | 'fade';

interface ScrollRevealProps {
  children: React.ReactNode;
  variant?: ScrollRevealVariant;
  delay?: number;
  className?: string;
}

export function ScrollReveal({
  children,
  variant = 'up',
  delay = 0,
  className = '',
}: ScrollRevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useIsomorphicLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;

    // Sin soporte de IntersectionObserver o ya dentro/encima del viewport: visible de inmediato
    if (
      typeof IntersectionObserver === 'undefined' ||
      el.getBoundingClientRect().top <= window.innerHeight * 0.95
    ) {
      el.dataset.reveal = 'settled';
      return;
    }

    el.dataset.reveal = 'hidden';

    let settleTimer: number | null = null;
    const onTransitionEnd = (e: TransitionEvent) => {
      if (e.target === el && e.propertyName === 'opacity') {
        el.dataset.reveal = 'settled';
        el.removeEventListener('transitionend', onTransitionEnd);
      }
    };

    const triggerReveal = () => {
      el.addEventListener('transitionend', onTransitionEnd);
      el.dataset.reveal = 'visible';
      // Respaldo para liberar will-change si el navegador omite transitionend
      settleTimer = window.setTimeout(() => {
        el.dataset.reveal = 'settled';
        el.removeEventListener('transitionend', onTransitionEnd);
      }, delay + 900);
    };

    registerElement(el, triggerReveal);

    return () => {
      unregisterElement(el);
      el.removeEventListener('transitionend', onTransitionEnd);
      if (settleTimer !== null) window.clearTimeout(settleTimer);
    };
  }, [delay]);

  return (
    <div
      ref={ref}
      data-sr-variant={variant}
      style={delay > 0 ? ({ '--nv-sr-delay': `${delay}ms` } as React.CSSProperties) : undefined}
      className={className ? `nv-sr ${className}` : 'nv-sr'}
    >
      {children}
    </div>
  );
}
