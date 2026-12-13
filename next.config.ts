import type { NextConfig } from 'next';
import path from 'node:path';

// Wersje językowe: ten sam kod budowany trzy razy. NEXT_PUBLIC_LOCALE=en|de podmienia
// teksty i ścieżki (i18n/loader.mjs), a zasoby trafiają pod /en/_next i /de/_next.
const locale = process.env.NEXT_PUBLIC_LOCALE || 'pl';
const translated = locale !== 'pl';

// Keep the existing nginx/Coolify hosting: no Node server is needed at runtime.
const config: NextConfig = {
  output: 'export', images: { unoptimized: true }, poweredByHeader: false,
  ...(translated ? { assetPrefix: `/${locale}` } : {}),
  env: { NEXT_PUBLIC_LOCALE: locale },
  webpack(webpackConfig) {
    if (translated) webpackConfig.module.rules.unshift({
      test: /\.(tsx?|mjs|jsx?)$/,
      include: ['app', 'components', 'lib'].map(dir => path.resolve(process.cwd(), dir)),
      enforce: 'pre',
      use: [{ loader: path.resolve(process.cwd(), 'i18n/loader.mjs') }],
    });
    return webpackConfig;
  },
};
export default config;
