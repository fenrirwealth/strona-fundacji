'use client';

import type Lenis from 'lenis';
import { usePathname } from 'next/navigation';
import { useEffect, useLayoutEffect, useRef, type ReactNode } from 'react';

type SmoothScrollProps = Readonly<{ children: ReactNode }>;

export function SmoothScroll({ children }: SmoothScrollProps) {
  const pathname = usePathname();
  const lenisRef = useRef<Lenis | null>(null);

  useLayoutEffect(() => {
    if (window.location.hash) return;

    window.history.scrollRestoration = 'manual';

    const resetScroll = () => {
      lenisRef.current?.scrollTo(0, { immediate: true, force: true });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    };

    resetScroll();
    const frame = window.requestAnimationFrame(resetScroll);
    return () => window.cancelAnimationFrame(frame);
  }, [pathname]);

  // GSAP + Lenis (~35 KB) ładujemy dopiero na komputerze z myszą i bez „ogranicz ruch”.
  // Na telefonach przewijanie jest natywne, więc te biblioteki nie trafiają do pobrania.
  useEffect(() => {
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !precisePointer) return;

    let cancelled = false;
    let cleanup: (() => void) | undefined;
    void Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('lenis')]).then(([{ default: gsap }, { ScrollTrigger }, { default: LenisCtor }]) => {
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const lenis = new LenisCtor({
        duration: 1.15,
        easing: (time: number) => Math.min(1, 1.001 - Math.pow(2, -10 * time)),
        smoothWheel: true,
        syncTouch: false,
        wheelMultiplier: 0.9,
        anchors: { offset: -96 },
      });
      lenisRef.current = lenis;

      const updateScrollTrigger = () => ScrollTrigger.update();
      const updateLenis = (time: number) => lenis.raf(time * 1000);
      lenis.on('scroll', updateScrollTrigger);
      gsap.ticker.add(updateLenis);
      gsap.ticker.lagSmoothing(0);
      ScrollTrigger.refresh();

      cleanup = () => {
        lenis.off('scroll', updateScrollTrigger);
        gsap.ticker.remove(updateLenis);
        lenis.destroy();
        lenisRef.current = null;
      };
    });

    return () => {
      cancelled = true;
      cleanup?.();
    };
  }, []);

  return children;
}
