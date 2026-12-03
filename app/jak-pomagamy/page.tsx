import type { Metadata } from 'next';
import { HelpHero } from '@/components/how-we-help/HelpHero';
import { JoinActionCTA } from '@/components/how-we-help/JoinActionCTA';
import { PillarsStack } from '@/components/how-we-help/PillarsStack';
import { SupportGuide } from '@/components/how-we-help/SupportGuide';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';

export const metadata: Metadata = {
  title: 'Jak pomóc dzieciom z domów dziecka i rodzin | Lepszy Dom Lepsze Jutro',
  description: 'Jak pomóc dzieciom z domów dziecka i rodzin zastępczych: darowizna, potrzebne rzeczy, wolontariat w Warszawie, zbiórka w firmie. Sprawdź, od czego zacząć.',
  alternates: { canonical: '/jak-pomagamy' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: '/jak-pomagamy',
    siteName: 'Fundacja Lepszy Dom Lepsze Jutro',
    title: 'Jak pomóc dzieciom z domów dziecka i rodzin | Lepszy Dom Lepsze Jutro',
    description: 'Jak pomóc dzieciom z domów dziecka i rodzin zastępczych: darowizna, potrzebne rzeczy, wolontariat w Warszawie, zbiórka w firmie. Sprawdź, od czego zacząć.',
    images: [{
      url: '/assets/generated/hero-wolontariusze-v1.webp',
      width: 1448,
      height: 1086,
      alt: 'Wolontariusze przygotowujący wsparcie dla dzieci i rodzin',
    }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Jak pomóc dzieciom z domów dziecka i rodzin | Lepszy Dom Lepsze Jutro',
    description: 'Jak pomóc dzieciom z domów dziecka i rodzin zastępczych: darowizna, potrzebne rzeczy, wolontariat w Warszawie, zbiórka w firmie. Sprawdź, od czego zacząć.',
    images: ['/assets/generated/hero-wolontariusze-v1.webp'],
  },
};

export default function HowWeHelpPage() {
  return <>
    <Header variant="dark" />
    <main id="main" className="relative z-10 overflow-clip bg-night text-cream">
      <HelpHero />
      <PillarsStack />
      <SupportGuide />
      <JoinActionCTA />
    </main>
    <Footer variant="dark" />
  </>;
}
