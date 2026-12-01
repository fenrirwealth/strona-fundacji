import type { ReactElement } from 'react';
import heroImages from '@/lib/hero-images.json';

/**
 * Pełnoekranowe tło sekcji. Statyczny eksport nie optymalizuje obrazów
 * (`images.unoptimized`), więc warianty AVIF/WebP generuje
 * scripts/prepare-public.mjs na podstawie lib/hero-images.json, a tutaj
 * trafiają do <picture>. Obraz spoza tej listy jest serwowany bez wariantów.
 */
export function BackgroundPicture({
  src,
  alt = '',
  className,
  priority = false,
  width,
  height,
}: {
  src: string;
  alt?: string;
  className?: string;
  priority?: boolean;
  width?: number;
  height?: number;
}): ReactElement {
  const base = src.replace(/\.(jpe?g|png|webp)$/i, '');
  const hasVariants = (heroImages.sources as string[]).includes(src);
  const srcSet = (format: 'avif' | 'webp'): string =>
    heroImages.widths.map(variant => `${base}-${variant}.${format} ${variant}w`).join(', ');

  return (
    <picture>
      {hasVariants && <source type="image/avif" sizes="100vw" srcSet={srcSet('avif')} />}
      {hasVariants && <source type="image/webp" sizes="100vw" srcSet={srcSet('webp')} />}
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        fetchPriority={priority ? 'high' : undefined}
        loading={priority ? undefined : 'lazy'}
        decoding="async"
        className={className}
      />
    </picture>
  );
}
