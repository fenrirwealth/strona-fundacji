'use client';
import { useState } from 'react';

const fields = [
  ['Nazwa zespołu','np. Zespół biura w Warszawie'],
  ['Uzgodnione rzeczy i liczby sztuk','np. 10 zeszytów A5 w kratkę'],
  ['Termin zakończenia','np. 18 grudnia do godz. 14.00'],
  ['Miejsce zbiórki','np. recepcja na parterze'],
  ['Kontakt do koordynatora','np. dział administracji']
];
export function CollectionPlanner(){
  const [values,setValues]=useState(fields.map(()=>''));
  const [notice,setNotice]=useState('');
  const [team,items,end,place,contact]=values.map((v,i)=>v.trim()||'['+fields[i][0]+']');
  const ready=values.every(v=>v.trim().length>0);
  const text = 'Zapraszamy do zbiórki!\n\n'+team+'\n\nZbieramy — '+items+'\nDo kiedy — '+end+'\nGdzie — '+place+'\nKontakt — '+contact+'\n\nUdział jest dobrowolny. Przed zakupem sprawdź u koordynatora, czego jeszcze brakuje. Dziękujemy!';
  const plan = ['Potwierdź listę z odbiorcą i umów transport.', 'Przygotuj miejsce zbiórki — '+place+'.', 'Zamknij listę i policz rzeczy — '+end+'.', 'Przekaż dary, potwierdź odbiór i podziękuj uczestnikom.'];
  function save(){
    const file = new Blob([text+'\n\nPlan dla organizatora\n'+plan.map((p,i)=>(i+1)+'. '+p).join('\n')],{type:'text/plain;charset=utf-8'});
    const a=document.createElement('a');
    a.href=URL.createObjectURL(file);
    a.download='zbiorka-zespolu.txt';
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href),1000);
  }
  return <section id="generator" className="px-5 py-20 bg-paper sm:px-10">
    <div className="mx-auto max-w-6xl">
      <h2 className="font-display">Przygotuj zbiórkę w firmie</h2>
      <p className="my-6 max-w-2xl">Najpierw <a href="/kontakt" className="underline">potwierdź potrzeby z Fundacją</a>. Wpisz ustalenia bez danych dzieci. Narzędzie działa w przeglądarce i nie wysyła zgłoszenia.</p>
      <div className="grid gap-8 lg:grid-cols-2">
        <div className="grid gap-4 min-w-0">
          {fields.map(([name,hint],i)=><label key={name} className="block font-medium">{name}
            <input autoComplete="off" maxLength={i===1?180:70} value={values[i]} placeholder={hint} className="mt-1 block w-full min-w-0 rounded-xl border border-navy/30 bg-white p-3 font-normal" onChange={e=>{setNotice('');setValues(values.map((v,j)=>j===i?e.target.value:v));}}/>
          </label>)}
        </div>
        <div className="min-w-0">
          <div id="poster" className="rounded-3xl bg-navy p-7 text-cream [overflow-wrap:anywhere]">
            <img className="poster-art" src="/assets/poradniki/2-1200.webp" width="1200" height="660" alt="" loading="lazy"/>
            <h3 className="font-display text-4xl text-gold">Zapraszamy do zbiórki!</h3>
            <p className="mt-6 whitespace-pre-line leading-8">{text.slice(text.indexOf('\n')+2)}</p>
          </div>
          <p role="status" className="my-4 text-sm">{notice || (ready?'Materiały są gotowe.':'Uzupełnij wszystkie pola, aby pobrać materiały.')}</p>
          <div className="flex flex-wrap gap-3">
            {['Kopiuj wiadomość','Pobierz plan i tekst','Drukuj plakat / PDF'].map((name,i)=><button type="button" className="rounded-full border border-navy px-4 py-3 disabled:opacity-50" disabled={!ready} key={name} onClick={async()=>{
              if(i===2) {document.body.dataset.poster='print';window.print();delete document.body.dataset.poster;return;}
              if(i===1) return save();
              try{await navigator.clipboard.writeText(text);setNotice('Skopiowano wiadomość.');}catch{setNotice('Skopiuj tekst z podglądu albo pobierz go jako plik.');}
            }}>{name}</button>)}
          </div>
        </div>
      </div>
    </div>
  </section>;
}
