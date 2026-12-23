import type { Metadata } from 'next';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ChristmasLetter } from '@/components/christmas-letter';

const title = 'Spokojnych Świąt Bożego Narodzenia | Fundacja Lepszy Dom Lepsze Jutro';
const description = 'Dziękujemy, że jesteście z nami przez cały rok.';
const url = '/aktualnosci/boze-narodzenie-2026';
const image = '/assets/kampanie/bn2026/kartka-1774.jpg';

export const metadata: Metadata = {
  title, description, alternates: { canonical: url },
  openGraph: {
    title, description, url, type: 'website', locale: 'pl_PL',
    images: [{ url: image, width: 1774, height: 887, alt: title }],
  },
  twitter: { card: 'summary_large_image', title, description, images: [image] },
};

export default function ChristmasPage() {
  return <>
    <Header variant="dark" />
    <main id="main"><ChristmasLetter /></main>
    <Footer variant="dark" />
  </>;
}
