import Link from 'next/link';

import { getRuta, type Idioma, type Pagina } from '@/lib/idioma';
import { DATOS_EMPRESA, LINEA_TITULAR, URL_CONTACTO, getUrlWhatsApp } from '@/lib/marca';

import { AnoActual } from './AnoActual';
import { SelectorIdioma } from './SelectorIdioma';

const LEGALES: Record<Idioma, { pagina: Pagina; texto: string }[]> = {
  es: [
    { pagina: 'avisoLegal', texto: 'Aviso legal' },
    { pagina: 'privacidad', texto: 'Privacidad' },
    { pagina: 'cookies', texto: 'Cookies' },
  ],
  en: [
    { pagina: 'avisoLegal', texto: 'Terms of Use' },
    { pagina: 'privacidad', texto: 'Privacy' },
    { pagina: 'cookies', texto: 'Cookies' },
  ],
};

const CONTACTO: Record<Idioma, string> = { es: 'Contacto', en: 'Contact' };

const ENLACE = 'underline-offset-4 transition-colors duration-150 hover:text-tinta hover:underline';

interface PieProps {
  idioma: Idioma;
  /** En la portada (sin cabecera), "Contacto" va aquí. */
  conContacto?: boolean;
}

export function Pie({ idioma, conContacto = false }: PieProps) {
  const contactoExterno = URL_CONTACTO.startsWith('http');
  return (
    <footer className="bg-noche px-5 sm:px-8 lg:px-16">
      <div aria-hidden="true" className="linea-luz mx-auto max-w-[90rem]" />
      <div className="mx-auto grid max-w-[90rem] gap-8 py-12 text-detalle text-tinta-tenue lg:grid-cols-12 lg:py-16">
        <address className="not-italic lg:col-span-4">
          <p className="font-medium text-tinta">{DATOS_EMPRESA.marca}</p>
          <p>{LINEA_TITULAR[idioma]}</p>
        </address>
        <div className="lg:col-span-4">
          {conContacto && (
            <p className="mb-2">
              <a
                href={URL_CONTACTO}
                className="font-medium text-tinta underline decoration-white/35 underline-offset-4 transition-colors duration-150 hover:decoration-celeste"
                {...(contactoExterno && { target: '_blank', rel: 'noopener noreferrer' })}
              >
                {CONTACTO[idioma]}
              </a>
            </p>
          )}
          <p>
            <a href={`mailto:${DATOS_EMPRESA.email}`} className={ENLACE}>
              {DATOS_EMPRESA.email}
            </a>
          </p>
          <p>
            <a href={`tel:${DATOS_EMPRESA.telefonoEnlace}`} className={ENLACE}>
              {DATOS_EMPRESA.telefono}
            </a>
          </p>
          <p>
            <a href={getUrlWhatsApp(idioma)} target="_blank" rel="noopener noreferrer" className={ENLACE}>
              WhatsApp
            </a>
          </p>
        </div>
        <div className="lg:col-span-4">
          <ul className="flex flex-wrap gap-x-6">
            {LEGALES[idioma].map((l) => (
              <li key={l.pagina}>
                <Link href={getRuta(l.pagina, idioma)} className={`inline-block py-1 ${ENLACE}`}>
                  {l.texto}
                </Link>
              </li>
            ))}
            <li>
              <SelectorIdioma className={`inline-block py-1 ${ENLACE}`} />
            </li>
          </ul>
          <p className="mt-2">
            © <AnoActual anoGenerado={new Date().getFullYear()} /> {DATOS_EMPRESA.razonSocial}
          </p>
        </div>
      </div>
    </footer>
  );
}
