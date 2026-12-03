'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';

/** Content is visible in SSR and without JS; motion only enhances it. */
export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  void delay;
  return <div className={className}>{children}</div>;
}

/** Screen readers receive the final number, never every animation frame. */
export function Counter({ value, prefix = '', suffix = '' }: { value: number; prefix?: string; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry?.isIntersecting) return;
      observer.disconnect();
      const start = performance.now(), duration = 1600;
      // Ta sama krzywa co wcześniej: szybki start, łagodne wyhamowanie.
      const ease = (t: number) => 1 - Math.pow(1 - t, 3);
      const step = (now: number) => {
        const t = Math.min(1, (now - start) / duration);
        setDisplay(Math.round(value * ease(t)));
        if (t < 1) frame = requestAnimationFrame(step);
      };
      setDisplay(0);
      frame = requestAnimationFrame(step);
    }, { threshold: .6 });
    observer.observe(el);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref}><span className="sr-only">{prefix}{value.toLocaleString('pl-PL')}{suffix}</span><span aria-hidden="true"><span className="counter-prefix">{prefix}</span>{display.toLocaleString('pl-PL')}<span className="counter-suffix">{suffix}</span></span></span>;
}
