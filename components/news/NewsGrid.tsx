'use client';

import { NewsCard } from './NewsCard';
import { useNewsFilter, type NewsCategory } from './NewsFilter';

export type NewsItem = {
  id: string;
  title: string;
  category: string;
  filters: Array<Exclude<NewsCategory, 'Wszystkie'>>;
  date: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  href?: string;
  imageFit?: 'cover' | 'contain';
  size: 'wide' | 'narrow' | 'full';
};

export function NewsGrid({ items }: { items: NewsItem[] }) {
  const activeCategory = useNewsFilter();
  const visibleItems = activeCategory === 'Wszystkie'
    ? items
    : items.filter(item => item.filters.includes(activeCategory));

  return <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3 lg:gap-8" aria-live="polite">
      {visibleItems.map(item => <div
        key={item.id}
        className="min-w-0"
      >
        <NewsCard item={item} />
      </div>)}
  </div>;
}
