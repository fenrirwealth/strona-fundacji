// Podstrony tematyczne (wolontariat, domy dziecka, darowizna) zapisane jako Markdown w content/strony.
// Treść i FAQ są czytane podczas budowania; FAQ trafia też do danych strukturalnych.
import { readFileSync } from 'node:fs';
import path from 'node:path';
import matter from 'gray-matter';
import { renderMarkdown } from './news-content.mjs';

export const LANDING_DIR = path.join(process.cwd(), 'content', 'strony');
export const LANDING_SLUGS = ['wolontariat', 'domy-dziecka-warszawa', 'darowizna'];

export function getLanding(slug, dir = LANDING_DIR) {
  const { data, content } = matter(readFileSync(path.join(dir, `${slug}.md`), 'utf8'));
  for (const key of ['title', 'seoTitle', 'description', 'lead']) if (typeof data[key] !== 'string' || !data[key].trim()) throw new Error(`content/strony/${slug}.md: brak pola ${key}`);
  const faq = Array.isArray(data.faq) ? data.faq.filter(item => item?.q && item?.a).map(item => ({ q: String(item.q), a: String(item.a) })) : [];
  return { slug, title: data.title, seoTitle: data.seoTitle, description: data.description, lead: data.lead, eyebrow: data.eyebrow ?? '', image: data.image ?? '', imageAlt: data.imageAlt ?? '', cta: data.cta ?? '', ctaHref: data.ctaHref ?? '', bankAccount: data.bankAccount === true, faq, bodyHtml: renderMarkdown(content) };
}
