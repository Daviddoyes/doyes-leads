import type { Idioma } from './idioma';

// Nombres de marca, como en el portal. El producto se escribe siempre así: I, A, 360 y E mayúscula.
export const PRODUCTO = 'IA360Empresas';
export const EMPRESA = 'Doyes Digital';
export const TEST = 'Test IA360';

export const URL_SITIO = 'https://doyesdigital.com';

/**
 * Datos legales: pie, aviso legal y privacidad, en los dos idiomas. Doyes
 * Digital es una marca; la titular de la web y de los servicios es Inner
 * Digital LLC.
 */
export const DATOS_EMPRESA = {
  razonSocial: 'Inner Digital LLC',
  marca: EMPRESA,
  formaJuridica: {
    es: 'Sociedad de responsabilidad limitada (LLC) constituida en el Estado de Wyoming (EE. UU.)',
    en: 'Limited liability company organized under the laws of the State of Wyoming, USA',
  } satisfies Record<Idioma, string>,
  domicilio: '30 N Gould St Ste N, Sheridan, WY 82801, USA',
  email: 'hola@doyesdigital.com',
  /** Siempre se muestra así y siempre enlaza a tel:. */
  telefono: '+34 628695904',
  telefonoEnlace: '+34628695904',
};

/** La línea del pie que identifica a la titular, en cada idioma. */
export const LINEA_TITULAR: Record<Idioma, string> = {
  es: `${EMPRESA} es una marca de ${DATOS_EMPRESA.razonSocial} · ${DATOS_EMPRESA.domicilio}`,
  en: `${EMPRESA} is a brand of ${DATOS_EMPRESA.razonSocial} · ${DATOS_EMPRESA.domicilio}`,
};

/**
 * La agenda de citas de Google Calendar de David. Si aún no está configurada,
 * el botón "Contacto" abre un correo a hola@doyesdigital.com.
 */
export const URL_RESERVA = process.env.NEXT_PUBLIC_RESERVA_LLAMADA_URL || null;
export const URL_CONTACTO = URL_RESERVA ?? `mailto:${DATOS_EMPRESA.email}`;

const MENSAJE_WHATSAPP: Record<Idioma, string> = {
  es: 'Hola, vengo de la web de IA360Empresas y me gustaría saber más.',
  en: "Hi, I found you on the IA360Empresas website and I'd like to know more.",
};

export function getUrlWhatsApp(idioma: Idioma): string {
  return `https://wa.me/34628695904?text=${encodeURIComponent(MENSAJE_WHATSAPP[idioma])}`;
}

/** "Hablemos": la agenda; si aún no está configurada, WhatsApp. */
export function getUrlHablemos(idioma: Idioma): string {
  return URL_RESERVA ?? getUrlWhatsApp(idioma);
}
