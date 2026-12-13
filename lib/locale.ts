export type Locale = 'pl' | 'en' | 'de';
export const LOCALES: Locale[] = ['pl', 'en', 'de'];
export const LOCALE = (process.env.NEXT_PUBLIC_LOCALE || 'pl') as Locale;
export const LOCALE_PREFIX = LOCALE === 'pl' ? '' : `/${LOCALE}`;
export const LANGUAGE_NAMES: Record<Locale, string> = { pl: 'Polski', en: 'English', de: 'Deutsch' };

/** Ścieżka bez prefiksu języka, np. /en/kontakt → /kontakt. */
export function stripLocale(pathname: string): string {
  const m = pathname.match(/^\/(en|de)(?=\/|$)(.*)$/);
  return m ? (m[2] || '/') : pathname;
}
export function localizedPath(pathname: string, locale: Locale): string {
  const base = stripLocale(pathname);
  if (locale === 'pl') return base;
  return base === '/' ? `/${locale}/` : `/${locale}${base}`;
}
