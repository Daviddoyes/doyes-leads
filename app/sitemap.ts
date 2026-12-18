import type { MetadataRoute } from 'next';

import { RUTAS, type Idioma, type Pagina } from '@/lib/idioma';
import { URL_SITIO } from '@/lib/marca';

const PRIORIDAD: Record<Pagina, number> = {
  portada: 1,
  test: 0.9,
  avisoLegal: 0.2,
  privacidad: 0.2,
  cookies: 0.2,
};

const url = (ruta: string) => `${URL_SITIO}${ruta === '/' ? '' : ruta}`;

/** Cada página en los dos idiomas, y cada una enlaza a su versión en el otro. */
export default function sitemap(): MetadataRoute.Sitemap {
  const idiomas: Idioma[] = ['es', 'en'];
  return (Object.keys(RUTAS) as Pagina[]).flatMap((pagina) =>
    idiomas.map((idioma) => ({
      url: url(RUTAS[pagina][idioma]),
      lastModified: new Date(),
      priority: PRIORIDAD[pagina],
      alternates: { languages: { es: url(RUTAS[pagina].es), 'en-US': url(RUTAS[pagina].en) } },
    })),
  );
}
