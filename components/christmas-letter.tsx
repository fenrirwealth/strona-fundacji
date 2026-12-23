'use client';

import { useRef } from 'react';
import { Mail, X } from 'lucide-react';
import './christmas-letter.css';

const verse = 'https://biblia.deon.pl/rozdzial.php?id=298';

export function ChristmasLetter({ seasonal = false }: { seasonal?: boolean }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const Heading = seasonal ? 'h2' : 'h1';

  return <section className="bn26" aria-labelledby="christmas-greeting" id="boze-narodzenie">
    <div className="scene">
      <picture>
        <source media="(max-width:760px)" srcSet="/assets/kampanie/bn2026/szopka-1254.webp" />
        <img src="/assets/kampanie/bn2026/szopka-1774.webp" width="1774" height="887" fetchPriority="high"
          alt="Maryja i Józef pochylają się nad śpiącym Jezusem w żłóbku. Obok leży jagnię, a nad Betlejem świeci gwiazda." />
      </picture>
      <div className="type">
        <Heading id="christmas-greeting" className="greeting">Spokojnych <i>Świąt</i> <small>Bożego Narodzenia</small></Heading>
        <div aria-hidden="true" className="divider">
          <svg viewBox="0 0 32 32" fill="currentColor"><path d="M16 0 17.4 12.7 24.9 7.1 19.3 14.6 32 16 19.3 17.4 24.9 24.9 17.4 19.3 16 32 14.6 19.3 7.1 24.9 12.7 17.4 0 16 12.7 14.6 7.1 7.1 14.6 12.7Z"/></svg>
        </div>
        <p className="message"><i>„Miłość nigdy nie ustaje”</i><span className="verse-ref">1 Kor 13, 8</span>
          <span className="thanks">Dziękujemy, że jesteście z nami przez cały rok.</span>
        </p>
        <button type="button" className="read" aria-haspopup="dialog" aria-controls="christmas-letter"
          onClick={() => {
            dialog.current?.showModal();
            if (dialog.current) dialog.current.scrollTop = 0;
          }}>
          <Mail aria-hidden="true" strokeWidth={1.5} />Otwórz list od Fundacji
        </button>
      </div>
    </div>
    <dialog ref={dialog} data-lenis-prevent="" className="letter" id="christmas-letter" aria-labelledby="letter-title"
      onClick={event => {
        if (event.target !== event.currentTarget) return;
        const { top, bottom, left, right } = event.currentTarget.getBoundingClientRect();
        if (event.clientY < top || event.clientY > bottom || event.clientX < left || event.clientX > right) {
          event.currentTarget.close();
        }
      }}>
      <article className="paper">
        <form method="dialog">
          <button type="submit" className="close" aria-label="Zamknij list"><X aria-hidden="true" strokeWidth={1.5} /></button>
          <img className="seal" width="62" height="62" src="/assets/logo-fundacji-transparent.svg" alt="" />
        </form>
        <h2 id="letter-title">Kochani,</h2>
        <p className="dialogue">– Zostaniesz, aż zasnę?<br />– Zostanę.</p>
        <p>Kiedy patrzymy na Maryję i Józefa pochylonych nad małym Jezusem, myślimy o tym, ile miłości może się zmieścić w jednym słowie.</p>
        <p>Życzymy każdemu dziecku, by miało przy kim spokojnie zasnąć i komu rano opowiedzieć, co mu się śniło. By słyszało „kocham Cię” równie często jak „dobranoc”.</p>
        <blockquote className="verse" cite={verse}>„Miłość nigdy nie ustaje”<a href={verse} target="_blank" rel="noopener noreferrer">1 Kor 13, 8</a></blockquote>
        <p>W tych słowach odnajdujemy Was. I wtedy, gdy spełniacie marzenia z dziecięcych listów, i wtedy, gdy w zwykły wtorek, długo po Świętach, pytacie, czego dziś potrzebują dzieci i rodziny.</p>
        <p>Dziękujemy darczyńcom, wolontariuszom, partnerom i przyjaciołom Fundacji za każdą wpłatę, za dary, za czas i umiejętności, którymi się dzielicie. Za to, że mówicie o nas innym.</p>
        <p>Rodzinom zastępczym, wychowawcom i opiekunom dziękujemy za te wszystkie noce, kiedy trzeba było wstać, podać szklankę wody i zostać jeszcze chwilę.</p>
        <p>Niech Boże Narodzenie przyniesie Wam nadzieję, zwłaszcza tam, gdzie ostatnio było o nią trudno. I niech przy Was też będzie ktoś, kto cicho powie „Zostanę”.</p>
        <p className="signature">Z miłością i wdzięcznością<span>Zespół Fundacji Lepszy Dom Lepsze Jutro</span></p>
      </article>
    </dialog>
  </section>;
}
