import Link from 'next/link';

import { getContenido } from '@/components/portada/contenido';
import { getRuta, type Idioma } from '@/lib/idioma';

import { Logo } from './Logo';
import { SelectorIdioma } from './SelectorIdioma';

interface CabeceraProps {
  idioma: Idioma;
  /** En las páginas legales, el enlace al test. */
  conEnlaceTest?: boolean;
}

const ENLACE =
  'py-3 text-detalle font-medium text-tinta underline decoration-white/35 underline-offset-[6px] transition-colors duration-150 hover:decoration-celeste';

const IR_A_PORTADA: Record<Idioma, string> = {
  es: 'IA360Empresas, ir a la portada',
  en: 'IA360Empresas, go to the home page',
};

export function Cabecera({ idioma, conEnlaceTest = false }: CabeceraProps) {
  return (
    <header className="px-5 sm:px-8 lg:px-16">
      <div className="mx-auto flex h-16 max-w-[90rem] items-center justify-between gap-4 lg:h-24">
        <Link href={getRuta('portada', idioma)} aria-label={IR_A_PORTADA[idioma]}>
          <Logo />
        </Link>
        {/* Con el enlace al test, en el móvil no cabe todo: allí el idioma se cambia desde el pie. */}
        <div className="flex items-center gap-6">
          <SelectorIdioma
            className={`${conEnlaceTest ? 'hidden sm:inline' : ''} py-3 text-detalle text-tinta-suave transition-colors duration-150 hover:text-tinta`}
          />
          {conEnlaceTest && (
            <Link href={getRuta('test', idioma)} className={ENLACE}>
              {getContenido(idioma).botonTest}
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
