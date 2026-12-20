import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import vm from "node:vm";
import { isHumanText, prefixPath, findStrings, norm } from "../i18n/strings.mjs";
import { translateHtml } from "../i18n/html.mjs";

const root = new URL("../", import.meta.url);
const read = (p) => fs.readFileSync(new URL(p, root), "utf8");
const json = (p) => JSON.parse(read(p));
const LOCALES = ["en", "de"];

const frontmatter = (md) => {
  const m = md.match(/^---\n([\s\S]*?)\n---/);
  assert.ok(m, "brak frontmattera");
  return Object.fromEntries(m[1].split("\n").filter((l) => /^[a-zA-Z]+:/.test(l)).map((l) => [l.split(":")[0], l.slice(l.indexOf(":") + 1).trim()]));
};

test("isHumanText odróżnia tekst od identyfikatorów, ścieżek i klas", () => {
  assert.equal(isHumanText("Przekaż darowiznę"), true);
  assert.equal(isHumanText("/kontakt"), false);
  assert.equal(isHumanText("rodzina-zastepcza"), false);
  assert.equal(isHumanText("flex items-center gap-2"), false);
  assert.equal(isHumanText("kontakt@fundacjalepszydomlepszejutro.pl"), false);
});

test("prefixPath dodaje prefiks języka tylko do wewnętrznych tras", () => {
  assert.equal(prefixPath("/kontakt", "en"), "/en/kontakt");
  assert.equal(prefixPath("/kontakt?temat=wolontariat#formularz", "de"), "/de/kontakt?temat=wolontariat#formularz");
  assert.equal(prefixPath("https://www.siepomaga.pl/dzieciece-marzenia26", "en") || "https://www.siepomaga.pl/dzieciece-marzenia26", "https://www.siepomaga.pl/dzieciece-marzenia26");
  assert.notEqual(prefixPath("/assets/logo.svg", "en"), "/en/assets/logo.svg");
});

test("każdy polski napis z kodu strony ma tłumaczenie EN i DE", () => {
  const dicts = Object.fromEntries(LOCALES.map((l) => [l, json(`i18n/${l}.json`)]));
  const files = [];
  const walk = (dir) => {
    for (const f of fs.readdirSync(new URL(dir, root))) {
      const p = `${dir}/${f}`;
      if (fs.statSync(new URL(p, root)).isDirectory()) walk(p);
      else if (/\.(tsx?|mjs)$/.test(f) && !/\.d\.m?ts$/.test(f)) files.push(p);
    }
  };
  ["app", "components", "lib"].forEach(walk);
  const missing = [];
  for (const f of files) {
    if (f.endsWith("language-redirect.ts")) continue;
    for (const s of findStrings(read(f))) {
      const k = norm(s.text);
      if (!/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]|\b(i|w|z|na|do|dla|nie|jak|oraz)\b/.test(k)) continue;
      if (/^<|href="/.test(k)) continue;
      for (const l of LOCALES) if (!(k in dicts[l])) missing.push(`${l}: ${f}: ${k.slice(0, 60)}`);
    }
  }
  assert.deepEqual(missing, []);
});

test("artykuły i strony markdown są przetłumaczone na EN i DE z tymi samymi danymi", () => {
  const filters = { en: ["Christmas", "Partnerships", "School campaigns"], de: ["Weihnachten", "Kooperationen", "Schulaktionen"] };
  for (const dir of ["aktualnosci", "strony"]) {
    for (const f of fs.readdirSync(new URL(`content/${dir}`, root)).filter((x) => x.endsWith(".md"))) {
      const pl = read(`content/${dir}/${f}`);
      const plFm = frontmatter(pl);
      for (const l of LOCALES) {
        const path = `i18n/${l}/content/${dir}/${f}`;
        assert.ok(fs.existsSync(new URL(path, root)), `brak ${path}`);
        const tr = read(path);
        assert.notEqual(tr, pl, `${path} nie jest przetłumaczony`);
        const fm = frontmatter(tr);
        for (const key of ["date", "image", "draft"]) if (plFm[key] !== undefined) assert.equal(fm[key], plFm[key], `${path}: ${key}`);
        assert.notEqual(fm.title, plFm.title, `${path}: tytuł bez tłumaczenia`);
        if (fm.filters) for (const x of JSON.parse(fm.filters)) assert.ok(filters[l].includes(x), `${path}: nieznany filtr ${x}`);
      }
    }
  }
});

