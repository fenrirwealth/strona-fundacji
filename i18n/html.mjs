// Tłumaczenie gotowych plików HTML (strony statyczne spoza Next.js i baner prywatności).
// Jednostką jest element z samym tekstem i znacznikami w linii; jego wnętrze zamieniamy w miejscu,
// więc reszta dokumentu zostaje bajt w bajt.
import { parse } from 'parse5';
import { norm, prefixPath } from './strings.mjs';

const SKIP = new Set(['script', 'style', 'svg', 'noscript', 'template', 'code', 'pre']);
const BLOCK = new Set(['html','body','head','div','p','section','article','header','footer','nav','main','aside','ul','ol','li','dl','dt','dd','h1','h2','h3','h4','h5','h6','table','thead','tbody','tr','td','th','form','fieldset','figure','figcaption','blockquote','details','summary','select','option','textarea','button','picture','video','iframe','title','legend']);
const ATTRS = ['alt', 'title', 'aria-label', 'placeholder'];
const META_TEXT = /^(description|twitter:title|twitter:description|og:title|og:description|og:image:alt|og:site_name)$/;

const hasText = n => (n.nodeName === '#text' && n.value.trim()) || (n.childNodes || []).some(hasText);
const hasBlock = n => (n.childNodes || []).some(c => BLOCK.has(c.nodeName) || SKIP.has(c.nodeName) || hasBlock(c));

/** Zwraca jednostki: {start,end,text,kind} w kolejności dokumentu. */
export function htmlUnits(html, { onlyWithin } = {}) {
  const doc = parse(html, { sourceCodeLocationInfo: true });
  const units = [];
  const within = loc => !onlyWithin || onlyWithin.some(([a, b]) => loc.startOffset >= a && loc.endOffset <= b);
  const walk = n => {
    if (SKIP.has(n.nodeName)) {
      if (n.nodeName === 'script' && n.attrs?.some(a => a.name === 'type' && a.value === 'application/ld+json')) {
        const loc = n.sourceCodeLocation;
        if (loc?.startTag && loc?.endTag && within(loc)) units.push({ start: loc.startTag.endOffset, end: loc.endTag.startOffset, text: html.slice(loc.startTag.endOffset, loc.endTag.startOffset), kind: 'jsonld' });
      }
      return;
    }
    const loc = n.sourceCodeLocation;
    for (const a of n.attrs || []) {
      const isMeta = n.nodeName === 'meta' && a.name === 'content' && META_TEXT.test(n.attrs.find(x => x.name === 'name' || x.name === 'property')?.value || '');
      if ((ATTRS.includes(a.name) || isMeta) && a.value.trim() && loc?.attrs?.[a.name] && within(loc)) {
        const al = loc.attrs[a.name];
        const raw = html.slice(al.startOffset, al.endOffset);
        const q = raw.indexOf('=') + 1;
        const quote = raw[q] === '"' || raw[q] === "'" ? 1 : 0;
        units.push({ start: al.startOffset + q + quote, end: al.endOffset - quote, text: html.slice(al.startOffset + q + quote, al.endOffset - quote), kind: 'attr' });
      }
      if (['href', 'action'].includes(a.name) && loc?.attrs?.[a.name] && within(loc)) {
        const al = loc.attrs[a.name];
        const raw = html.slice(al.startOffset, al.endOffset);
        const q = raw.indexOf('=') + 1;
        const quote = raw[q] === '"' || raw[q] === "'" ? 1 : 0;
        units.push({ start: al.startOffset + q + quote, end: al.endOffset - quote, text: html.slice(al.startOffset + q + quote, al.endOffset - quote), kind: 'href' });
      }
    }
    if (n.nodeName !== '#document' && n.nodeName !== 'html' && n.nodeName !== 'head' && n.nodeName !== 'body' && loc?.startTag && loc?.endTag && hasText(n) && !hasBlock(n)) {
      if (within(loc)) units.push({ start: loc.startTag.endOffset, end: loc.endTag.startOffset, text: html.slice(loc.startTag.endOffset, loc.endTag.startOffset), kind: 'inner' });
      return;
    }
    (n.childNodes || []).forEach(walk);
    if (n.content) n.content.childNodes?.forEach(walk);
  };
  const walkAttrsOnly = n => { const saved = n.childNodes; walkAttrsDeep(n); };
  const walkAttrsDeep = n => {
    const loc = n.sourceCodeLocation;
    for (const a of n.attrs || []) {
      const al = loc?.attrs?.[a.name];
      if (!al || !within(loc)) continue;
      const raw = html.slice(al.startOffset, al.endOffset); const q = raw.indexOf('=') + 1; const quote = raw[q] === '"' || raw[q] === "'" ? 1 : 0;
      const s = al.startOffset + q + quote, e = al.endOffset - quote;
      if (ATTRS.includes(a.name) && a.value.trim()) units.push({ start: s, end: e, text: html.slice(s, e), kind: 'attr', nested: true });
      if (a.name === 'href') units.push({ start: s, end: e, text: html.slice(s, e), kind: 'href', nested: true });
    }
    (n.childNodes || []).forEach(c => c.attrs && walkAttrsDeep(c));
  };
  walk(doc);
  return units;
}

const JSONLD_KEYS = new Set(['name', 'description', 'headline', 'text', 'alternativeHeadline', 'articleSection', 'caption', 'about', 'abstract', 'keywords']);
function translateJson(value, dict, locale) {
  if (Array.isArray(value)) return value.map(v => translateJson(v, dict, locale));
  if (value && typeof value === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(value)) {
      if (typeof v === 'string' && JSONLD_KEYS.has(k) && dict[norm(v)]) out[k] = dict[norm(v)];
      else if (typeof v === 'string' && ['url', 'item', 'mainEntityOfPage'].includes(k)) out[k] = prefixPath(v, locale, false) || v;
      else if (k === 'inLanguage') out[k] = locale === 'en' ? 'en-GB' : 'de-DE';
      else out[k] = translateJson(v, dict, locale);
    }
    return out;
  }
  return value;
}

/** Inner HTML ma zakodowane encje; słownik trzyma tekst tak, jak stoi w HTML. */
export function translateHtml(html, dict, locale, options = {}) {
  const units = htmlUnits(html, options).sort((a, b) => b.start - a.start);
  let out = html;
  let lastStart = Infinity;
  const missing = [];
  for (const u of units) {
    if (u.end > lastStart) continue; // nakładanie
    let r = null;
    if (u.kind === 'href') r = prefixPath(u.text, locale, true);
    else if (u.kind === 'jsonld') { try { r = JSON.stringify(translateJson(JSON.parse(u.text), dict, locale)); } catch { r = null; } }
    else {
      const key = norm(u.text);
      if (dict[key] !== undefined) { const lead = u.text.match(/^\s*/)[0], trail = u.text.match(/\s*$/)[0]; r = lead + dict[key] + trail; }
      else if (/[A-Za-zĄĆĘŁŃÓŚŹŻąćęłńóśźż]/.test(key)) missing.push(key);
      if (u.kind === 'inner') r = (r ?? u.text).replace(/\b(href|action)="([^"]*)"/g, (m, a, v) => `${a}="${prefixPath(v, locale, true) || v}"`);
    }
    if (r !== null && r !== u.text) { out = out.slice(0, u.start) + r + out.slice(u.end); }
    if (!u.nested) lastStart = u.start;
  }
  return { html: out, missing };
}
