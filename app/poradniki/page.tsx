import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { bindWords, topics } from './topics';

const title = 'Jak pomóc dzieciom? Poradniki Fundacji Lepszy Dom Lepsze Jutro';
const description = 'Poradniki dla darczyńców, wolontariuszy i firm w Warszawie. Sprawdź, jak przekazać dary, zorganizować zbiórkę lub przygotować prezent z listu.';
const url = 'https://fundacjalepszydomlepszejutro.pl/poradniki';
export const metadata = { title, description, alternates:{canonical:url}, openGraph:{title,description,url,images:['/assets/poradniki/6-1200.webp']} };

export default function Guides(){
  const list = topics.map(({title,slug},i)=>({'@type':'ListItem',position:i+1,name:title,url:url+'/'+slug}));
  return <>
    <Header variant="dark"/>
    <main id="main" className="guide-book bg-night text-cream pb-24">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({'@context':'https://schema.org','@type':'CollectionPage',url,name:title,mainEntity:{'@type':'ItemList',itemListElement:list}})}}/>
      <div className="book-cover"><div>
        <p className="eyebrow">Poradniki Fundacji</p>
        <h1 className="font-display text-5xl sm:text-7xl">Jak pomóc dzieciom?</h1>
        <p className="book-intro">{bindWords('Masz rzeczy do przekazania, wolne popołudnie albo zespół chętny do pomocy? Wybierz temat i sprawdź, co ustalić przed pierwszym krokiem.')}</p>
        </div></div>
        <div className="mx-auto max-w-6xl px-5">
        <div className="grid gap-5 mt-12 md:grid-cols-2 lg:grid-cols-3">
          {topics.map(({slug,label,title,answers},i)=><a key={slug} href={'/poradniki/'+slug} className="book-card">
            <img src={`/assets/poradniki/${i}-600.webp`} width="600" height="330" alt="" loading={i>2?'lazy':'eager'}/>
            <span className="text-xs text-gold tracking-widest uppercase">0{i+1} · {label}</span>
            <h2 className="font-display text-3xl my-6">{bindWords(title)}</h2>
            <span className="mt-auto text-sm text-gold">{answers.length} odpowiedzi →</span>
          </a>)}
        </div>
        <section id="mapa-pomocy" className="mt-16 border-t border-white/20 pt-10">
          <h2 className="font-display">Jak przekazać pomoc w Warszawie?</h2>
          <p className="my-6 max-w-2xl">Miejsce odbioru darów zależy od aktualnych potrzeb. Przed wyjazdem zadzwoń pod numer <a className="underline" href="tel:+48570747779">570 747 779</a> i podaj swoją dzielnicę, rodzaj rzeczy i termin. Adres biura nie oznacza punktu zbiórki.</p>
          <nav aria-label="Wybierz formę pomocy" className="flex gap-4 flex-wrap">
            {[['/kontakt','Ustal miejsce przekazania'],['/wolontariat','Podaruj czas'],['/darowizna','Wesprzyj zakup'],['/dla-firm#generator','Przygotuj zbiórkę']].map(([href,name])=><a key={href} href={href} className="rounded-full border border-gold/60 px-5 py-3 hover:bg-navy">{name} →</a>)}
          </nav>
        </section>
      </div>
    </main>
    <Footer variant="dark"/>
  </>;
}
