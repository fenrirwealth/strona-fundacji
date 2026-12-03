import Image from 'next/image';
import Link from 'next/link';
import type { NewsItem } from './NewsGrid';

export function NewsCard({ item }: { item: NewsItem }) {
  const cardContent = <>
    <div className="relative aspect-[4/3] overflow-hidden bg-[#101b2d]">
      <Image src={item.image} alt={item.imageAlt} fill sizes="(min-width: 1280px) 33vw, (min-width: 768px) 50vw, 100vw" className="object-contain transition-transform duration-700 group-hover:scale-105" />
    </div>
    <div className="flex flex-1 flex-col p-6 sm:p-7">
      <div className="mb-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] font-bold uppercase tracking-[.12em]">
        <span className="text-gold">{item.category}</span>
        <span className="text-white/60">{item.date}</span>
      </div>
      <h3 className="font-display text-2xl font-medium leading-tight tracking-[-.02em] text-cream sm:text-3xl">{item.title}</h3>
      <p className="mb-6 mt-4 text-sm leading-7 text-white/70">{item.excerpt}</p>
      {item.href && <span className="mt-auto inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[.12em] text-gold">Czytaj więcej <span aria-hidden="true">↗</span></span>}
    </div>
  </>;

  return <article className="group h-full overflow-hidden rounded-3xl border border-white/15 bg-[#101b2d]/70 transition-colors hover:border-gold/40 focus-within:border-gold">
    {item.href
      ? <Link href={item.href} className="flex h-full flex-col focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold focus-visible:-outline-offset-2" aria-label={`Czytaj relację: ${item.title}`}>{cardContent}</Link>
      : <div className="flex h-full flex-col">{cardContent}</div>}
  </article>;
}
