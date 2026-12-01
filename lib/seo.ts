/**
 * Google pokazuje ok. 60 znaków tytułu, dlatego nazwę Fundacji dopisujemy
 * tylko wtedy, gdy całość zmieści się w limicie. Ta sama reguła jest wpisana
 * w scripts/generate-news-pages.mjs (stare strony statyczne) i pilnuje jej
 * test w tests/seo.mjs.
 */
export const BRAND = ' | Fundacja Lepszy Dom Lepsze Jutro';
export const TITLE_LIMIT = 65;

export function seoTitle(title: string): string {
  const withBrand = `${title}${BRAND}`;
  return withBrand.length <= TITLE_LIMIT ? withBrand : title;
}
