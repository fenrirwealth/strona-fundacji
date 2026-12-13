import { BankAccount } from './bank-account';
import { foundation, reports } from '@/lib/content';
import { SocialLinks } from './social-links';

export function Footer({ variant = 'light' }: { variant?: 'light' | 'dark' }) {
  return <footer id="kontakt" className={`footer${variant === 'dark' ? ' footer-dark' : ''}`}><div className="shell">
    <div className="footer-main">
      <div><p className="eyebrow">Fundacja</p><h2>Lepszy Dom.<br /><em>Lepsze Jutro.</em></h2><p className="footer-mission">Dobro zaczyna się od gestu.<br />Razem możemy zmieniać jutro.</p><SocialLinks /></div>
      <div><h3>Skontaktuj się</h3><a className="footer-email" href={`mailto:${foundation.email}`}>{foundation.email}</a><a href="tel:+48570747779">{foundation.phone}</a><p>{foundation.address}</p><BankAccount compact /></div>
      <div><h3>Dowiedz się więcej</h3><a href="/o-fundacji">O Fundacji</a><a href="/jak-pomagamy">Jak pomagamy</a><a href="/dla-firm">Dla firm</a><a href="/pierwsza-gwiazdka">Pierwsza Gwiazdka</a><a href="/wolontariat">Wolontariat w Warszawie</a><a href="/domy-dziecka-warszawa">Pomoc domom dziecka</a><a href="/darowizna">Przekaż darowiznę</a><a href="/aktualnosci/czego-potrzebuja-domy-dziecka">Lista potrzeb</a><a href="/aktualnosci/jak-zostac-rodzina-zastepcza">Jak zostać rodziną zastępczą</a><a href="/poradniki">Poradniki dla darczyńców</a><a href="/aktualnosci">Aktualności</a><a href="/archiwum">Archiwum działań</a><a href="/przejrzystosc">Przejrzystość</a>{reports.map(report => <a key={report.href} href={report.href}>{report.title} {report.year}</a>)}<a href="/polityka-prywatnosci">Polityka prywatności</a><a href={foundation.portal}>Portal Fundacji ↗</a></div>
      <div><h3>Dane rejestrowe</h3><dl className="footer-registry">
        <div><dt className="sr-only">Nazwa</dt><dd className="footer-registry-name">{foundation.legalName}</dd></div>
        <div><dt>KRS</dt><dd>{foundation.krs}</dd></div>
        <div><dt>NIP</dt><dd>{foundation.nip}</dd></div>
        <div><dt>REGON</dt><dd>{foundation.regon}</dd></div>
        <div className="footer-registry-address"><dt>Adres siedziby</dt><dd>{foundation.registeredAddress}</dd></div>
      </dl></div>
    </div>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} {foundation.name}</span><span>Fundacja nie prowadzi działalności gospodarczej.</span></div>
  </div></footer>;
}
