// La web está en español (raíz) y en inglés para EE. UU. (/en). Cada página
// tiene su equivalente en el otro idioma: el selector de idioma y los
// hreflang salen de esta tabla.

export type Idioma = 'es' | 'en';

export const RUTAS = {
  portada: { es: '/', en: '/en' },
  test: { es: '/test', en: '/en/test' },
  avisoLegal: { es: '/aviso-legal', en: '/en/terms' },
  privacidad: { es: '/privacidad', en: '/en/privacy' },
  cookies: { es: '/cookies', en: '/en/cookies' },
} as const satisfies Record<string, Record<Idioma, string>>;

export type Pagina = keyof typeof RUTAS;

export function getRuta(pagina: Pagina, idioma: Idioma): string {
  return RUTAS[pagina][idioma];
}

export function getIdiomaDeRuta(ruta: string): Idioma {
  return ruta === '/en' || ruta.startsWith('/en/') ? 'en' : 'es';
}

/** La misma página en el otro idioma; si no tiene equivalente, la portada. */
export function getRutaEquivalente(ruta: string): string {
  const actual = getIdiomaDeRuta(ruta);
  const otro: Idioma = actual === 'es' ? 'en' : 'es';
  const pagina = (Object.keys(RUTAS) as Pagina[]).find((p) => RUTAS[p][actual] === ruta);
  return RUTAS[pagina ?? 'portada'][otro];
}

/** canonical y hreflang de una página, para su metadata. */
export function getAlternativas(pagina: Pagina, idioma: Idioma) {
  return {
    canonical: RUTAS[pagina][idioma],
    languages: { es: RUTAS[pagina].es, 'en-US': RUTAS[pagina].en, 'x-default': RUTAS[pagina].es },
  };
}
