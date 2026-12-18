'use client';

import { usePathname } from 'next/navigation';

import { getIdiomaDeRuta, getRutaEquivalente } from '@/lib/idioma';

const ENLACE: Record<'es' | 'en', { texto: string; etiqueta: string; lang: string }> = {
  // Se enseña el idioma al que se cambia, escrito en ese idioma.
  es: { texto: 'English', etiqueta: 'View this page in English', lang: 'en' },
  en: { texto: 'Español', etiqueta: 'Ver esta página en español', lang: 'es' },
};

interface SelectorIdiomaProps {
  className?: string;
  /** La escena de la portada no pinta nombres encima de lo marcado así. */
  'data-zona-texto'?: boolean;
}

/**
 * Enlace a la misma página en el otro idioma. Es un <a> normal y no un Link:
 * cada idioma tiene su propio <html lang>, así que el cambio recarga la página.
 */
export function SelectorIdioma({ className = '', ...resto }: SelectorIdiomaProps) {
  const ruta = usePathname();
  const enlace = ENLACE[getIdiomaDeRuta(ruta)];
  return (
    <a href={getRutaEquivalente(ruta)} hrefLang={enlace.lang} lang={enlace.lang} aria-label={enlace.etiqueta} className={className} {...resto}>
      {enlace.texto}
    </a>
  );
}
