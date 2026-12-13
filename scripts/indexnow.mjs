#!/usr/bin/env node
/**
 * Powiadamia Bing (i inne wyszukiwarki obsługujące IndexNow: Yandex, Seznam,
 * Naver) o zmienionych adresach. ChatGPT w trybie wyszukiwania korzysta
 * w dużej mierze z indeksu Binga, więc szybkie zgłoszenie ma tu znaczenie.
 *
 * Użycie:
 *   node scripts/indexnow.mjs                    # adresy z lastmod = dziś (Europa/Warszawa)
 *   node scripts/indexnow.mjs --since 2026-12-10 # adresy z lastmod >= data
 *   node scripts/indexnow.mjs --all              # wszystkie adresy z mapy
 *   node scripts/indexnow.mjs --dry-run          # tylko wypisz, nie wysyłaj
 *   node scripts/indexnow.mjs --sitemap plik.xml # lokalna mapa zamiast produkcyjnej
 *
 * Klucz to plik <32 znaki hex>.txt w katalogu głównym repozytorium,
 * kopiowany do public/ przez scripts/prepare-public.mjs.
 */
import { readFileSync, readdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const HOST = 'fundacjalepszydomlepszejutro.pl';
export const ORIGIN = `https://${HOST}`;
export const ENDPOINT = 'https://api.indexnow.org/indexnow';

export function findKey(dir = new URL('..', import.meta.url)) {
  const files = readdirSync(dir).filter(name => /^[a-f0-9]{32}\.txt$/.test(name));
  if (files.length !== 1) throw new Error(`Oczekiwano jednego pliku klucza IndexNow, znaleziono ${files.length}`);
  const key = files[0].slice(0, -4);
  const content = readFileSync(new URL(files[0], dir), 'utf8').trim();
  if (content !== key) throw new Error('Treść pliku klucza IndexNow nie zgadza się z jego nazwą');
  return key;
}

export function parseSitemap(xml) {
  return [...xml.matchAll(/<url>\s*<loc>([^<]+)<\/loc>(?:\s*<lastmod>([^<]+)<\/lastmod>)?/g)]
    .map(([, loc, lastmod]) => ({ loc: loc.trim(), lastmod: lastmod?.trim().slice(0, 10) ?? null }));
}

export function warsawToday(now = new Date()) {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Warsaw' }).format(now);
}

export function selectUrls(entries, { all = false, since = warsawToday() } = {}) {
  const urls = entries
    .filter(entry => entry.loc.startsWith(`${ORIGIN}/`) || entry.loc === ORIGIN)
    .filter(entry => all || (entry.lastmod && entry.lastmod >= since))
    .map(entry => entry.loc);
  return [...new Set(urls)].slice(0, 10000);
}

export function payload(key, urlList) {
  return { host: HOST, key, keyLocation: `${ORIGIN}/${key}.txt`, urlList };
}

function arg(name) {
  const index = process.argv.indexOf(name);
  return index === -1 ? undefined : process.argv[index + 1];
}

async function main() {
  const key = findKey();
  const sitemapPath = arg('--sitemap');
  const xml = sitemapPath
    ? readFileSync(sitemapPath, 'utf8')
    : await (await fetch(`${ORIGIN}/sitemap.xml`, { headers: { 'cache-control': 'no-cache' } })).text();
  const urls = selectUrls(parseSitemap(xml), { all: process.argv.includes('--all'), since: arg('--since') ?? warsawToday() });
  if (!urls.length) {
    console.log('IndexNow: brak adresów zmienionych w wybranym okresie — nic nie wysyłam.');
    return;
  }
  console.log(`IndexNow: ${urls.length} adres(ów)\n${urls.join('\n')}`);
  if (process.argv.includes('--dry-run')) return;
  const response = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'content-type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload(key, urls)),
  });
  // 200 = przyjęto, 202 = przyjęto, klucz w trakcie weryfikacji.
  if (response.status !== 200 && response.status !== 202) {
    throw new Error(`IndexNow odpowiedział ${response.status}: ${await response.text()}`);
  }
  console.log(`IndexNow: przyjęto (HTTP ${response.status}).`);
}

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  main().catch(error => { console.error(error.message); process.exit(1); });
}
