// Webpack loader: w buildzie /en/ lub /de/ podmienia polskie napisy na tłumaczenia
// ze słownika i dodaje prefiks języka do ścieżek wewnętrznych. Polska wersja się nie zmienia.
import { readFileSync } from 'node:fs';
import { findStrings, findPaths, norm, prefixPath } from './strings.mjs';

const cache = {};
function dictionary(locale) {
  if (!cache[locale]) cache[locale] = JSON.parse(readFileSync(new URL(`./${locale}.json`, import.meta.url), 'utf8'));
  return cache[locale];
}
const OG = { en: 'en_GB', de: 'de_DE' };
const escapeQuasi = s => s.replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

export function transform(code, locale) {
  const dict = dictionary(locale);
  const edits = [];
  for (const s of findStrings(code)) {
    const core = norm(s.kind === 'quasi' ? s.text : s.text);
    const t = dict[core];
    if (typeof t !== 'string' || t === core) continue;
    const lead = s.text.match(/^\s*/)[0], trail = s.text.match(/\s*$/)[0];
    if (s.kind === 'jsxtext') edits.push([s.start, s.end, `${lead}{${JSON.stringify(t)}}${trail}`]);
    else if (s.kind === 'jsxattr') edits.push([s.start, s.end, `{${JSON.stringify(lead + t + trail)}}`]);
    else if (s.kind === 'quasi') edits.push([s.start, s.end, escapeQuasi(lead + t + trail)]);
    else edits.push([s.start, s.end, JSON.stringify(lead + t + trail)]);
  }
  for (const p of findPaths(code)) {
    if (edits.some(([a, b]) => p.start < b && p.end > a)) continue;
    const v = prefixPath(p.value, locale, p.rootAllowed);
    if (!v) continue;
    if (p.quasi) edits.push([p.start, p.end, escapeQuasi(v)]);
    else if (p.jsxAttr) edits.push([p.start, p.end, `{${JSON.stringify(v)}}`]);
    else edits.push([p.start, p.end, JSON.stringify(v)]);
  }
  edits.sort((a, b) => b[0] - a[0]);
  let out = code;
  for (const [a, b, r] of edits) out = out.slice(0, a) + r + out.slice(b);
  const INTL = { en: 'en-GB', de: 'de-DE' };
  out = out.replaceAll("'pl_PL'", `'${OG[locale]}'`).replaceAll('"pl_PL"', `"${OG[locale]}"`).replaceAll("'pl-PL'", `'${INTL[locale]}'`).replaceAll('"pl-PL"', `"${INTL[locale]}"`);
  return out;
}

export default function loader(source) {
  const locale = process.env.NEXT_PUBLIC_LOCALE;
  if (!locale || locale === 'pl') return source;
  return transform(source, locale);
}
