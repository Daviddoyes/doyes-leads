// El Test IA360, tal como está en docs/web-test-ia360.md y en el portal
// (portal-doyes/src/data/test-ia360.ts). La web solo enseña las preguntas: el
// portal recibe las respuestas y calcula el resultado (docs/api-test-ia360.md).
// Si cambia un texto, hay que cambiarlo en los dos sitios.
//
// La versión en inglés (/en/test) solo existe en la web: el portal recibe las
// mismas claves y devuelve el resultado en español, y aquí se traduce con
// traducirResultado(). El correo que envía el portal sigue en español.

import type { Idioma } from './idioma';

export type ClaveBloque = 'A' | 'B' | 'C' | 'D';
export type ColorTest = 'verde' | 'ambar' | 'rojo';
export type Personas = 'hasta_10' | '11_50' | 'mas_50';
export type Cuando = 'ahora' | 'trimestre' | 'explorando';

export interface PreguntaTest {
  /** "p1"…"p10": la clave con la que se envía la respuesta. */
  id: string;
  numero: number;
  bloque: ClaveBloque;
  texto: string;
  /** Cuatro respuestas; la posición (0-3) es lo que se envía. */
  respuestas: [string, string, string, string];
}

export const NOMBRES_BLOQUE: Record<Idioma, Record<ClaveBloque, string>> = {
  es: {
    A: 'Dependencia de personas',
    B: 'Tiempo y datos',
    C: 'Clientes y control',
    D: 'Herramientas e IA',
  },
  en: {
    A: 'Reliance on key people',
    B: 'Time and data',
    C: 'Customers and control',
    D: 'Tools and AI',
  },
};

export const URL_API_TEST =
  process.env.NEXT_PUBLIC_TEST_IA360_URL || 'https://portal.doyesdigital.com/api/test-ia360';

export const PREGUNTAS_TEST: PreguntaTest[] = [
  {
    id: 'p1',
    numero: 1,
    bloque: 'A',
    texto: 'Si la persona clave de tu empresa (quizá tú) faltara una semana, ¿qué pasaría?',
    respuestas: ['Nada, todo sigue', 'Algunas cosas se retrasarían', 'Muchas cosas se pararían', 'La empresa se pararía'],
  },
  {
    id: 'p2',
    numero: 2,
    bloque: 'A',
    texto: '¿Vuestros procesos principales están escritos o dibujados?',
    respuestas: ['Sí, y se siguen', 'Algunos', 'Casi ninguno', 'No, cada uno lo hace a su manera'],
  },
  {
    id: 'p3',
    numero: 3,
    bloque: 'B',
    texto:
      '¿Cuántas horas a la semana dedica tu equipo a tareas repetitivas (copiar datos, preparar informes, responder lo mismo)?',
    respuestas: ['Casi ninguna', 'De 1 a 5 horas', 'De 5 a 15 horas', 'Más de 15 horas'],
  },
  {
    id: 'p4',
    numero: 4,
    bloque: 'B',
    texto: '¿Dónde está la información de clientes, pedidos y proyectos?',
    respuestas: [
      'En un sistema que todos usan',
      'En 2 o 3 herramientas conectadas',
      'Repartida entre Excel, correos y programas',
      'En la cabeza de algunas personas',
    ],
  },
  {
    id: 'p5',
    numero: 5,
    bloque: 'B',
    texto: '¿Cuántas veces se vuelve a escribir el mismo dato en sitios distintos?',
    respuestas: ['Nunca', 'Alguna vez', 'A menudo', 'Constantemente'],
  },
  {
    id: 'p6',
    numero: 6,
    bloque: 'C',
    texto: 'Cuando entra un cliente potencial, ¿qué pasa?',
    respuestas: [
      'Hay un proceso claro con seguimiento',
      'Alguien lo atiende, sin seguimiento fijo',
      'Depende de quién lo coja',
      'A veces se pierden',
    ],
  },
  {
    id: 'p7',
    numero: 7,
    bloque: 'C',
    texto: '¿Cuánto tardas en saber cómo va el mes (ventas, cobros, margen)?',
    respuestas: ['Lo veo al momento', 'Unas horas', 'Varios días', 'Solo al cierre, o no lo sé bien'],
  },
  {
    id: 'p8',
    numero: 8,
    bloque: 'C',
    texto: '¿Quién controla los accesos y los datos (contraseñas, quién ve qué)?',
    respuestas: ['Está definido y se revisa', 'Más o menos', 'Cada uno gestiona lo suyo', 'No lo sabemos'],
  },
  {
    id: 'p9',
    numero: 9,
    bloque: 'D',
    texto: '¿Cómo describirías las herramientas que usáis?',
    respuestas: [
      'Pocas y bien usadas',
      'Bastantes, pero útiles',
      'Muchas, y algunas se solapan',
      'Pagamos cosas que casi nadie usa',
    ],
  },
  {
    id: 'p10',
    numero: 10,
    bloque: 'D',
    texto: '¿Cómo estáis usando la IA ahora mismo?',
    respuestas: [
      'Con un plan, en procesos concretos',
      'Algunos la usan por su cuenta',
      'La probamos sin resultado',
      'Aún no, no sabemos por dónde empezar',
    ],
  },
];

