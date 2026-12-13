import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { BackgroundPicture } from './ui/BackgroundPicture';
import type { ReactElement } from 'react';

const lines = ['Razem zmieniamy', 'jutro.'] as const;

export function Hero(): ReactElement {
  return <section className="relative flex min-h-[100svh] items-center overflow-hidden px-5 pb-16 pt-28 sm:px-10 lg:px-16 xl:px-24" aria-labelledby="hero-heading">
    <div className="absolute inset-0 z-0">
      <BackgroundPicture
        src="/assets/generated/hero-cinematic-v1.jpg"
        alt="Uśmiechnięte dziecko patrzące z nadzieją w ciepłym świetle"
        width={1672}
        height={941}
        priority
        className="absolute inset-0 h-full w-full object-cover object-[64%_center] opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,8,15,.98)_2%,rgba(5,8,15,.88)_38%,rgba(5,8,15,.24)_76%,rgba(5,8,15,.64)_100%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(5,8,15,.18),rgba(5,8,15,.04)_52%,#05080f_100%)]" />
    </div>

    <div className="relative z-10 mx-auto w-full max-w-content">
      <h1
        id="hero-heading"
        className="max-w-6xl text-balance font-display text-[clamp(3.6rem,9.5vw,9rem)] font-medium leading-[.82] tracking-[-.055em] text-cream"
      >
        <span className="mb-7 flex items-center gap-3 font-sans text-[11px] font-semibold uppercase leading-normal tracking-[.26em] text-gold sm:text-xs">
          <span className="h-px w-10 shrink-0 bg-gold sm:w-14" aria-hidden="true" />
          Fundacja pomocy dzieciom i rodzinom · Warszawa
        </span>
        {lines.map(line => <span key={line} className="block overflow-hidden pb-[.22em] -mb-[.14em]">
          <span className="block">
            {line}{' '}
          </span>
        </span>)}
      </h1>

      <div
        className="mt-8 max-w-xl sm:mt-10"
      >
        <p className="text-base leading-8 text-white/72 sm:text-lg">Wspieramy dzieci z domów dziecka i rodzin zastępczych oraz rodziny w kryzysie. Pomagamy im odzyskać bezpieczeństwo, sprawczość i wiarę, że dobra przyszłość naprawdę jest możliwa.</p>
        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            href="#swiateczna-zbiorka"
            className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[.15em] text-night shadow-glow ring-1 ring-gold/60 transition-[box-shadow,transform] hover:scale-[1.015] active:scale-[.98] hover:shadow-[0_0_34px_rgba(216,174,99,.5),0_0_100px_rgba(216,174,99,.22)]"
          >
            Świąteczna zbiórka <ArrowDown className="h-4 w-4" aria-hidden="true" />
          </a>
          <a href="https://portal.fundacjalepszydomlepszejutro.pl" className="group inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.06] px-8 py-4 text-sm font-semibold uppercase tracking-[.13em] text-white backdrop-blur-glass transition duration-300 hover:border-gold/60 hover:bg-white/[.1]">
            Portal listów <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
          </a>
        </div>
        <a href="https://www.siepomaga.pl/dzieciece-marzenia26" target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-gold underline decoration-gold/40 underline-offset-4 transition hover:text-cream">Wesprzyj świąteczne prezenty na Siepomaga.pl <ArrowUpRight className="h-4 w-4 shrink-0" aria-hidden="true" /></a>
      </div>
    </div>
  </section>;
}
