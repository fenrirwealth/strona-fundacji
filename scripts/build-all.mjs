// Buduje trzy wersje językowe tej samej strony: polską (/), angielską (/en/) i niemiecką (/de/).
import { execSync } from 'node:child_process';
import { rmSync, renameSync } from 'node:fs';
import { postprocessLocale } from '../i18n/postprocess-locale.mjs';
import { mergeLocales } from '../i18n/merge.mjs';

const run = (cmd, locale) => execSync(cmd, { stdio: 'inherit', env: { ...process.env, NEXT_PUBLIC_LOCALE: locale } });
const only = process.env.I18N_ONLY; // np. I18N_ONLY=en do szybkich prób

run('node scripts/prepare-public.mjs', 'pl');
for (const locale of ['en', 'de']) {
  if (only && only !== locale) continue;
  rmSync('.next', { recursive: true, force: true });
  rmSync('out', { recursive: true, force: true });
  run('next build --webpack', locale);
  run('node scripts/finalize-export.mjs', locale);
  const missing = postprocessLocale('out', locale);
  console.log(`[${locale}] brakujące tłumaczenia stron statycznych: ${missing}`);
  rmSync(`out-${locale}`, { recursive: true, force: true });
  renameSync('out', `out-${locale}`);
}
rmSync('.next', { recursive: true, force: true });
rmSync('out', { recursive: true, force: true });
run('next build --webpack', 'pl');
run('node scripts/finalize-export.mjs', 'pl');
mergeLocales('out', ['en', 'de'].filter(l => !only || only === l));
run('node scripts/validate-export.mjs', 'pl');
run('node i18n/validate.mjs', 'pl');