/** Las mismas preguntas, con las mismas claves y en el mismo orden de respuestas. */
const PREGUNTAS_TEST_EN: PreguntaTest[] = [
  {
    id: 'p1',
    numero: 1,
    bloque: 'A',
    texto: 'If the key person in your business (maybe you) were out for a week, what would happen?',
    respuestas: ['Nothing, it all keeps going', 'Some things would be delayed', 'A lot would grind to a halt', 'The business would stop'],
  },
  {
    id: 'p2',
    numero: 2,
    bloque: 'A',
    texto: 'Are your main processes written down or mapped out?',
    respuestas: ['Yes, and people follow them', 'Some of them', 'Hardly any', 'No, everyone does it their own way'],
  },
  {
    id: 'p3',
    numero: 3,
    bloque: 'B',
    texto: 'How many hours a week does your team spend on repetitive tasks (copying data, building reports, answering the same questions)?',
    respuestas: ['Almost none', '1 to 5 hours', '5 to 15 hours', 'More than 15 hours'],
  },
  {
    id: 'p4',
    numero: 4,
    bloque: 'B',
    texto: 'Where does your customer, order and project information live?',
    respuestas: [
      'In one system everyone uses',
      'In 2 or 3 connected tools',
      'Spread across spreadsheets, email and apps',
      'In a few people’s heads',
    ],
  },
  {
    id: 'p5',
    numero: 5,
    bloque: 'B',
    texto: 'How often is the same piece of data re-entered in different places?',
    respuestas: ['Never', 'Occasionally', 'Often', 'All the time'],
  },
  {
    id: 'p6',
    numero: 6,
    bloque: 'C',
    texto: 'When a new lead comes in, what happens?',
    respuestas: [
      'There’s a clear process with follow-up',
      'Someone handles it, with no set follow-up',
      'It depends on who picks it up',
      'Sometimes they slip through the cracks',
    ],
  },
  {
    id: 'p7',
    numero: 7,
    bloque: 'C',
    texto: 'How long does it take you to know how the month is going (sales, collections, margin)?',
    respuestas: ['I can see it right away', 'A few hours', 'Several days', 'Only at month-end, or I’m not really sure'],
  },
  {
    id: 'p8',
    numero: 8,
    bloque: 'C',
    texto: 'Who controls access and data (passwords, who can see what)?',
    respuestas: ['It’s defined and reviewed', 'More or less', 'Everyone manages their own', 'We don’t know'],
  },
  {
    id: 'p9',
    numero: 9,
    bloque: 'D',
    texto: 'How would you describe the tools you use?',
    respuestas: [
      'Few, and well used',
      'Quite a few, but useful',
      'Lots, and some overlap',
      'We pay for things almost nobody uses',
    ],
  },
  {
    id: 'p10',
    numero: 10,
    bloque: 'D',
    texto: 'How are you using AI right now?',
    respuestas: [
      'With a plan, in specific processes',
      'Some people use it on their own',
      'We tried it, with no results',
      'Not yet, we don’t know where to start',
    ],
  },
];

export function getPreguntas(idioma: Idioma): PreguntaTest[] {
  return idioma === 'en' ? PREGUNTAS_TEST_EN : PREGUNTAS_TEST;
}

/** Pregunta 11: sin puntos y obligatoria. */
export const PREGUNTA_ABIERTA = {
  numero: 11,
  minimo: 10,
  maximo: 2000,
  texto: {
    es: '¿Qué te ha hecho buscar una mejora ahora, y qué te gustaría conseguir?',
    en: 'What made you look for an improvement now, and what would you like to achieve?',
  } satisfies Record<Idioma, string>,
  ejemplo: {
    es: 'Estamos creciendo y yo ya no llego a todo. Me gustaría que el equipo funcionara sin que todo pase por mí.',
    en: 'We’re growing and I can’t keep up with everything. I’d like the team to run without everything going through me.',
  } satisfies Record<Idioma, string>,
};

export const TOTAL_PREGUNTAS = PREGUNTAS_TEST.length + 1;

export const OPCIONES_PERSONAS: Record<Idioma, { clave: Personas; texto: string }[]> = {
  es: [
    { clave: 'hasta_10', texto: 'Hasta 10' },
    { clave: '11_50', texto: 'De 11 a 50' },
    { clave: 'mas_50', texto: 'Más de 50' },
  ],
  en: [
    { clave: 'hasta_10', texto: 'Up to 10' },
    { clave: '11_50', texto: '11 to 50' },
    { clave: 'mas_50', texto: 'More than 50' },
  ],
};

