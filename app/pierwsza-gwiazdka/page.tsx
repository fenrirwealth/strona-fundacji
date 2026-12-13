import type { Metadata } from 'next';
import {
  ArrowRight,
  Boxes,
  Building2,
  CalendarClock,
  ChevronDown,
  ClipboardList,
  Gift,
  HeartHandshake,
  Mail,
  Phone,
  Sparkles,
  Warehouse,
} from 'lucide-react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { foundation } from '@/lib/content';

const title = 'Pierwsza Gwiazdka — wolontariat pracowniczy na Święta';
const description =
  'Prezenty dla dzieci z domu dziecka w programie Pierwsza Gwiazdka: poproś o aktualną listę potrzeb, przygotuj i przekaż paczkę. Świąteczny wolontariat pracowniczy Fundacji.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/pierwsza-gwiazdka' },
  openGraph: {
    type: 'website',
    locale: 'pl_PL',
    url: '/pierwsza-gwiazdka',
    siteName: 'Fundacja Lepszy Dom Lepsze Jutro',
    title: 'Pierwsza Gwiazdka — zaświeć dla nich',
    description,
    images: [
      {
        url: '/assets/generated/magiczne-swieta-v1.webp',
        width: 1448,
        height: 1086,
        alt: 'Wolontariusze pakujący świąteczny prezent — zdjęcie ilustracyjne',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: 'Pierwsza Gwiazdka — zaświeć dla nich', description },
};

const steps: [string, string, string][] = [
  ['01', 'Zgłoszenie firmy', 'Piszą Państwo do nas i określają, czym firma chce i może się podzielić. Nie narzucamy listy zakupowej ani minimalnej wartości akcji.'],
  ['02', 'Wskazanie odbiorców', 'Wskazujemy konkretnych odbiorców pomocy i ich aktualne potrzeby — po stronie firmy nie trzeba szukać placówek ani weryfikować zgłoszeń.'],
  ['03', 'Patronat i materiały', 'Obejmujemy akcję patronatem Fundacji i przekazujemy materiały informacyjne do komunikacji wewnętrznej w firmie.'],
  ['04', 'Realizacja i przekazanie', 'Pracownicy realizują zbiórkę, my koordynujemy odbiór i przekazanie darów. Na koniec przygotowujemy podsumowanie akcji.'],
];

const whatWeDo: [typeof ClipboardList, string, string][] = [
  [ClipboardList, 'Wskazujemy odbiorców', 'Dzieci i rodziny, które realnie potrzebują wsparcia w danym momencie — wraz z opisem potrzeb.'],
  [HeartHandshake, 'Obejmujemy akcję patronatem', 'Firma działa pod patronatem Fundacji, a nie samodzielnie i bez zaplecza organizacyjnego.'],
  [Boxes, 'Przyjmujemy zbiórki otwarte', 'To firma decyduje, co zbiera. Nie wymagamy sztywnej listy rzeczy ani jednego schematu paczki.'],
  [Warehouse, 'Mamy własny magazyn', 'Nadwyżki nie przepadają — przechowujemy je i przekazujemy w ciągu roku tam, gdzie są potrzebne.'],
];

const giftSteps: [string, string, string][] = [
  ['01', 'Poproś o aktualną listę potrzeb', 'Napisz lub zadzwoń pod numer 570 747 779. Wskażemy dziecko lub rodzinę i przekażemy listę z wiekiem, rozmiarami i zainteresowaniami — bez danych, po których można rozpoznać dziecko.'],
  ['02', 'Kupuj według listy', 'Wybieraj nowe rzeczy dopasowane do wieku i rozmiaru. Jeśli czegoś nie ma w sklepie albo w liście brakuje szczegółu, zapytaj o zamiennik przed zakupem.'],
  ['03', 'Zapakuj i opisz paczkę', 'Na kartonie umieść oznaczenie z listy, a nie imię i nazwisko dziecka. Kilka kartonów dla jednego dziecka ponumeruj: 1 z 2, 2 z 2.'],
  ['04', 'Przekaż paczkę', 'Termin i miejsce przekazania ustalamy z Tobą. Nie wysyłaj paczki bez potwierdzenia — przed wysyłką podamy dane odbiorcy.'],
];

const faq: [string, string][] = [
  [
    'Jak przygotować prezent dla dziecka z domu dziecka?',
    'Najpierw poproś Fundację o aktualną listę potrzeb. Kup nowe rzeczy według wieku, rozmiaru i zainteresowań z listy, zapakuj je i opisz karton oznaczeniem z listy, a termin i miejsce przekazania uzgodnij z Fundacją. Pojedynczy prezent możesz też przygotować w akcji Listy do Świętego Mikołaja.',
  ],
  [
    'Czy Pierwsza Gwiazdka to to samo co paczka świąteczna?',
    'Program ma formułę świątecznego wolontariatu pracowniczego, ale nie opiera się na jednym wzorze paczki. Fundacja wskazuje odbiorców i ich potrzeby, a firma sama decyduje o zakresie zbiórki. Dlatego mówimy o zbiórce otwartej, a nie o gotowym zestawie do skompletowania.',
  ],
  [
    'Kto jest odbiorcą pomocy?',
    'W większości są to dzieci z domów dziecka i rodzin zastępczych. Odbiorców wskazuje Fundacja na podstawie zgłoszeń i bieżącego kontaktu z placówkami oraz opiekunami.',
  ],
  [
    'Co się dzieje z rzeczami, które zostaną po akcji?',
    'Fundacja dysponuje własnym magazynem. Nadwyżki ze zbiórek przechowujemy i przekazujemy w ciągu roku — przy wyposażaniu mieszkań, przed rokiem szkolnym i w odpowiedzi na bieżące potrzeby placówek.',
  ],
  [
    'Czy darowiznę przekazaną w ramach programu można odliczyć od podatku?',
    'Darowizna na cele statutowe Fundacji może podlegać odliczeniu — limity i podstawy prawne dla CIT, PIT i ryczałtu zebraliśmy na podstronie dla firm. Fundacja nie posiada statusu organizacji pożytku publicznego, więc nie dotyczy jej mechanizm przekazania 1,5% podatku. Nieodpłatna praca i usługi nie podlegają odliczeniu.',
  ],
  [
    'Czy firma musi być duża, aby wziąć udział?',
    'Nie. Zakres ustalamy przy pierwszej rozmowie i dopasowujemy do możliwości zespołu. Kilkuosobowa firma może zrealizować akcję dla jednej rodziny.',
  ],
  [
    'Kiedy najlepiej się zgłosić?',
    'Edycja świąteczna domyka się przed Bożym Narodzeniem, dlatego im wcześniej, tym spokojniej po stronie pracowników. Zgłoszenia przyjmujemy również po Świętach — wtedy kierujemy je do działań prowadzonych w ciągu roku.',
  ],
];

const faqJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faq.map(([question, answer]) => ({
    '@type': 'Question',
    name: question,
    acceptedAnswer: { '@type': 'Answer', text: answer },
  })),
};

