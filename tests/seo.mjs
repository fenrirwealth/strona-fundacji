import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";

const DOMAIN = "https://fundacjalepszydomlepszejutro.pl";
const read = (path) => fs.readFileSync(new URL(path, import.meta.url), "utf8");

const sitemap = read("../sitemap.xml");
const robots = read("../robots.txt");
const notFound = read("../404.html");
const nginx = read("../nginx.conf");

const pages = [
  ["/", "../index.html"],
  ["/o-fundacji", "../o-fundacji.html"],
  ["/jak-pomagamy", "../jak-pomagamy.html"],
  ["/kontakt", "../kontakt.html"],
  ["/przejrzystosc", "../przejrzystosc.html"],
  ["/polityka-prywatnosci", "../polityka-prywatnosci.html"],
  ["/listy-do-swietego-mikolaja", "../listy-do-swietego-mikolaja.html"],
  ["/aktualnosci", "../aktualnosci.html"],
  ["/aktualnosci/dary-dla-rodzinnego-domu-dziecka", "../aktualnosci/dary-dla-rodzinnego-domu-dziecka/index.html"],
  ["/aktualnosci/zbiorka-polish-airports-academy", "../aktualnosci/zbiorka-polish-airports-academy/index.html"],
  ["/aktualnosci/wracamy-z-nowa-energia", "../aktualnosci/wracamy-z-nowa-energia/index.html"],
  ["/aktualnosci/dzien-dziecka-dla-ciebie", "../aktualnosci/dzien-dziecka-dla-ciebie/index.html"],
  ["/archiwum", "../archiwum.html"],
  ["/archiwum/swiateczne-paczki", "../archiwum/swiateczne-paczki/index.html"],
  ["/archiwum/plecak-pelen-odwagi", "../archiwum/plecak-pelen-odwagi/index.html"],
  ["/archiwum/pomoc-po-powodzi", "../archiwum/pomoc-po-powodzi/index.html"],
  ["/archiwum/zebrane-dary", "../archiwum/zebrane-dary/index.html"],
  ["/archiwum/za-kulisami-dzialan", "../archiwum/za-kulisami-dzialan/index.html"]
];
const appRoutes = ["/poradniki", "/poradniki/przekazanie-rzeczy", "/poradniki/pierwszy-wolontariat", "/poradniki/zbiorka-w-zespole", "/poradniki/sprawdzenie-fundacji", "/poradniki/pomoc-rodzinie-zastepczej", "/poradniki/prezent-z-listu", "/aktualnosci/swieta-2025", "/aktualnosci/zima-w-domu-dziecka", "/dla-firm", "/pierwsza-gwiazdka", "/wolontariat", "/domy-dziecka-warszawa", "/darowizna"];

const attr = (source, regex, label) => {
  const match = source.match(regex);
  assert.ok(match, `brak ${label}`);
  return match[1];
};

