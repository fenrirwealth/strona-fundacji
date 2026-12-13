import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { findKey, parseSitemap, selectUrls, payload, warsawToday, ORIGIN } from '../scripts/indexnow.mjs';

const sitemap = fs.readFileSync(new URL('../sitemap.xml', import.meta.url), 'utf8');

test('klucz IndexNow istnieje, zgadza się z treścią i trafia do public/', () => {
  const key = findKey();
  assert.match(key, /^[a-f0-9]{32}$/);
  const prepare = fs.readFileSync(new URL('../scripts/prepare-public.mjs', import.meta.url), 'utf8');
  assert.ok(prepare.includes(`${key}.txt`), 'prepare-public.mjs musi kopiować plik klucza');
});

test('mapa strony daje adresy z datami w formacie RRRR-MM-DD', () => {
  const entries = parseSitemap(sitemap);
  assert.ok(entries.length >= 30);
  for (const entry of entries) {
    assert.ok(entry.loc.startsWith(ORIGIN), entry.loc);
    assert.match(entry.lastmod, /^\d{4}-\d{2}-\d{2}$/, entry.loc);
  }
});

test('wybór adresów: tylko zmienione od daty, bez obcych domen i duplikatów', () => {
  const entries = [
    { loc: `${ORIGIN}/`, lastmod: '2026-12-13' },
    { loc: `${ORIGIN}/`, lastmod: '2026-12-13' },
    { loc: `${ORIGIN}/stara`, lastmod: '2026-09-15' },
    { loc: 'https://example.com/obca', lastmod: '2026-12-13' },
  ];
  assert.deepEqual(selectUrls(entries, { since: '2026-12-13' }), [`${ORIGIN}/`]);
  assert.equal(selectUrls(entries, { all: true }).length, 2);
});

test('treść zgłoszenia wskazuje plik klucza w domenie Fundacji', () => {
  const body = payload('a'.repeat(32), [`${ORIGIN}/`]);
  assert.equal(body.host, 'fundacjalepszydomlepszejutro.pl');
  assert.equal(body.keyLocation, `${ORIGIN}/${'a'.repeat(32)}.txt`);
});

test('data liczona w strefie Europa/Warszawa', () => {
  assert.equal(warsawToday(new Date('2026-12-13T23:30:00Z')), '2026-12-14');
});
