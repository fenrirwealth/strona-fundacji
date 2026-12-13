// Zbiera napisy do przetłumaczenia (kod strony + assets/site.js) i zapisuje te, których brakuje w słownikach.
import { readFileSync, readdirSync, statSync, writeFileSync, existsSync } from 'node:fs';
import path from 'node:path';
import { findStrings, norm } from './strings.mjs';
const files = [];
const walk = d => { for (const f of readdirSync(d)) { const p = path.join(d, f); if (statSync(p).isDirectory()) walk(p); else if (/\.(tsx?|mjs)$/.test(f) && !/\.d\.m?ts$/.test(f)) files.push(p); } };
['app', 'components', 'lib'].forEach(walk);
files.push('assets/site.js');
const byFile = [];
const seen = new Set();
for (const f of files) {
  const list = [];
  for (const s of findStrings(readFileSync(f, 'utf8'))) { const k = norm(s.text); if (!seen.has(k)) { seen.add(k); list.push(k); } }
  if (list.length) byFile.push([f, list]);
}
const dict = l => existsSync(`i18n/${l}.json`) ? JSON.parse(readFileSync(`i18n/${l}.json`, 'utf8')) : {};
const en = dict('en'), de = dict('de');
const todo = byFile.map(([f, l]) => [f, l.filter(k => !(k in en) || !(k in de))]).filter(([, l]) => l.length);
writeFileSync('i18n/todo-strings.json', JSON.stringify(todo, null, 0));
console.log('napisów:', seen.size, 'do przetłumaczenia:', todo.reduce((a, [, l]) => a + l.length, 0));
