import type { Metadata, Viewport } from 'next';
import './globals.css';
import { ExperienceProvider } from '@/components/experience-provider';
import { LOCALE } from '@/lib/locale';
import { LANGUAGE_REDIRECT_SCRIPT } from '@/lib/language-redirect';
export const metadata: Metadata = {
  metadataBase: new URL('https://fundacjalepszydomlepszejutro.pl'),
  title: 'Fundacja Lepszy Dom Lepsze Jutro — pomoc dzieciom, Warszawa',
  description: 'Warszawska fundacja pomocy dzieciom z domów dziecka, rodzin zastępczych i rodzin w kryzysie. Przekaż darowiznę, dary lub zostań wolontariuszem. KRS 0000971976.',
  verification: { google: ['i4YKcpbmCKBDthyu7MHiKXgaQsJ_LpLArCfH--1wgO8', 'ElSn2mQH58A40LZyxdTRSgfgh_0AP3B5yq-ynWfyA8Q'], other: { 'msvalidate.01': 'EEABD3E9515CB9E0DDE77F45574E062E' } },
  alternates: { canonical: '/' }, robots: { index: true, follow: true, googleBot: { index: true, follow: true, 'max-image-preview': 'large' } },
  openGraph: { type: 'website', locale: 'pl_PL', url: '/', siteName: 'Fundacja Lepszy Dom Lepsze Jutro', title: 'Fundacja Lepszy Dom Lepsze Jutro — pomoc dzieciom, Warszawa', description: 'Warszawska fundacja pomocy dzieciom z domów dziecka, rodzin zastępczych i rodzin w kryzysie. Przekaż darowiznę, dary lub zostań wolontariuszem. KRS 0000971976.', images: [{ url: '/assets/generated/hero-cinematic-v1.jpg', width: 1672, height: 941, alt: 'Dziecko patrzące z nadzieją w ciepłym świetle' }] },
  twitter: { card: 'summary_large_image' }, icons: { icon: '/assets/favicon-64.png', apple: '/assets/apple-touch-icon.png' },
};
export const viewport: Viewport = { themeColor: '#050a14' };
const organizationSchema = {
  '@context': 'https://schema.org', '@type': 'NGO',
  '@id': 'https://fundacjalepszydomlepszejutro.pl/#organization',
  name: 'Fundacja Lepszy Dom Lepsze Jutro',
  url: 'https://fundacjalepszydomlepszejutro.pl/',
  logo: 'https://fundacjalepszydomlepszejutro.pl/assets/logo-fundacji.webp',
  identifier: 'KRS 0000971976', taxID: '5273002294', foundingDate: '2022-05-17',
  telephone: '+48570747779', email: 'kontakt@fundacjalepszydomlepszejutro.pl',
  alternateName: 'Lepszy Dom Lepsze Jutro',
  description: 'Fundacja z Warszawy pomagająca dzieciom z domów dziecka i rodzin zastępczych, rodzinom w kryzysie oraz placówkom opiekuńczo-wychowawczym: zbiórki rzeczowe, akcje świąteczne, wolontariat. Nie ma statusu OPP i nie prowadzi działalności gospodarczej.',
  areaServed: [{ '@type': 'City', name: 'Warszawa' }, { '@type': 'Country', name: 'Polska' }],
  knowsAbout: ['pomoc domom dziecka', 'rodziny zastępcze', 'piecza zastępcza', 'wolontariat pracowniczy', 'zbiórki rzeczowe dla dzieci'],
  contactPoint: { '@type': 'ContactPoint', contactType: 'customer support', telephone: '+48570747779', email: 'kontakt@fundacjalepszydomlepszejutro.pl', availableLanguage: 'pl' },
  sameAs: ['https://www.facebook.com/LEPSZYDOMLEPSZEJUTRO', 'https://www.instagram.com/lepszy_dom_lepsze_jutro/', 'https://www.siepomaga.pl/lepszy-dom-lepsze-jutro'],
  address: { '@type': 'PostalAddress', streetAddress: 'Złota 75A/7', postalCode: '00-819', addressLocality: 'Warszawa', addressCountry: 'PL' },
};
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang={LOCALE}><body>{LOCALE === 'pl' && <script dangerouslySetInnerHTML={{ __html: LANGUAGE_REDIRECT_SCRIPT }} />}<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} /><a href="#main" className="skip-link">Przejdź do treści</a><ExperienceProvider>{children}</ExperienceProvider></body></html>;
}
