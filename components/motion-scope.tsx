'use client';
import { MotionConfig } from 'framer-motion';
import type { ReactNode } from 'react';
import { design } from '@/lib/design';

/**
 * Ustawienia framer-motion (szanowanie „ogranicz ruch”, wspólna krzywa) tylko tam, gdzie framer-motion jest używany.
 * Wcześniej MotionConfig był w globalnym providerze i wciągał bibliotekę na każdą stronę, także główną.
 */
export function MotionScope({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user" transition={{ ease: design.ease.editorial }}>{children}</MotionConfig>;
}
