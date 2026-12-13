import { cpSync, readFileSync, writeFileSync, readdirSync } from 'node:fs';
import { foundation } from '../lib/content.ts';

// Starsze strony HTML mają własną stopkę i obsługę kopiowania w site.js.
const legacyBank = `<p><b>Numer konta Fundacji</b><span style="display:flex;align-items:center;gap:8px 12px;flex-wrap:wrap;margin:12px 0 8px"><img src="/assets/banks/erste-bank-polska.svg" alt="" width="96" height="32" loading="lazy" style="box-sizing:border-box;object-fit:contain;background:#2870ed;border-radius:8px;padding:6px 12px">${foundation.bankName}</span><strong>${foundation.bankAccount}</strong></p><button type="button" class="copy-account" data-copy-account="${foundation.bankAccount.replaceAll(' ', '')}" aria-live="polite">Kopiuj numer konta</button>`;

// Preserve established static URLs. App Router owns /archiwum and /kontakt, so neither may be overwritten here.
for (const file of ['listy-do-swietego-mikolaja.html', 'przejrzystosc.html', 'polityka-prywatnosci.html', '404.html']) cpSync(file, `out/${file}`);
cpSync('aktualnosci', 'out/aktualnosci', { recursive: true });
cpSync('archiwum', 'out/archiwum', { recursive: true });
function optimize(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory()) optimize(path);
    else if (entry.name.endsWith('.html') && path !== 'out/index.html') {
      const html = readFileSync(path, 'utf8').split('\n').filter(line => !/fonts\.(googleapis|gstatic)\.com/.test(line)).join('\n')
        .replace('</div><div><b>Przejdź dalej</b>', legacyBank + '</div><div><b>Przejdź dalej</b>')
        .replace('</head>', '<link rel="stylesheet" href="/assets/performance-v8.css">\n</head>')
        .replaceAll('loading="lazy"', 'loading="lazy" decoding="async"');
      writeFileSync(path, html);
    }
  }
}
// Pusty wpis zastępczy (wymagany przez generateStaticParams, gdy nie ma żadnych wpisów z panelu).
import { rmSync, readdirSync as ls } from 'node:fs';
for (const name of ls('out/aktualnosci')) if (name.startsWith('_brak') || name.includes('._brak')) rmSync(`out/aktualnosci/${name}`, { recursive: true, force: true });
optimize('out');
// Znacznik wdrożenia: workflow po publikacji czeka, aż zmieni się na produkcji, i dopiero wtedy zgłasza adresy przez IndexNow.
writeFileSync('out/build.txt', `${new Date().toISOString()}\n`);

const PRIVACY_EARLY = "<script>try{var s=JSON.parse(localStorage.getItem('fundacja_privacy_v1'));if(s&&s.version===1&&(s.choice==='accepted'||s.choice==='rejected')&&s.expires>Date.now())document.documentElement.setAttribute('data-privacy-chosen','')}catch(e){}</script>";
const PRIVACY_MARKUP = '<section id="fundacja-privacy" role="region" aria-labelledby="fundacja-privacy-title"><h2 id="fundacja-privacy-title">Twoja prywatność</h2><p>Za Twoją zgodą zliczamy odwiedziny w naszym systemie Umami, aby ulepszać stronę Fundacji. Nie używamy reklamowych cookies ani nie nagrywamy sesji. Odmowa nie ogranicza korzystania ze strony.</p><a href="/polityka-prywatnosci">Polityka prywatności</a><div class="privacy-actions"><button type="button" data-choice="rejected">Odrzuć statystyki</button><button type="button" data-choice="accepted">Zgadzam się na statystyki</button></div></section><button type="button" id="fundacja-privacy-settings" aria-controls="fundacja-privacy" aria-expanded="true">Ustawienia prywatności</button>';
// Privacy controls on every public HTML page, including the App Router homepage.
function addPrivacy(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = `${dir}/${entry.name}`;
    if (entry.isDirectory() && entry.name !== 'admin') addPrivacy(path);
    else if (entry.isFile() && entry.name.endsWith('.html')) {
      let html = readFileSync(path, 'utf8');
      if (!html.includes('/assets/marketing-events.js')) html=html.replace('</body>', '<script src="/assets/marketing-events.js" defer></script></body>');
      if (!html.includes('/assets/analytics-consent.js')) {
        // Baner zgody jest w HTML od pierwszego wyświetlenia (wcześniej dodawał go skrypt: LCP na telefonie +2,7 s).
        // Skrypt w <head> ukrywa go przed pierwszym malowaniem, gdy zgoda została już zapisana.
        // Wstawiamy go zaraz po <body>: na końcu 90-KB dokumentu malował się dopiero po hydratacji (LCP 3,3 s).
        // React 19 pomija nieoczekiwane elementy wstawione bezpośrednio w <body>.
        html = html.replace('</head>', '<link rel="stylesheet" href="/assets/analytics-consent.css">\n' + PRIVACY_EARLY + '\n</head>')
          .replace(/<body([^>]*)>/, (open) => open + PRIVACY_MARKUP)
          .replace('</body>', '<script src="/assets/analytics-consent.js" defer></script></body>');
      }
      writeFileSync(path, html);
    }
  }
}
addPrivacy('out');
