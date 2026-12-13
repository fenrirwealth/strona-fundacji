'use client';
import { usePathname } from 'next/navigation';
import { LOCALE, LOCALES, localizedPath } from '@/lib/locale';

const LABEL = { pl: 'Polski', en: 'English', de: 'Deutsch' } as const;

/** Przełącznik PL / EN / DE. Wybór zapisujemy, żeby automatyczne przekierowanie go nie nadpisało. */
export function LanguageSwitcher() {
  const pathname = usePathname() || '/';
  return <div className="language-switcher" role="group" aria-label="Język / Language / Sprache">
    {LOCALES.map(code => code === LOCALE
      ? <span key={code} className="is-current" aria-current="true" lang={code} title={LABEL[code]}>{code.toUpperCase()}</span>
      : <a key={code} href={localizedPath(pathname, code)} hrefLang={code} lang={code} title={LABEL[code]} data-language-choice={code}
          onClick={() => { try { localStorage.setItem('fundacja_lang', code); } catch { /* prywatny tryb */ } }}>{code.toUpperCase()}</a>)}
  </div>;
}
