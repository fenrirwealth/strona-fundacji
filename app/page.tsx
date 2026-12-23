import { Header } from '@/components/header';
import { Partners } from '@/components/partners';
import { Footer } from '@/components/footer';
import { NewsletterSignup } from '@/components/newsletter-signup';
import { IndependenceDay } from '@/components/independence-day';
import { ChristmasPlacement } from '@/components/christmas-placement';
import { Hero } from '@/components/Hero';
import { ChristmasWorkshop } from '@/components/christmas-workshop';
import { ChristmasCampaign } from '@/components/christmas-campaign';
import { ChristmasGifts, ChristmasHighlight } from '@/components/christmas-gifts';
import { ChristmasSupporter } from '@/components/christmas-supporter';
import { StoryGrid } from '@/components/StoryGrid';
import { DonationCard } from '@/components/DonationCard';
import { GuidesSection } from '@/components/GuidesSection';
import CinematicBackground from '@/components/webgl/CinematicBackgroundLoader';

export default function Home() {
  return <>
    <CinematicBackground />
    <div className="cinematic-noise" aria-hidden="true" />
    <Header variant="dark" />
    <main id="main" className="cinematic-home relative z-10 overflow-clip">
      <IndependenceDay />
      <ChristmasPlacement />
      <Hero />
      <ChristmasCampaign />
      <ChristmasHighlight
        id="oterra"
        partnerLink={{ href: 'https://www.linkedin.com/company/oterra/', label: 'Oterra na LinkedIn' }}
        slug="oterra-listy-do-mikolaja"
        aspect="aspect-video"
        action="Zobacz zdjęcia i podziękowanie"
      />
      <ChristmasHighlight
        id="umyslownik"
        slug="umyslownik-wspiera-swiateczna-zbiorke"
        aspect="aspect-[40/21]"
        action="Poznaj Umysłownik"
      />
      <ChristmasGifts />
      <ChristmasSupporter />
      <ChristmasWorkshop />
      <StoryGrid />
      <GuidesSection />
      <DonationCard />
      <NewsletterSignup />
      <section className="relative overflow-hidden border-y border-white/10 bg-[#101b2d]/95 px-5 py-20 text-cream sm:px-10 lg:px-16 lg:py-28 xl:px-24"><div className="pointer-events-none absolute -right-52 -top-72 h-[620px] w-[620px] rounded-full border border-gold/15 shadow-[0_0_0_80px_rgba(216,174,99,.025),0_0_0_160px_rgba(255,255,255,.018)]" aria-hidden="true" /><div className="relative mx-auto grid max-w-content items-end gap-12 lg:grid-cols-[1fr_auto]"><div><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-gold">Współpraca z biznesem</p><h2 className="max-w-4xl font-display text-5xl font-medium leading-[.96] tracking-[-.035em] text-cream sm:text-7xl">Twoja firma. <span className="text-gold">Realna pomoc.</span> Przez cały rok.</h2><p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Darowizny, zbiórki i wolontariat pracowniczy — wybierzmy wspólnie formę, która najlepiej wykorzysta możliwości Państwa zespołu.</p></div><a href="/dla-firm" className="inline-flex min-h-14 items-center justify-center gap-5 rounded-full border border-gold/45 bg-gold/10 px-8 text-sm font-bold uppercase tracking-[.14em] text-gold transition hover:bg-gold hover:text-night">Dla firm <span aria-hidden="true">→</span></a></div></section>
      <section id="partnerstwo" className="cinematic-partners relative px-5 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24"><div className="mx-auto max-w-content">
        <div className="max-w-3xl"><p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-gold">Zaufanie budowane działaniem</p><h2 className="font-display text-5xl font-medium leading-[.96] tracking-[-.035em] text-cream sm:text-6xl">Pomagamy razem z ludźmi, którzy wierzą w konkretną zmianę.</h2><p className="mt-7 max-w-2xl text-base leading-8 text-white/60">Dołącz jako darczyńca, wolontariusz albo partner. Każda współpraca zaczyna się od rozmowy.</p><a href="/kontakt?temat=chce-pomoc#formularz" className="mt-8 inline-flex min-h-14 items-center justify-center rounded-full border border-gold/45 bg-gold/10 px-8 text-sm font-bold uppercase tracking-[.14em] text-gold transition hover:bg-gold hover:text-night">Porozmawiajmy</a></div>
        <Partners />
      </div></section>
    </main>
    <Footer variant="dark" />
  </>;
}

