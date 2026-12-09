import Image from 'next/image';
import Link from 'next/link';
import { getPost } from '@/lib/news-content.mjs';

type HighlightProps = {
  id: string;
  slug: string;
  title?: string;
  description?: string;
  action: string;
  partnerLink?: { href: string; label: string };
  aspect: string;
};

export function ChristmasHighlight({ id, slug, title, description, action, partnerLink, aspect }: HighlightProps) {
  const post = getPost(slug);
  if (!post) return null;

  return <section id={id} className="relative px-5 py-16 text-cream sm:px-10 lg:px-16 lg:py-24 xl:px-24" aria-labelledby={`${id}-heading`}>
    <div className="mx-auto grid max-w-6xl overflow-hidden rounded-[2rem] border border-gold/25 bg-[#101b2d]/95 shadow-glass md:grid-cols-2">
      <Link href={`/aktualnosci/${post.slug}`} className={`relative block w-full self-center ${aspect}`} aria-label={post.title}>
        <Image src={post.image} alt={post.imageAlt} fill sizes="(min-width: 768px) 50vw, 100vw" className="object-contain" />
      </Link>
      <div className="flex flex-col justify-center px-6 py-10 sm:px-10 lg:p-14">
        <p className="mb-6 text-xs font-bold uppercase tracking-[.2em] text-gold">Nasza świąteczna ekipa</p>
        <h2 id={`${id}-heading`} className="font-display text-4xl font-medium leading-[1.08] tracking-[-.03em] sm:text-5xl">{title ?? post.title}</h2>
        <p className="mt-7 text-base leading-8 text-white/70">{description ?? post.excerpt}</p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href={`/aktualnosci/${post.slug}`} className="inline-flex min-h-14 items-center justify-center rounded-full bg-gold px-7 text-sm font-bold text-night transition hover:bg-cream">{action} →</Link>
          {partnerLink && (
            <a href={partnerLink.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center px-2 text-sm font-semibold text-cream underline decoration-gold/50 underline-offset-8">
              {partnerLink.label} ↗
            </a>
          )}
          <a href="https://www.siepomaga.pl/dzieciece-marzenia26" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-14 items-center gap-3 px-2 text-sm font-semibold text-cream underline decoration-gold/50 underline-offset-8">Wesprzyj zbiórkę ↗</a>
        </div>
      </div>
    </div>
  </section>;
}

export function ChristmasGifts() {
  return <ChristmasHighlight
    id="mateusz-i-przyjaciele"
    slug="paczki-mateusz-i-przyjaciele"
    title="Mateusz i Przyjaciele — dziękujemy za prezenty!"
    description="Prezenty przygotowane przez Mateusza i Przyjaciół według dziecięcych listów do Świętego Mikołaja są już w Fundacji. Teraz pakujemy je w kartony i przygotowujemy do wysyłki do dzieci z domów dziecka i rodzin zastępczych."
    aspect="aspect-[4/3]"
    action="Przeczytaj podziękowanie"
  />;
}
