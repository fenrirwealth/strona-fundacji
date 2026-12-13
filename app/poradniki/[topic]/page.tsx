import { notFound } from 'next/navigation';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { bindWords, topics } from '../topics';

type Props = {params:Promise<{topic:string}>};
const origin = 'https://fundacjalepszydomlepszejutro.pl';
export const generateStaticParams = () => topics.map(({slug})=>({topic:slug}));
async function details({params}:Props){
  const {topic} = await params;
  const item = topics.find(x=>x.slug===topic);
  if(!item) notFound();
  return {...item,photo:'/assets/poradniki/'+topics.indexOf(item)+'-1200.webp',url:origin+'/poradniki/'+topic};
}
export async function generateMetadata(props:Props){
  const {title,description,url,photo} = await details(props);
  return {title,description,alternates:{canonical:url},openGraph:{url,title,description,images:[photo]}};
}
export default async function TopicPage(props:Props){
  const {title,url,lead,answers,links,label,photo,contactTopic,action} = await details(props);
  const schema = {'@context':'https://schema.org','@graph':[
    {'@type':'FAQPage',url,name:title,inLanguage:'pl-PL',publisher:{'@id':origin+'/#organization'},
      mainEntity:answers.map(([name,text])=>({'@type':'Question',name,acceptedAnswer:{'@type':'Answer',text}}))},
    {'@type':'BreadcrumbList',itemListElement:[['Fundacja',origin+'/'],['Poradniki',origin+'/poradniki'],[label,url]].map(([name,item],i)=>({'@type':'ListItem',position:i+1,name,item}))}
  ]};
  return <>
    <Header variant="dark"/>
    <main id="main" className="guide-book bg-night text-cream px-5 pt-40 pb-24 sm:px-12">
      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema).replace(/</g,'\\u003c')}}/>
      <article className="mx-auto max-w-3xl">
        <p className="eyebrow"><a href="/poradniki">← Poradniki</a> / {label}</p>
        <h1 className="font-display text-5xl sm:text-6xl">{bindWords(title)}</h1>
        <p className="mt-8 mb-12 text-xl leading-9 text-white/85">{bindWords(lead)}</p>
        <img className="book-photo" src={photo} width="1200" height="660" alt=""/>
        {answers.map(([question,answer],i)=><section key={question} className="border-t border-white/20 py-8">
          <h2 className="font-display text-3xl sm:text-4xl"><span className="mr-3 text-gold">0{i+1}</span>{bindWords(question)}</h2>
          <p className="mt-4 leading-8 text-white/80">{bindWords(answer)}</p>
        </section>)}
        <a href={`/kontakt?temat=${contactTopic}#formularz`} className="mt-6 inline-flex min-h-12 items-center rounded-full bg-gold px-6 py-3 text-sm font-bold text-night hover:bg-cream">{bindWords(action)} →</a>
        <nav className="mt-6 grid gap-4 rounded-3xl bg-navy p-7" aria-label="Powiązane materiały">
          {links.map(([href,name])=><a className="underline underline-offset-4 decoration-gold/60 hover:text-gold" key={href} href={href}>{name} →</a>)}
        </nav>
        <p className="mt-8 text-sm text-white/70">Fundacja Lepszy Dom Lepsze Jutro · 13 grudnia 2026</p>
      </article>
    </main>
    <Footer variant="dark"/>
  </>;
}