export const OPCIONES_CUANDO: Record<Idioma, { clave: Cuando; texto: string }[]> = {
  es: [
    { clave: 'ahora', texto: 'Ahora' },
    { clave: 'trimestre', texto: 'Este trimestre' },
    { clave: 'explorando', texto: 'Solo estoy explorando' },
  ],
  en: [
    { clave: 'ahora', texto: 'Right now' },
    { clave: 'trimestre', texto: 'This quarter' },
    { clave: 'explorando', texto: 'Just exploring' },
  ],
};

export const TEXTO_RESERVA: Record<Idioma, string> = {
  es: 'Reserva una llamada de 30 minutos',
  en: 'Book a 30-minute call',
};

/** Lo que devuelve el portal (docs/api-test-ia360.md). */
export interface ResultadoTest {
  puntos: number;
  maximo: number;
  color: ColorTest;
  nombreColor: string;
  titular: string;
  mensaje: string;
  bloques: { clave: ClaveBloque; nombre: string; puntos: number; maximo: number; color: ColorTest }[];
  destacados: { clave: ClaveBloque; nombre: string; color: ColorTest; frase: string }[];
  llamada: { mostrar: boolean; texto: string; url: string | null };
}

/*
 * Los textos fijos del resultado en inglés. En español, el portal los manda
 * ya escritos (portal-doyes/src/data/test-ia360.ts: SEMAFORO y BLOQUES_TEST);
 * aquí se eligen por color y por bloque, igual que hace el portal.
 */
const SEMAFORO_EN: Record<ColorTest, { nombre: string; titular: string; mensaje: string }> = {
  verde: {
    nombre: 'Green',
    titular: 'Your business has a well-organized foundation',
    mensaje: 'You’re in a good position to automate wisely. The challenge is choosing the right places.',
  },
  ambar: {
    nombre: 'Amber',
    titular: 'A solid foundation, with time leaks',
    mensaje: 'Some processes work, but hours slip away on repetitive tasks and duplicated data. That’s where your margin is.',
  },
  rojo: {
    nombre: 'Red',
    titular: 'There’s a lot of time to win back',
    mensaje:
      'Your business relies too heavily on people and manual effort. Before adding AI, it’s time to get organized, and that’s a big opportunity.',
  },
};

const FRASES_BLOQUE_EN: Record<ClaveBloque, { alto: string; bajo: string }> = {
  A: {
    alto: 'Too much depends on one person being there. Writing down how work gets done is the first step to keeping the business running when someone is out.',
    bajo: 'Your business doesn’t depend on a single person. That’s a good foundation: what’s written down can be improved and then automated.',
  },
  B: {
    alto: 'Your team is acting as the glue between apps. This can be organized and then automated.',
    bajo: 'Information is where it belongs and is rarely entered twice. With that foundation, automating is simple and safe.',
  },
  C: {
    alto: 'Leads are slipping away and it takes too long to see how the month is going. Clear follow-up and up-to-date numbers put you back in control.',
    bajo: 'You’re in control of customers, numbers and access. The next step is making that control take fewer hours.',
  },
  D: {
    alto: 'You’re paying for tools that don’t deliver, and AI is being tried without a plan. Before adding anything else, decide what works and what it’s for.',
    bajo: 'You use few tools, and use them wisely. That way, AI can come in exactly where it really saves you time.',
  },
};

/** El resultado del portal, con sus textos fijos en el idioma de la página. */
export function traducirResultado(resultado: ResultadoTest, idioma: Idioma): ResultadoTest {
  if (idioma === 'es') return resultado;
  const semaforo = SEMAFORO_EN[resultado.color];
  return {
    ...resultado,
    nombreColor: semaforo.nombre,
    titular: semaforo.titular,
    mensaje: semaforo.mensaje,
    bloques: resultado.bloques.map((b) => ({ ...b, nombre: NOMBRES_BLOQUE.en[b.clave] })),
    destacados: resultado.destacados.map((d) => ({
      ...d,
      nombre: NOMBRES_BLOQUE.en[d.clave],
      frase: d.color === 'verde' ? FRASES_BLOQUE_EN[d.clave].bajo : FRASES_BLOQUE_EN[d.clave].alto,
    })),
    llamada: { ...resultado.llamada, texto: resultado.llamada.mostrar ? TEXTO_RESERVA.en : 'We’ve emailed you your results' },
  };
}

export type RespuestaApi =
  | { ok: true; resultado: ResultadoTest }
  | { ok: false; error: string; campos?: Record<string, string> };
