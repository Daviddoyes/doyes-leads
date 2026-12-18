import { EnlaceBoton } from '@/components/Boton';
import { Cabecera } from '@/components/Cabecera';
import { Pie } from '@/components/Pie';
import { getContenido } from '@/components/portada/contenido';
import { getRuta, type Idioma } from '@/lib/idioma';

const TEXTOS: Record<Idioma, { titulo: string; texto: string; portada: string }> = {
  es: {
    titulo: 'Esta página no existe',
    texto: 'Puede que el enlace esté mal escrito o que la página se haya movido.',
    portada: 'Ir a la portada',
  },
  en: {
    titulo: 'This page doesn’t exist',
    texto: 'The link may be mistyped, or the page may have moved.',
    portada: 'Go to the home page',
  },
};

export function PaginaNoEncontrada({ idioma }: { idioma: Idioma }) {
  const t = TEXTOS[idioma];
  return (
    <>
      <Cabecera idioma={idioma} />
      <main className="flex-1 px-5 py-20 sm:px-8 lg:px-16 lg:py-32">
        <div className="mx-auto max-w-[90rem]">
          <p className="text-detalle text-tinta-tenue">Error 404</p>
          <h1 className="mt-2 max-w-[14ch] font-titulos text-seccion font-extrabold uppercase text-tinta">{t.titulo}</h1>
          <p className="mt-4 max-w-lectura text-tinta-suave">{t.texto}</p>
          <div className="mt-8 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-8">
            <EnlaceBoton href={getRuta('test', idioma)}>{getContenido(idioma).botonTest}</EnlaceBoton>
            <EnlaceBoton href={getRuta('portada', idioma)} variante="texto" className="self-start sm:self-auto">
              {t.portada}
            </EnlaceBoton>
          </div>
        </div>
      </main>
      <Pie idioma={idioma} />
    </>
  );
}