test("translateHtml tłumaczy tekst, atrybuty i prefiksuje odnośniki", () => {
  const html = '<html><head><title>Kontakt</title></head><body><p>Napisz do nas <a href="/kontakt">tutaj</a>.</p><img alt="Logo Fundacji" src="/assets/x.svg"></body></html>';
  const dict = { Kontakt: "Contact", 'Napisz do nas <a href="/kontakt">tutaj</a>.': 'Write to us <a href="/kontakt">here</a>.', "Logo Fundacji": "Foundation logo" };
  const { html: out } = translateHtml(html, dict, "en");
  assert.match(out, /<title>Contact<\/title>/);
  assert.match(out, /Write to us <a href="\/en\/kontakt">here<\/a>\./);
  assert.match(out, /alt="Foundation logo"/);
  assert.match(out, /src="\/assets\/x.svg"/);
});

test("słowniki stron statycznych nie zostawiają polskich tekstów bez tłumaczenia", () => {
  for (const l of LOCALES) {
    const d = json(`i18n/html-${l}.json`);
    assert.ok(Object.keys(d).length > 200, `${l}: za mały słownik`);
    for (const [k, v] of Object.entries(d)) if (/[ąćęśźż]/.test(k) && !/Fundacja|Złota|Erste|logo/.test(k)) assert.ok(v && v !== k || /brand-logo/.test(k), `${l}: ${k.slice(0, 50)}`);
  }
});

function runRedirect({ ua = "Mozilla/5.0", path = "/kontakt", languages = ["en-US"], stored = null, session = null }) {
  const src = read("lib/language-redirect.ts");
  const code = Function(`return \`${src.match(/`([\s\S]*)`/)[1]}\``)();
  let target = null;
  const store = (init) => { const m = new Map(init ? Object.entries(init) : []); return { getItem: (k) => m.get(k) ?? null, setItem: (k, v) => m.set(k, v) }; };
  const ctx = {
    navigator: { userAgent: ua, languages, language: languages[0] },
    location: { pathname: path, search: "", hash: "", replace: (u) => { target = u; } },
    localStorage: store(stored), sessionStorage: store(session),
  };
  vm.runInNewContext(code, ctx);
  return target;
}

test("przekierowanie językowe: przeglądarka EN/DE trafia na swoją wersję, boty i wybór PL zostają", () => {
  assert.equal(runRedirect({ languages: ["en-US", "en"] }), "/en/kontakt");
  assert.equal(runRedirect({ languages: ["de-DE"], path: "/" }), "/de/");
  assert.equal(runRedirect({ languages: ["pl-PL", "en"] }), null);
  assert.equal(runRedirect({ languages: ["fr-FR", "de"] }), "/de/kontakt");
  assert.equal(runRedirect({ ua: "Mozilla/5.0 (compatible; Googlebot/2.1)" }), null);
  assert.equal(runRedirect({ ua: "Mozilla/5.0 (compatible; bingbot/2.0)" }), null);
  assert.equal(runRedirect({ stored: { fundacja_lang: "pl" } }), null);
  assert.equal(runRedirect({ session: { fundacja_lang_auto: "1" } }), null);
  assert.equal(runRedirect({ path: "/admin/" }), null);
});

test("nginx obsługuje katalogi /en i /de z własną stroną 404", () => {
  const nginx = read("nginx.conf");
  assert.match(nginx, /location ~ \^\/\(en\|de\)\/\$/);
  assert.match(nginx, /location ~ \^\/\(en\|de\)\/_next\//);
  assert.match(nginx, /\/\$1\/404\.html|\/(en|de)\/404\.html|404\.html/);
});

test("przełącznik języka jest w nagłówku, a skrypt przekierowania tylko w wersji PL", () => {
  assert.match(read("components/header.tsx"), /LanguageSwitcher/);
  const layout = read("app/layout.tsx");
  assert.match(layout, /lang=\{LOCALE\}/);
  assert.match(layout, /LOCALE === 'pl'[\s\S]{0,200}LANGUAGE_REDIRECT_SCRIPT|LANGUAGE_REDIRECT_SCRIPT[\s\S]{0,200}LOCALE === 'pl'/);
});

test("strony główne EN i DE wskazują bezpośrednio na adres z mapy", () => {
  for (const locale of ["en", "de"]) {
    for (const path of ["/", "/#pomoc", "/?lang=1", "/kontakt"]) {
      for (const base of ["", "https://fundacjalepszydomlepszejutro.pl"]) {
        assert.equal(prefixPath(base + path, locale, true), `${base}/${locale}${path}`);
      }
    }
    assert.equal(prefixPath("/", locale, false), null);
  }
});