test("każda indeksowana strona ma spójny canonical, OG i podstawowe SEO", () => {
  for (const [route, file] of pages) {
    const source = read(file);
    const expected = `${DOMAIN}${route === "/" ? "/" : route}`;
    const canonical = attr(source, /<link rel="canonical" href="([^"]+)"/, `canonical: ${route}`);
    const ogUrl = attr(source, /<meta property="og:url" content="([^"]+)"/, `og:url: ${route}`);
    const description = attr(source, /<meta name="description" content="([^"]+)"/, `description: ${route}`);

    assert.equal(canonical, expected, `zły canonical dla ${route}`);
    assert.equal(ogUrl, expected, `og:url nie zgadza się z canonical dla ${route}`);
    assert.doesNotMatch(canonical, /\.html(?:$|[?#])/);
    assert.match(source, /<html lang="pl">/);
    assert.match(source, /<meta name="robots" content="index,follow,max-image-preview:large">/);
    assert.match(source, /<meta property="og:title" content="[^"]+">/);
    assert.match(source, /<meta property="og:image" content="https:\/\/fundacjalepszydomlepszejutro\.pl\//);
    assert.match(source, /<meta name="twitter:card" content="(?:summary|summary_large_image)">/);
    assert.equal((source.match(/<h1(?:\s|>)/g) || []).length, 1, `strona ${route} powinna mieć dokładnie jeden h1`);
    assert.ok(description.length >= 50 && description.length <= 170, `opis meta ${route} ma ${description.length} znaków`);
    const pageTitle = attr(source, /<title>([^<]+)<\/title>/, `title: ${route}`);
    assert.ok(pageTitle.length <= 65, `title ${route} ma ${pageTitle.length} znaków — Google utnie go w wynikach`);
    assert.doesNotMatch(source, /(?:href|src)="http:\/\//);
    assert.doesNotMatch(source, /1[,.]5\s*%/);
    assert.match(sitemap, new RegExp(`<loc>${expected.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}</loc>`), `brak ${route} w sitemap`);
  }
});

test("sitemap zawiera tylko czyste i unikalne adresy", () => {
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1]);
  assert.equal(urls.length, new Set(urls).size, "sitemap zawiera duplikaty");
  assert.equal(urls.length, pages.length + appRoutes.length, "sitemap i lista publicznych stron są niespójne");
  for (const route of appRoutes) assert.ok(urls.includes(`${DOMAIN}${route}`), `brak ${route} w sitemap`);
  for (const url of urls) {
    assert.ok(url.startsWith(`${DOMAIN}/`));
    assert.doesNotMatch(url, /\.html(?:$|[?#])/);
  }
});

test("robots.txt wskazuje produkcyjną mapę strony", () => {
  assert.match(robots, /^User-agent: \*/m);
  assert.match(robots, /^Allow: \/$/m);
  assert.match(robots, new RegExp(`^Sitemap: ${DOMAIN.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}/sitemap\\.xml$`, "m"));
});

test("nginx serwuje podstronę dla firm pod czystym adresem", () => {
  assert.match(nginx, /location = \/dla-firm\s*\{[\s\S]*try_files \/dla-firm\.html =404;/);
  assert.match(nginx, /location = \/dla-firm\/\s*\{[\s\S]*return 301 \/dla-firm;/);
  for (const slug of ["wolontariat", "domy-dziecka-warszawa", "darowizna"]) {
    assert.match(nginx, new RegExp(`location = /${slug}\\s*\\{[\\s\\S]*?try_files /${slug}\\.html =404;`), `brak reguły nginx dla /${slug}`);
    assert.match(nginx, new RegExp(`location = /${slug}/\\s*\\{[\\s\\S]*?return 301 /${slug};`), `brak przekierowania /${slug}/`);
  }
});

test("strona 404 nie jest przeznaczona do indeksowania", () => {
  assert.match(notFound, /<meta name="robots" content="noindex,follow">/);
  assert.equal((notFound.match(/<h1(?:\s|>)/g) || []).length, 1);
});

test("strona Przejrzystość ma rejestry do weryfikacji i FAQ zgodne z danymi strukturalnymi", () => {
  const html = read("../przejrzystosc.html");
  for (const href of ["https://wyszukiwarka-krs.ms.gov.pl/", "https://ekrs.ms.gov.pl/", "https://wyszukiwarkaregon.stat.gov.pl/", "https://crbr.podatki.gov.pl/adcrbr/", "/poradniki/sprawdzenie-fundacji"]) {
    assert.ok(html.includes(`href="${href}"`), href);
  }
  const ld = JSON.parse(html.match(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/)[1]);
  const faq = ld["@graph"].find(node => node["@type"] === "FAQPage");
  assert.ok(faq && faq.mainEntity.length >= 5, "FAQPage");
  for (const question of faq.mainEntity) assert.ok(html.includes(`<summary>${question.name}</summary>`), question.name);
  assert.ok(html.includes("nie ma statusu organizacji pożytku publicznego"));
});

test("dane organizacji wskazują profil Siepomaga i nie wymyślają skrótów nazwy", () => {
  const layout = read("../app/layout.tsx");
  assert.ok(layout.includes("https://www.siepomaga.pl/lepszy-dom-lepsze-jutro"));
  assert.ok(!layout.includes("LDLJ"));
});

test("strona główna ma znacznik weryfikacji Bing Webmaster Tools", () => {
  assert.ok(read("../app/layout.tsx").includes("'msvalidate.01': 'EEABD3E9515CB9E0DDE77F45574E062E'"));
});
