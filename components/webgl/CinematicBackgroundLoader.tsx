'use client';

import dynamic from 'next/dynamic';
import { useEffect, useState, type ReactElement } from 'react';

// three.js + @react-three to ok. 300 KB skompresowanego JS. Ladujemy je osobnym
// chunkiem i tylko tam, gdzie efekt ma sens: na telefonach tlo zostaje statyczne,
// a na komputerach scena startuje dopiero po wyrenderowaniu strony, zeby nie
// konkurowala z glowna trescia (LCP).
const CinematicBackground = dynamic(() => import('./CinematicBackground'), { ssr: false });

const DESKTOP_QUERY = '(min-width: 768px)';

function shouldLoadScene(): boolean {
  if (!window.matchMedia(DESKTOP_QUERY).matches) return false;
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
  const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  if (connection?.saveData) return false;
  return supportsWebGL();
}

// Bez WebGL (wyłączona akceleracja, stary sprzęt) three.js rzuca nieobsłużony wyjątek; zostaje statyczne tło.
function supportsWebGL(): boolean {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function CinematicBackgroundLoader(): ReactElement {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!shouldLoadScene()) return;
    const start = () => setEnabled(true);
    const idle = (window as Window & { requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number }).requestIdleCallback;
    if (idle) {
      const handle = idle(start, { timeout: 2500 });
      return () => (window as Window & { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(handle);
    }
    const timer = window.setTimeout(start, 1200);
    return () => window.clearTimeout(timer);
  }, []);

  // To samo tlo co w scenie (bg-night), wiec przejscie jest niewidoczne.
  return enabled
    ? <CinematicBackground />
    : <div className="pointer-events-none fixed inset-0 z-0 bg-night" aria-hidden="true" />;
}