export default function FirstStarPage() {
  return (
    <>
      <Header variant="dark" />
      <main id="main" className="relative z-10 overflow-clip bg-night text-cream">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />

        <section className="relative overflow-hidden border-b border-gold/20 bg-[linear-gradient(125deg,#370e18,#151320_62%,#0b1423)] px-5 pb-20 pt-36 sm:px-10 lg:px-16 lg:pb-28 lg:pt-44 xl:px-24">
          <div className="absolute -right-40 -top-52 h-[560px] w-[560px] rounded-full border border-white/10 shadow-[0_0_0_80px_rgba(255,255,255,.022),0_0_0_160px_rgba(255,255,255,.015)]" aria-hidden="true" />
          <div className="relative mx-auto max-w-content">
            <nav aria-label="Okruszki" className="mb-10 text-xs text-white/50">
              <a className="underline decoration-white/25 underline-offset-4 hover:text-white" href="/">Strona główna</a>
              <span className="px-2" aria-hidden="true">›</span>
              <a className="underline decoration-white/25 underline-offset-4 hover:text-white" href="/dla-firm">Dla firm</a>
              <span className="px-2" aria-hidden="true">›</span>
              <strong className="font-semibold text-white/80">Pierwsza Gwiazdka</strong>
            </nav>
            <p className="mb-7 flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[.26em] text-gold sm:text-xs">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Program świąteczny · wolontariat pracowniczy
            </p>
            <h1 className="max-w-5xl font-display text-[clamp(3rem,7.5vw,6.5rem)] font-medium leading-[.92] tracking-[-.045em]">
              Pierwsza Gwiazdka. <span className="text-gold">Zaświeć dla nich.</span>
            </h1>
            <p className="mt-9 max-w-2xl text-base leading-8 text-white/72 sm:text-lg">
              Świąteczny program wolontariatu pracowniczego Fundacji Lepszy Dom Lepsze Jutro. Wskazujemy dzieci i rodziny, które potrzebują wsparcia, obejmujemy akcję patronatem i zajmujemy się koordynacją. Pomoc realizują pracownicy firmy.
            </p>
            <div className="mt-11 flex flex-col gap-4 sm:flex-row">
              <a
                href="/kontakt?temat=pierwsza-gwiazdka#formularz"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[.14em] transition hover:bg-cream"
                style={{ color: '#05080f' }}
              >
                Zgłoś firmę do programu <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="/dla-firm"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full border border-white/20 bg-white/[.06] px-8 py-4 text-sm font-semibold uppercase tracking-[.13em] text-white backdrop-blur-glass transition hover:border-gold/60 hover:bg-white/[.1]"
              >
                Wszystkie formy współpracy
              </a>
            </div>
          </div>
        </section>


        <section id="jak-przygotowac-prezent" className="border-b border-white/10 bg-[#0b1423] px-5 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24" aria-labelledby="prezent-heading">
          <div className="mx-auto max-w-content">
            <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em] text-gold"><Gift className="h-4 w-4" aria-hidden="true" />Prezenty dla dzieci z domu dziecka</p>
            <div className="grid items-start gap-10 lg:grid-cols-[1.1fr_.9fr]">
              <h2 id="prezent-heading" className="font-display text-5xl font-medium leading-[.98] tracking-[-.04em] sm:text-6xl">Jak przygotować prezent dla dziecka?</h2>
              <div className="rounded-2xl border border-gold/35 bg-gold/[.07] p-6 sm:p-7">
                <p className="flex items-center gap-3 text-xs font-bold uppercase tracking-[.2em] text-gold"><CalendarClock className="h-4 w-4" aria-hidden="true" />Stan akcji · grudzień 2026</p>
                <p className="mt-3 text-base leading-7 text-white/80"><strong className="text-white">Edycja świąteczna trwa.</strong> Przed zakupami napisz do nas — potwierdzimy, czy zdążymy przekazać prezent przed Świętami. Zgłoszenia po Świętach kierujemy do działań prowadzonych w ciągu roku.</p>
              </div>
            </div>
            <ol className="mt-14 grid gap-px bg-white/12 md:grid-cols-2 lg:grid-cols-4">
              {giftSteps.map(([number, heading, text]) => (
                <li key={number} className="bg-[#0b1423] p-7">
                  <span className="text-xs font-bold tracking-[.2em] text-gold">{number}</span>
                  <h3 className="mt-8 font-display text-3xl font-medium leading-tight">{heading}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{text}</p>
                </li>
              ))}
            </ol>
            <div className="mt-12 flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <a href="/kontakt?temat=paczka-swiateczna#formularz" className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-gold px-8 py-4 text-sm font-bold uppercase tracking-[.14em] transition hover:bg-cream" style={{ color: '#05080f' }}>
                Poproś o aktualną listę potrzeb <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="max-w-xl text-sm leading-7 text-white/60">
                Chcesz przygotować jeden prezent dla jednego dziecka? Wybierz list w akcji <a className="underline underline-offset-4" style={{ color: '#d8ae63' }} href="/listy-do-swietego-mikolaja">Listy do Świętego Mikołaja</a>. Więcej wskazówek: <a className="underline underline-offset-4" style={{ color: '#d8ae63' }} href="/poradniki/prezent-z-listu">prezent z listu</a> i <a className="underline underline-offset-4" style={{ color: '#d8ae63' }} href="/aktualnosci/paczka-dla-domu-dziecka">co włożyć do paczki</a>.
              </p>
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
          <div className="mx-auto max-w-content">
            <div className="grid items-end gap-8 lg:grid-cols-2">
              <div>
                <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-gold">Jak to działa</p>
                <h2 className="font-display text-5xl font-medium leading-[.98] tracking-[-.04em] sm:text-6xl">Cztery kroki, bez szukania na własną rękę.</h2>
              </div>
              <p className="max-w-xl text-base leading-8 text-white/60 lg:justify-self-end">
                Najtrudniejsza część akcji charytatywnej to zwykle ustalenie, komu i czego naprawdę brakuje. Tę część bierzemy na siebie.
              </p>
            </div>
            <ol className="mt-16 grid gap-px bg-white/12 md:grid-cols-2 lg:grid-cols-4">
              {steps.map(([number, heading, text]) => (
                <li key={number} className="min-h-64 bg-night p-7">
                  <span className="text-xs font-bold tracking-[.2em] text-gold">{number}</span>
                  <h3 className="mt-14 font-display text-3xl font-medium leading-tight">{heading}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/55">{text}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="border-y border-white/10 bg-[#0b1423] px-5 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
          <div className="mx-auto max-w-content">
            <p className="mb-5 text-xs font-bold uppercase tracking-[.24em] text-gold">Co bierzemy na siebie</p>
            <h2 className="max-w-3xl font-display text-5xl font-medium leading-[.98] tracking-[-.04em] sm:text-6xl">Firma daje zaangażowanie. Resztę organizujemy my.</h2>
            <div className="mt-14 grid gap-px overflow-hidden border border-white/12 bg-white/12 lg:grid-cols-2">
              {whatWeDo.map(([Icon, heading, text]) => (
                <article key={heading} className="bg-[#0b1423] p-7 transition hover:bg-white/[.04] sm:p-10">
                  <span className="grid h-12 w-12 place-items-center rounded-full border border-gold/40 text-gold">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-9 font-display text-3xl font-medium leading-tight tracking-[-.025em]">{heading}</h3>
                  <p className="mt-4 text-sm leading-7 text-white/60">{text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="px-5 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
          <div className="mx-auto grid max-w-content gap-16 lg:grid-cols-[.72fr_1.28fr] lg:gap-24">
            <div>
              <span className="grid h-14 w-14 place-items-center rounded-full border border-gold/40 text-gold">
                <Gift className="h-6 w-6" aria-hidden="true" />
              </span>
              <p className="mb-5 mt-9 text-xs font-bold uppercase tracking-[.24em] text-gold">Pytania firm</p>
              <h2 className="font-display text-5xl font-medium leading-[.98] tracking-[-.04em] sm:text-6xl">Zanim się zgłoszą.</h2>
              <p className="mt-6 text-sm leading-7 text-white/60">
                Jeśli czegoś tu brakuje, wystarczy napisać lub zadzwonić — odpowiemy konkretnie na sytuację firmy.
              </p>
            </div>
            <div className="space-y-3">
              {faq.map(([question, answer], index) => (
                <details key={question} className="group border border-white/14 bg-white/[.04]" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 p-6 font-semibold">
                    <span>{question}</span>
                    <ChevronDown className="h-4 w-4 shrink-0 text-gold transition group-open:rotate-180" aria-hidden="true" />
                  </summary>
                  <div className="border-t border-white/10 p-6 text-sm leading-7 text-white/65">{answer}</div>
                </details>
              ))}
              <p className="px-2 pt-4 text-xs leading-6 text-white/45">
                Informacje podatkowe mają charakter ogólny. Szczegóły rozliczenia warto potwierdzić z księgowością lub doradcą podatkowym.
              </p>
            </div>
          </div>
        </section>

        <section className="relative overflow-hidden border-t border-gold/20 bg-[linear-gradient(125deg,#123d32,#101b2d_70%)] px-5 py-20 sm:px-10 lg:px-16 lg:py-28 xl:px-24">
          <div className="relative mx-auto grid max-w-content items-end gap-12 lg:grid-cols-[1fr_auto]">
            <div>
              <p className="mb-5 flex items-center gap-3 text-xs font-bold uppercase tracking-[.24em] text-[#efd49a]">
                <CalendarClock className="h-4 w-4" aria-hidden="true" />
                Edycja świąteczna
              </p>
              <h2 className="max-w-4xl font-display text-5xl font-medium leading-[.95] tracking-[-.04em] sm:text-7xl">
                Zgłoszenie zajmuje jedną wiadomość.
              </h2>
              <p className="mt-7 max-w-2xl text-base leading-8 text-white/72">
                Napiszą Państwo, czym firma chce się podzielić. My wskażemy odbiorców, przygotujemy patronat i komplet materiałów, a po akcji — podsumowanie do komunikacji wewnętrznej.
              </p>
            </div>
            <div className="flex flex-col gap-4 lg:items-end">
              <a
                href="/kontakt?temat=pierwsza-gwiazdka#formularz"
                className="inline-flex min-h-14 items-center justify-center gap-4 rounded-full bg-gold px-8 text-sm font-bold transition hover:bg-[#efd49a]"
                style={{ color: '#101b2d' }}
              >
                Zgłoś firmę <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                className="inline-flex items-center gap-2 text-sm text-white/72 underline decoration-white/30 underline-offset-4 hover:text-white"
                href={`mailto:${foundation.email}?subject=${encodeURIComponent('Pierwsza Gwiazdka — zgłoszenie firmy')}`}
              >
                <Mail className="h-4 w-4" aria-hidden="true" /> {foundation.email}
              </a>
              <a className="inline-flex items-center gap-2 text-sm text-white/72 underline decoration-white/30 underline-offset-4 hover:text-white" href="tel:+48570747779">
                <Phone className="h-4 w-4" aria-hidden="true" /> {foundation.phone}
              </a>
              <p className="flex items-center gap-2 text-xs text-white/45">
                <Building2 className="h-3.5 w-3.5" aria-hidden="true" /> {foundation.legalName} · KRS {foundation.krs}
              </p>
            </div>
          </div>
        </section>
      </main>
      <Footer variant="dark" />
    </>
  );
}
