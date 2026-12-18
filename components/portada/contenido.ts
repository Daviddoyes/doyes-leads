// Textos de la portada: lo esencial, en frases cortas, y todo hacia el test.
// Las preguntas del test, en lib/test-ia360.ts; las fases, como en el portal
// (data/catalogo.ts), pero recortadas. En inglés, pensados para EE. UU.

import type { Idioma } from '@/lib/idioma';

export interface Paso {
  nombre: string;
  texto: string;
  precio: string;
  enlace?: { href: string; texto: string };
}

const ES = {
  /** El botón al test dice siempre lo mismo, en toda la web. */
  botonTest: 'Haz el test gratis',
  /** El titular de la portada, en mayúsculas y en dos frases. */
  titular: ['Ordena tu empresa.', 'Poténciala con IA.'],
  /** Una línea; en el móvil se parte por la pregunta. */
  linea: ['¿Cómo está la tuya?', 'Descúbrelo en 3 minutos.'],
  teSuena: '¿Te suena?',
  dolores: [
    { titulo: 'Todo pasa por ti.', texto: 'Si faltas una semana, se para.' },
    { titulo: 'Horas que se van.', texto: 'Copiar datos, preparar informes, responder lo mismo.' },
    { titulo: 'Herramientas que nadie usa bien.', texto: 'Programas que se solapan y nadie aprovecha.' },
    { titulo: 'La IA, sin saber por dónde empezar.', texto: 'Puede ayudarte, pero no quieres tirar el dinero.' },
  ],
  ganas: {
    titulo: 'Tecnología que te quita trabajo, no que te da más.',
    entradilla: 'Más tiempo. Más margen. Una empresa que no depende de una sola persona.',
  },
  metodo: {
    titulo: 'Primero afilamos el hacha.',
    texto: 'La IA no arregla una empresa desordenada. Por eso empezamos por entender cómo trabajáis.',
    fase: 'Fase',
    fases: [
      { nombre: 'Bienvenida', descripcion: 'Firmamos la confidencialidad.' },
      { nombre: 'Entender', descripcion: 'Cada área nos cuenta cómo trabaja.' },
      { nombre: 'Hacer visible', descripcion: 'Dibujamos los procesos que más pesan.' },
      { nombre: 'Ordenar y decidir', descripcion: 'Qué simplificar, qué automatizar y dónde aporta la IA.' },
      { nombre: 'Plan', descripcion: 'Un roadmap priorizado, presentado en una sesión.' },
    ],
  },
  comoTrabajamos: { titulo: 'Cómo trabajamos contigo', paso: 'Paso', queEs: 'Qué es', precio: 'Precio' },
  pasos: [
    { nombre: 'Test IA360', texto: '10 preguntas y una llamada de 30 minutos.', precio: 'Gratis' },
    { nombre: 'Diagnóstico IA360Empresas', texto: 'Mapa, oportunidades, seguridad y roadmap. De 7 a 30 días.', precio: 'Desde 3.000 € + IVA' },
    {
      nombre: 'Implementación IA360Empresas',
      texto: 'Lo que valide el roadmap, con quien elijas.',
      precio: 'Presupuesto aparte',
      enlace: { href: '#partner', texto: 'Cómo te acompañamos' },
    },
  ] as Paso[],
  partner: {
    titulo: 'Tu partner tecnológico',
    entradilla: 'El roadmap es el principio. Te acompañamos en lo que venga después.',
    servicios: [
      {
        nombre: 'Implementación',
        texto: 'Aplicaciones, integraciones y automatizaciones que valida el roadmap. Con nosotros, con tu equipo o con quien elijas.',
      },
      {
        nombre: 'IA para CEOs y directivos',
        texto: 'Programas 1 a 1 a medida: aprende a usar la IA y a decidir con criterio, con seguimiento si lo necesitas.',
      },
      {
        nombre: 'Herramientas para dirección',
        texto: 'Cuadros de mando, asistentes de IA e informes automáticos hechos para quien dirige.',
      },
    ],
    boton: 'Hablemos',
  },
  queRecibes: 'Qué recibes con el Diagnóstico',
  entregables: [
    { titulo: 'Un mapa de tu empresa hoy', texto: 'Dónde se pierde tiempo y se desordena el trabajo.' },
    { titulo: 'Las oportunidades reales', texto: 'Qué automatizar, dónde aporta la IA y dónde no hace falta.' },
    { titulo: 'La seguridad de cada una', texto: 'Riesgos evaluados antes de implementar nada.' },
    { titulo: 'Un roadmap por impacto y riesgo', texto: 'Con el porqué de cada paso.' },
  ],
  preguntasTitulo: 'Preguntas frecuentes',
  preguntas: [
    {
      pregunta: '¿Por qué pagar un diagnóstico?',
      respuesta: 'Porque automatizar sin entender sale caro. Y el roadmap es tuyo: úsalo con quien quieras.',
    },
    {
      pregunta: 'Ya tenemos IT.',
      respuesta: 'Perfecto. IT mantiene los sistemas; nosotros miramos cómo trabaja la empresa. El roadmap le sirve de guía.',
    },
    {
      pregunta: 'Ya usamos ChatGPT.',
      respuesta: 'Buen comienzo. La diferencia está en llevar la IA a los procesos que más pesan, sin riesgos.',
    },
    { pregunta: 'No tenemos tiempo.', respuesta: 'Precisamente por eso. Os pedimos poco, y en 7 a 30 días está listo.' },
    { pregunta: '¿Y si no hace falta IA?', respuesta: 'Te lo diremos. Decidir no implementar también es valor.' },
    { pregunta: '¿Qué pasa con nuestros datos?', respuesta: 'Confidencialidad firmada desde el primer día y datos en Europa.' },
  ],
  final: { titulo: '¿Cuánto tiempo está perdiendo tu empresa?', texto: 'Descúbrelo en 3 minutos.', contacto: 'Contacto' },
};

