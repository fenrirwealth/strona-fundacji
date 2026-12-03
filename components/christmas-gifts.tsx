import Image from 'next/image';
import Link from 'next/link';
import { getPost } from '@/lib/news-content.mjs';

export function ChristmasGifts() {
  const post = getPost('paczki-mateusz-i-przyjaciele');
  if (!post) return null;

  return <section id="mateusz-i-przyjaciele" className="relative px-5 py-16 text-cream sm:px-10 lg:px-16 lg:py-24 xl:px-24" aria-labelledby="christmas-gifts-heading">
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-gold/25 bg-[#101b2d]/95 shadow-glass md:grid-cols-2">
      <div className="relative aspect-[4/3] self-center">
        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
      </div>
      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:p-14">
        <p className="mb-6 text-xs font-bold uppercase tracking-[.2em] text-gold">Nasza świąteczna ekipa</p>
        <h2 id="christmas-gifts-heading" className="font-display text-4xl font-medium leading-[1.08] tracking-[-.03em] sm:text-5xl">Mateusz i Przyjaciele — dziękujemy za prezenty!</h2>
        <p className="mt-7 text-base leading-8 text-white/70">Prezenty przygotowane przez Mateusza i Przyjaciół według dziecięcych listów do Świętego Mikołaja są już w Fundacji. Teraz pakujemy je w kartony i przygotowujemy do wysyłki do dzieci z domów dziecka i rodzin zastępczych.</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={`/aktualnosci/${post.slug}`} className="inline-flex min-h-14 items-center justify-center rounded-full bg-gold px-7 text-sm font-bold text-night transition hover:bg-cream">Przeczytaj podziękowanie →</Link>
          <a href="https://www.siepomaga.pl/dzieciece-marzenia26" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-3 px-2 text-sm font-semibold text-cream underline decoration-gold/50 underline-offset-8">Wesprzyj zbiórkę ↗</a>
        </div>
      </div>
    </div>
  </section>;
}
