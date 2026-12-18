// Las mismas reglas que aplica el portal (portal-doyes/src/lib/leads/validacion.ts),
// para avisar en el momento y no esperar al envío. El portal vuelve a comprobarlo todo.

import type { Idioma } from '@/lib/idioma';
import { PREGUNTA_ABIERTA, type Cuando, type Personas } from '@/lib/test-ia360';

export interface DatosContacto {
  nombre: string;
  email: string;
  empresa: string;
  personas: Personas | '';
  sector: string;
  cargo: string;
  telefono: string;
  cuando: Cuando | '';
}

export type CampoContacto = keyof DatosContacto | 'privacidad';
export type ErroresContacto = Partial<Record<CampoContacto, string>>;

export const CONTACTO_VACIO: DatosContacto = {
  nombre: '',
  email: '',
  empresa: '',
  personas: '',
  sector: '',
  cargo: '',
  telefono: '',
  cuando: '',
};

const esEmailValido = (texto: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(texto);
const esTelefonoValido = (texto: string) =>
  /^\+?[\d\s().-]{6,24}$/.test(texto) && (texto.match(/\d/g)?.length ?? 0) >= 6;

const MENSAJES = {
  es: {
    maximo: (max: number) => `Como mucho ${max} caracteres.`,
    abierta: 'Cuéntanos en una o dos frases qué te ha hecho buscar una mejora.',
    nombre: 'Escribe tu nombre.',
    email: 'Revisa el email: parece que falta algo.',
    empresa: 'Escribe el nombre de tu empresa.',
    personas: 'Elige cuántas personas sois.',
    sector: 'Indica el sector de tu empresa.',
    cargo: 'Indica tu cargo.',
    telefonoVacio: 'Escribe tu teléfono.',
    telefono: 'Revisa el teléfono: parece que falta algo.',
    cuando: 'Elige cuándo te gustaría ponerle solución.',
    privacidad: 'Para ver tu resultado, acepta la política de privacidad.',
  },
  en: {
    maximo: (max: number) => `${max} characters at most.`,
    abierta: 'Tell us in a sentence or two what made you look for an improvement.',
    nombre: 'Please enter your name.',
    email: 'Please check your email: something seems to be missing.',
    empresa: 'Please enter your company name.',
    personas: 'Please choose your team size.',
    sector: 'Please enter your industry.',
    cargo: 'Please enter your job title.',
    telefonoVacio: 'Please enter your phone number.',
    telefono: 'Please check your phone number: something seems to be missing.',
    cuando: 'Please choose when you’d like to tackle this.',
    privacidad: 'To see your results, please accept the privacy policy.',
  },
} satisfies Record<Idioma, Record<string, string | ((max: number) => string)>>;

function obligatorio(valor: string, max: number, mensaje: string, idioma: Idioma): string | undefined {
  const limpio = valor.trim();
  if (!limpio) return mensaje;
  if (limpio.length > max) return MENSAJES[idioma].maximo(max);
  return undefined;
}

export function validarAbierta(texto: string, idioma: Idioma): string | undefined {
  const limpio = texto.trim();
  if (limpio.length < PREGUNTA_ABIERTA.minimo) return MENSAJES[idioma].abierta;
  if (limpio.length > PREGUNTA_ABIERTA.maximo) return MENSAJES[idioma].maximo(PREGUNTA_ABIERTA.maximo);
  return undefined;
}

export function validarContacto(datos: DatosContacto, privacidad: boolean, idioma: Idioma): ErroresContacto {
  const m = MENSAJES[idioma];
  const errores: ErroresContacto = {
    nombre: obligatorio(datos.nombre, 120, m.nombre, idioma),
    email: esEmailValido(datos.email.trim()) ? undefined : m.email,
    empresa: obligatorio(datos.empresa, 160, m.empresa, idioma),
    personas: datos.personas ? undefined : m.personas,
    sector: obligatorio(datos.sector, 120, m.sector, idioma),
    cargo: obligatorio(datos.cargo, 120, m.cargo, idioma),
    telefono: !datos.telefono.trim() ? m.telefonoVacio : esTelefonoValido(datos.telefono.trim()) ? undefined : m.telefono,
    cuando: datos.cuando ? undefined : m.cuando,
    privacidad: privacidad ? undefined : m.privacidad,
  };
  return Object.fromEntries(Object.entries(errores).filter(([, v]) => v)) as ErroresContacto;
}

/** Orden de los campos en pantalla: al enviar con errores se lleva el foco al primero. */
export const ORDEN_CAMPOS: CampoContacto[] = [
  'nombre',
  'email',
  'empresa',
  'personas',
  'sector',
  'cargo',
  'telefono',
  'cuando',
  'privacidad',
];
