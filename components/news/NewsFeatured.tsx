import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export type FeaturedNews = {
  tags: [string, string];
  title: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href: string;
};

export function NewsFeatured({ news }: { news: FeaturedNews }) {
  return <section className="relative px-5 pb-14 pt-32 text-cream sm:px-10 lg:px-16 lg:pb-20 lg:pt-40 xl:px-24" aria-labelledby="featured-news-title">
    <div className="mx-auto max-w-content">
      <p className="mb-8 text-xs font-bold uppercase tracking-[.25em] text-gold">Aktualności · Z życia Fundacji</p>
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
        <div>
          <div className="mb-6 flex flex-wrap gap-3">
            {news.tags.map(tag => <span key={tag} className="rounded-full border border-white/15 px-4 py-2 text-[10px] font-bold uppercase tracking-[.15em] text-white/70">{tag}</span>)}
          </div>
          <h1 id="featured-news-title" className="text-balance font-display text-4xl font-medium leading-[1.08] tracking-[-.035em] text-cream sm:text-5xl xl:text-6xl">{news.title}</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-white/75">{news.excerpt}</p>
          <Link href={news.href} className="mt-8 inline-flex min-h-14 items-center gap-6 rounded-full bg-gold px-7 text-sm font-bold text-night transition hover:bg-cream">
            Czytaj relację <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <Link href={news.href} className="relative block aspect-[4/3] overflow-hidden rounded-3xl border border-white/15 bg-[#101b2d]" aria-label={`Zobacz relację: ${news.title}`}>
          <Image src={news.image} alt={news.imageAlt} fill priority sizes="(min-width: 1024px) 50vw, 100vw" className="object-contain" />
        </Link>
      </div>
    </div>
  </section>;
}