type Contenido = typeof ES;

const EN: Contenido = {
  botonTest: 'Take the free test',
  titular: ['Get your business in order.', 'Then power it with AI.'],
  linea: ['Where does yours stand?', 'Find out in 3 minutes.'],
  teSuena: 'Sound familiar?',
  dolores: [
    { titulo: 'Everything runs through you.', texto: 'Take a week off and it all stops.' },
    { titulo: 'Hours that slip away.', texto: 'Copying data, building reports, answering the same questions.' },
    { titulo: 'Tools nobody uses well.', texto: 'Overlapping software that no one gets the most out of.' },
    { titulo: 'AI, with no idea where to start.', texto: 'It could help, but you don’t want to waste money.' },
  ],
  ganas: {
    titulo: 'Technology that takes work off your plate, not more on it.',
    entradilla: 'More time. Better margins. A business that doesn’t depend on one person.',
  },
  metodo: {
    titulo: 'First, we sharpen the axe.',
    texto: 'AI won’t fix a disorganized business. That’s why we start by understanding how your team works.',
    fase: 'Phase',
    fases: [
      { nombre: 'Kickoff', descripcion: 'We sign an NDA.' },
      { nombre: 'Understand', descripcion: 'Each team walks us through how they work.' },
      { nombre: 'Make it visible', descripcion: 'We map the processes that weigh the most.' },
      { nombre: 'Simplify and decide', descripcion: 'What to simplify, what to automate and where AI adds value.' },
      { nombre: 'Plan', descripcion: 'A prioritized roadmap, presented in one session.' },
    ],
  },
  comoTrabajamos: { titulo: 'How we work with you', paso: 'Step', queEs: 'What it is', precio: 'Price' },
  pasos: [
    { nombre: 'IA360 Test', texto: '10 questions and a 30-minute call.', precio: 'Free' },
    { nombre: 'IA360Empresas Assessment', texto: 'Process map, opportunities, security and roadmap. 7 to 30 days.', precio: 'From $3,500' },
    {
      nombre: 'IA360Empresas Implementation',
      texto: 'Whatever the roadmap validates, with whoever you choose.',
      precio: 'Quoted separately',
      enlace: { href: '#partner', texto: 'How we support you' },
    },
  ],
  partner: {
    titulo: 'Your technology partner',
    entradilla: 'The roadmap is just the beginning. We’re with you for whatever comes next.',
    servicios: [
      {
        nombre: 'Implementation',
        texto: 'Apps, integrations and automations validated by the roadmap. With us, with your team or with whoever you choose.',
      },
      {
        nombre: 'AI for CEOs and executives',
        texto: 'Tailored one-on-one programs: learn to use AI and make sound decisions, with follow-up if you need it.',
      },
      {
        nombre: 'Tools for leadership',
        texto: 'Dashboards, AI assistants and automated reports built for the people who run the business.',
      },
    ],
    boton: 'Let’s talk',
  },
  queRecibes: 'What you get with the Assessment',
  entregables: [
    { titulo: 'A map of your business today', texto: 'Where time is lost and work gets messy.' },
    { titulo: 'The real opportunities', texto: 'What to automate, where AI helps and where it isn’t needed.' },
    { titulo: 'The security of each one', texto: 'Risks assessed before anything is implemented.' },
    { titulo: 'A roadmap by impact and risk', texto: 'With the reasoning behind every step.' },
  ],
  preguntasTitulo: 'FAQ',
  preguntas: [
    {
      pregunta: 'Why pay for an assessment?',
      respuesta: 'Because automating without understanding gets expensive. And the roadmap is yours: use it with anyone you like.',
    },
    {
      pregunta: 'We already have IT.',
      respuesta: 'Great. IT keeps the systems running; we look at how the business works. The roadmap gives them a guide.',
    },
    {
      pregunta: 'We already use ChatGPT.',
      respuesta: 'Good start. The difference is bringing AI into the processes that weigh the most, safely.',
    },
    { pregunta: 'We don’t have time.', respuesta: 'That’s exactly why. We ask very little of you, and it’s done in 7 to 30 days.' },
    { pregunta: 'What if we don’t need AI?', respuesta: 'We’ll tell you. Deciding not to implement is valuable too.' },
    { pregunta: 'What about our data?', respuesta: 'An NDA from day one, and data stored in the EU.' },
  ],
  final: { titulo: 'How much time is your business losing?', texto: 'Find out in 3 minutes.', contacto: 'Contact' },
};

const CONTENIDO: Record<Idioma, Contenido> = { es: ES, en: EN };

export function getContenido(idioma: Idioma): Contenido {
  return CONTENIDO[idioma];
}
