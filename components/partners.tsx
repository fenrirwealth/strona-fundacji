'use client';
import { useEffect, useState } from 'react';
import { partners } from '@/lib/content';

/** Tempo jak wcześniej (ok. 23 px/s): pętla = szerokość jednej grupy logotypów. */
const SLOT_WIDTH = 260;
const SPEED_PX_PER_S = 23;

/**
 * Nieskończona taśma logotypów jako animacja CSS (kompozytor, bez JS w każdej klatce).
 * Ma jawną pauzę, zatrzymuje się przy najechaniu i fokusie, a kopia logotypów jest ukryta przed czytnikami.
 */
export function Partners() {
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setReduced(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  const duration = `${Math.round((partners.length * SLOT_WIDTH) / SPEED_PX_PER_S)}s`;
  return <div className="partners-block"><div className="flex flex-wrap items-end justify-between gap-6"><div><p className="eyebrow">Firmy, które dołączyły do pomocy</p><h3>Zaufali nam</h3></div><button className="marquee-toggle" onClick={() => setPaused(!paused)} aria-pressed={paused} disabled={reduced}>{reduced ? 'Animacja wyłączona' : paused ? 'Wznów animację →' : 'Wstrzymaj animację Ⅱ'}</button></div><p className="editorial-note">Dziękujemy firmom i organizacjom, które wspierały nasze działania. Logotypy pochodzą z archiwum Fundacji.</p><div className={`partner-window ${reduced ? 'is-static' : ''} ${paused ? 'is-paused' : ''}`} tabIndex={0} role="region" aria-label="Logotypy partnerów z archiwum Fundacji"><div className="partner-belt" style={{ ['--partners-duration' as string]: duration }}><ul className="partner-group">{partners.map(partner => <li className="partner-slot" key={partner.name}><img src={partner.logo} alt={partner.name} width="180" height="66" loading="lazy" /></li>)}</ul><ul className="partner-group partner-copy" aria-hidden="true" inert>{partners.map(partner => <li className="partner-slot" key={partner.name}><img src={partner.logo} alt="" width="180" height="66" loading="lazy" /></li>)}</ul></div></div></div>;
}
