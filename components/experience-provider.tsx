'use client';
import type { ReactNode } from 'react';
import { SmoothScroll } from './SmoothScroll';
import { PageTransition } from './transitions/PageTransition';
import 'lenis/dist/lenis.css';

/** Globalne opakowanie: przewijanie i nawigacja. Ustawienia animacji komponentów są w MotionScope przy komponentach, które go używają. */
export function ExperienceProvider({ children }: { children: ReactNode }) {
  return <SmoothScroll><PageTransition>{children}</PageTransition></SmoothScroll>;
}
