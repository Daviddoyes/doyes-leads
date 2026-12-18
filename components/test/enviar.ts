// Envío del test al portal, con el formato de docs/api-test-ia360.md.

import type { Idioma } from '@/lib/idioma';
import { getOrigen } from '@/lib/origen';
import { PREGUNTAS_TEST, URL_API_TEST, type RespuestaApi } from '@/lib/test-ia360';

import type { DatosContacto } from './validacion';

interface DatosEnvio {
  idioma: Idioma;
  respuestas: number[];
  abierta: string;
  contacto: DatosContacto;
  /** El campo trampa: una persona lo deja vacío. */
  website: string;
}

const ESPERA_MAXIMA = 25_000;
const ERROR_CONEXION: Record<Idioma, string> = {
  es: 'No hemos podido enviar el test. Revisa tu conexión e inténtalo de nuevo: tus respuestas siguen aquí.',
  en: 'We couldn’t send your test. Check your connection and try again: your answers are still here.',
};
/** Los errores del portal llegan en español: en inglés se enseña este y el de cada campo, el de la web. */
const ERROR_PORTAL_EN = 'Something went wrong. Please review your details and try again.';
const ERROR_CAMPO_EN = 'Please check this field.';

function traducirError(datos: Extract<RespuestaApi, { ok: false }>): RespuestaApi {
  const campos = datos.campos && Object.fromEntries(Object.keys(datos.campos).map((clave) => [clave, ERROR_CAMPO_EN]));
  return { ok: false, error: ERROR_PORTAL_EN, ...(campos && { campos }) };
}

export async function enviarTest({ idioma, respuestas, abierta, contacto, website }: DatosEnvio): Promise<RespuestaApi> {
  const cuerpo = {
    respuestas: Object.fromEntries(PREGUNTAS_TEST.map((p, i) => [p.id, respuestas[i]])),
    abierta: abierta.trim(),
    contacto: {
      nombre: contacto.nombre.trim(),
      email: contacto.email.trim(),
      empresa: contacto.empresa.trim(),
      personas: contacto.personas,
      sector: contacto.sector.trim(),
      cargo: contacto.cargo.trim(),
      telefono: contacto.telefono.trim(),
      cuando: contacto.cuando,
    },
    privacidad: true,
    origen: getOrigen(),
    website,
  };

  const control = new AbortController();
  const temporizador = window.setTimeout(() => control.abort(), ESPERA_MAXIMA);
  try {
    const respuesta = await fetch(URL_API_TEST, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(cuerpo),
      signal: control.signal,
    });
    try {
      const datos = (await respuesta.json()) as RespuestaApi;
      return datos.ok || idioma === 'es' ? datos : traducirError(datos);
    } catch {
      return { ok: false, error: ERROR_CONEXION[idioma] };
    }
  } catch {
    return { ok: false, error: ERROR_CONEXION[idioma] };
  } finally {
    window.clearTimeout(temporizador);
  }
}
