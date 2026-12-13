import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { BankAccount } from '@/components/bank-account';
import { getLanding } from '@/lib/landing-content.mjs';
import { LOCALE_PREFIX } from '@/lib/locale';

const ORIGIN = 'https://fundacjalepszydomlepszejutro.pl';

export function landingMetadata(slug: string): Metadata {
  const page = getLanding(slug);
  const url = `${LOCALE_PREFIX}/${slug}`;
  const images = page.image ? [{ url: page.image, alt: page.imageAlt }] : [{ url: '/assets/generated/hero-cinematic-v1.jpg', alt: 'Fundacja Lepszy Dom Lepsze Jutro' }];
  return {
    title: page.seoTitle,
    description: page.description,
    alternates: { canonical: url },
    openGraph: { type: 'website', locale: 'pl_PL', url, siteName: 'Fundacja Lepszy Dom Lepsze Jutro', title: page.title, description: page.description, images },
    twitter: { card: 'summary_large_image', title: page.title, description: page.description, images: images.map(i => i.url) },
  };
}

export function LandingPage({ slug }: { slug: string }) {
  const page = getLanding(slug);
  const url = `${ORIGIN}${LOCALE_PREFIX}/${slug}`;
  const external = /^https?:\/\//.test(page.ctaHref);
  const structuredData = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebPage', name: page.title, description: page.description, url, inLanguage: 'pl-PL', about: { '@id': `${ORIGIN}/#organization` } },
      { '@type': 'BreadcrumbList', itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Fundacja', item: `${ORIGIN}/` },
        { '@type': 'ListItem', position: 2, name: page.title, item: url },
      ] },
      ...(page.faq.length ? [{ '@type': 'FAQPage', mainEntity: page.faq.map(item => ({ '@type': 'Question', name: item.q, acceptedAnswer: { '@type': 'Answer', text: item.a } })) }] : []),
    ],
  };
  const ctaClass = 'group inline-flex min-h-14 items-center gap-6 rounded-full bg-gold px-7 text-sm font-bold transition hover:bg-cream';
  const ctaStyle = { color: '#050a14' };
  return <>
    <Header variant="dark" />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }} />
    <main id="main" className="relative overflow-hidden bg-[#05080f] pb-28 pt-40 text-cream sm:pt-52 lg:pb-40">
      <div className="pointer-events-none absolute left-1/2 top-0 h-[42rem] w-[42rem] -translate-x-1/2 rounded-full bg-gold/[.08] blur-[170px]" aria-hidden="true" />
      <article className="relative mx-auto max-w-6xl px-5 sm:px-10 lg:px-16">
        <div className="max-w-5xl">
          {page.eyebrow && <p className="mb-8 inline-flex rounded-full border border-gold/30 bg-gold/[.08] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-gold">{page.eyebrow}</p>}
          <h1 className="text-balance font-display text-[clamp(2.6rem,5.2vw,5rem)] font-medium leading-[1.05] tracking-[-.04em]">{page.title}</h1>
          <p className="max-w-3xl text-lg leading-9 text-white/70 sm:text-xl sm:leading-10" style={{ marginTop: '2.5rem' }}>{page.lead}</p>
          {page.cta && page.ctaHref && <div className="mt-10">{external
            ? <a href={page.ctaHref} target="_blank" rel="noopener noreferrer" className={ctaClass} style={ctaStyle}>{page.cta}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
            : page.ctaHref.startsWith('/') ? <Link href={page.ctaHref} className={ctaClass} style={ctaStyle}>{page.cta}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></Link>
            : <a href={page.ctaHref} className={ctaClass} style={ctaStyle}>{page.cta}<ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>}</div>}
          {page.quickFacts.length > 0 && <section className="mt-12 rounded-[1.5rem] border border-gold/30 bg-gold/[.06] p-6 sm:p-8" aria-labelledby="quick-facts">
            <p id="quick-facts" className="text-xs font-bold uppercase tracking-[.2em] text-gold" style={{ margin: 0 }}>{page.quickTitle || 'W skrócie'}</p>
            <dl className="mt-6 grid gap-6 sm:grid-cols-3">
              {page.quickFacts.map(item => <div key={item.label}><dt className="text-sm font-bold text-white">{item.label}</dt><dd className="mt-2 text-sm leading-7 text-white/70">{item.text}</dd></div>)}
            </dl>
          </section>}
          {page.bankAccount && <BankAccount />}
        </div>
        {page.image && <figure className="mx-auto my-16 max-w-4xl overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/[.04] shadow-[0_35px_120px_rgba(0,0,0,.5)] sm:my-24 sm:rounded-[2rem]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={page.image} alt={page.imageAlt} className="h-auto w-full" decoding="async" />
        </figure>}
        <div className="news-prose mx-auto max-w-3xl" dangerouslySetInnerHTML={{ __html: page.bodyHtml }} />
        {page.faq.length > 0 && <section className="news-prose mx-auto mt-16 max-w-3xl" aria-labelledby="faq-heading">
          <h2 id="faq-heading">Pytania i odpowiedzi</h2>
          {page.faq.map(item => <div key={item.q}><h3>{item.q}</h3><p>{item.a}</p></div>)}
        </section>}
      </article>
    </main>
    <Footer variant="dark" />
  </>;
}
