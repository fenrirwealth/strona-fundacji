import { ChristmasPlacement } from '@/components/christmas-placement';
import type { Metadata } from 'next';
import { ArchiveHero } from '@/components/archive/ArchiveHero';
import { HybridFilmstrip } from '@/components/archive/HybridFilmstrip';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

import { news } from '@/lib/content';

const materials = [
  ['plecak-pelen-odwagi', 'Plecak pełen odwagi'],
  ['swiateczne-paczki', 'Świąteczne paczki'],
  ['pomoc-po-powodzi', 'Pomoc po powodzi'],
  ['zebrane-dary', 'Zebrane dary'],
  ['za-kulisami-dzialan', 'Za kulisami działań'],
];

export const metadata: Metadata = {
  title: 'Archiwum działań | Fundacja Lepszy Dom Lepsze Jutro',
  description:
    'Poznaj archiwalne akcje Fundacji Lepszy Dom Lepsze Jutro i wróć do historii pomocy, które powstały dzięki wspólnemu zaangażowaniu.',
  alternates: { canonical: '/archiwum' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: '/archiwum',
    siteName: 'Fundacja Lepszy Dom Lepsze Jutro',
    title: 'Zapisane w czasie.',
    description: 'Każda akcja to setki uśmiechów. Przeżyjmy to jeszcze raz.',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Zapisane w czasie.',
    description: 'Archiwum działań Fundacji Lepszy Dom Lepsze Jutro.',
  },
};

export default function ArchivePage() {
  return (
    <>
      <Header variant="dark" />
      <main id="main" className="bg-[#050505] min-h-screen text-white overflow-hidden">
        <ArchiveHero />
        <HybridFilmstrip />
        <ChristmasPlacement archive />
        <section className="mx-auto max-w-6xl px-6 py-20 sm:px-12" aria-labelledby="archive-index">
          <h2 id="archive-index" className="font-display">Relacje i materiały Fundacji</h2>
          <div className="mt-12 grid gap-12 md:grid-cols-2">
            {[
              { heading: 'Relacje z 2026 roku', entries: news.map(({ href, title }) => ({ href, title })) },
              { heading: 'Zdjęcia i grafiki z archiwum', entries: materials.map(([slug, title]) => ({ href: '/archiwum/' + slug, title })) },
            ].map(({ heading, entries }) => (
              <nav key={heading} aria-label={heading}>
                <h3 className="eyebrow">{heading}</h3>
                <ul>
                  {entries.map(({ href, title }) => (
                    <li key={href} className="border-t border-white/15">
                      <a className="flex items-center justify-between gap-5 py-4 hover:text-gold" href={href}>
                        {title}<span aria-hidden="true" className="text-gold">→</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </section>
      </main>
      <Footer variant="dark" />
    </>
  );
}
