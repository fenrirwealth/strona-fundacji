import { bindWords, topics } from '@/app/poradniki/topics';
import { getPosts } from '@/lib/news-content.mjs';

// Kategorie wpisów CMS traktowane jako poradniki (treści evergreen).
const GUIDE_CATEGORIES = ['Poradnik', 'Dla firm', 'Współpraca z firmami', 'Wolontariat'];
const LIMIT = 6;

export function GuidesSection() {
  const guides = getPosts()
    .filter(post => GUIDE_CATEGORIES.includes(post.category))
    .slice(0, LIMIT);
  if (guides.length === 0) return null;

  return <section id="poradniki" className="relative px-5 py-24 sm:px-10 lg:px-16 lg:py-32 xl:px-24" aria-labelledby="guides-heading">
    <div className="relative mx-auto max-w-content">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div className="max-w-3xl">
          <p className="mb-5 text-xs font-bold uppercase tracking-[.25em] text-gold">Poradniki</p>
          <h2 id="guides-heading" className="font-display text-5xl font-medium leading-[.96] tracking-[-.035em] text-cream sm:text-6xl">Jak mądrze pomagać dzieciom i rodzinom</h2>
          <p className="mt-7 max-w-2xl text-base leading-8 text-white/80 sm:text-justify">Fundacja Lepszy Dom Lepsze Jutro z Warszawy wspiera dzieci z domów dziecka, rodzin zastępczych i rodzin w kryzysie. Sprawdź, co spakować do paczki, jak zgłosić się do wolontariatu lub zorganizować zbiórkę w pracy.</p>
        </div>
        <a href="/poradniki" className="inline-flex min-h-12 shrink-0 items-center gap-3 text-sm font-bold uppercase tracking-[.14em] text-gold transition hover:text-cream">Wszystkie poradniki <span aria-hidden="true">→</span></a>
      </div>
      <nav aria-label="Pomoc dzieciom w Warszawie" className="mt-10 grid gap-x-10 sm:grid-cols-2">
        {topics.map(({slug, shortTitle}) => (
          <a key={slug} href={`/poradniki/${slug}`} className="flex items-center justify-between gap-4 border-b border-white/20 py-5 text-base font-semibold leading-6 text-cream hover:text-gold">
            {bindWords(shortTitle)}<span className="text-gold" aria-hidden="true">→</span>
          </a>
        ))}
      </nav>
      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {guides.map(guide => <li key={guide.slug}>
          <a href={`/aktualnosci/${guide.slug}`} className="group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.035] p-7 transition hover:border-gold/40 hover:bg-white/[.06]">
            <span className="text-[11px] font-bold uppercase tracking-[.2em] text-gold/80">{guide.category}</span>
            <h3 className="mt-4 font-display text-2xl font-medium leading-tight text-cream group-hover:text-gold">{guide.title}</h3>
            {guide.excerpt && <p className="mt-4 line-clamp-3 text-sm leading-7 text-white/60">{guide.excerpt}</p>}
            <span className="mt-auto pt-6 text-sm font-bold text-gold" aria-hidden="true">Czytaj →</span>
          </a>
        </li>)}
      </ul>
      <nav className="mt-10 flex flex-wrap gap-3" aria-label="Formy pomocy">
        {[['/wolontariat', 'Wolontariat w Warszawie'], ['/domy-dziecka-warszawa', 'Pomoc domom dziecka w Warszawie'], ['/darowizna', 'Przekaż darowiznę']].map(([href, label]) => <a key={href} href={href} className="inline-flex min-h-11 items-center rounded-full border border-white/15 px-5 text-sm font-semibold text-cream transition hover:border-gold/50 hover:text-gold">{label} →</a>)}
      </nav>
    </div>
  </section>;
}
