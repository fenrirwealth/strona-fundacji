export type Landing = {
  slug: string; title: string; seoTitle: string; description: string; lead: string; eyebrow: string;
  image: string; imageAlt: string; cta: string; ctaHref: string; bankAccount: boolean;
  faq: Array<{ q: string; a: string }>; bodyHtml: string;
  quickTitle: string; quickFacts: Array<{ label: string; text: string }>;
};
export const LANDING_DIR: string;
export const LANDING_SLUGS: string[];
export function getLanding(slug: string, dir?: string): Landing;
