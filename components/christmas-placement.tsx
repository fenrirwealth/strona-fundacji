'use client';

import { useLayoutEffect, useState } from 'react';
import { ChristmasLetter } from './christmas-letter';

// Midnight in Warsaw. Keep the shared URL alive after the homepage feature ends.
const archiveAt = Date.parse('2026-12-28T00:00:00+01:00');

export function ChristmasPlacement({ archive = false }: { archive?: boolean }) {
  const [visible, setVisible] = useState(false);
  useLayoutEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    function update() {
      clearTimeout(timer);
      const remaining = archiveAt - Date.now();
      setVisible(archive === (remaining <= 0));
      if (remaining > 0) timer = setTimeout(update, Math.min(remaining, 86400000));
    }
    update();
    window.addEventListener('pageshow', update);
    document.addEventListener('visibilitychange', update);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('pageshow', update);
      document.removeEventListener('visibilitychange', update);
    };
  }, [archive]);

  if (!visible) return null;
  if (!archive) return <ChristmasLetter seasonal />;
  return <a className="mx-auto my-12 flex max-w-5xl flex-col items-center gap-6 px-6 text-center hover:text-gold md:flex-row md:gap-10 md:text-left"
    href="/aktualnosci/boze-narodzenie-2026">
    <img width="1774" height="887" src="/assets/kampanie/bn2026/szopka-1774.webp" alt="" className="w-full rounded-xl md:w-1/2" loading="lazy" />
    <div>
      <span className="text-sm uppercase tracking-widest text-gold">2026 · <span>List od Fundacji</span></span>
      <h2 className="my-4 font-display text-4xl">Spokojnych Świąt Bożego Narodzenia</h2>
      <span className="text-gold"><span>Przejdź do kartki</span> →</span>
    </div>
  </a>;
}
