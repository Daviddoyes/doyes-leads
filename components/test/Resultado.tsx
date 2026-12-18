'use client';

import { forwardRef, useEffect, useState } from 'react';

import { EnlaceBoton } from '@/components/Boton';
import { getRuta, type Idioma } from '@/lib/idioma';
import { URL_RESERVA } from '@/lib/marca';
import { TEXTO_RESERVA, type ColorTest, type ResultadoTest } from '@/lib/test-ia360';

// Cada color con su brillo suave: la luz del semáforo sobre la noche.
const COLORES: Record<ColorTest, { fondo: string; texto: string; brillo: string }> = {
  verde: { fondo: 'bg-exito', texto: 'text-exito', brillo: 'shadow-[0_0_14px_1px_rgba(79,211,148,0.55)]' },
  ambar: { fondo: 'bg-aviso', texto: 'text-aviso', brillo: 'shadow-[0_0_14px_1px_rgba(246,189,84,0.55)]' },
  rojo: { fondo: 'bg-peligro', texto: 'text-peligro', brillo: 'shadow-[0_0_14px_1px_rgba(255,138,120,0.55)]' },
};
const NOMBRES: Record<Idioma, Record<ColorTest, string>> = {
  es: { verde: 'Verde', ambar: 'Ámbar', rojo: 'Rojo' },
  en: { verde: 'Green', ambar: 'Amber', rojo: 'Red' },
};

const TEXTOS = {
  es: {
    tuResultado: 'Tu resultado',
    de: 'de',
    puntos: 'puntos',
    bloques: 'Tu empresa, por bloques',
    masPuntos: 'Cuantos más puntos, más tiempo hay por recuperar.',
    mirar: 'Dónde mirar primero',
    siguiente: 'El siguiente paso',
    llamada:
      'En 30 minutos vemos tu resultado juntos y te decimos por dónde empezaríamos. Además, te hemos enviado el resultado por correo.',
    responde: 'Responde al correo con tu resultado y te llamamos.',
    spam: 'Si no lo ves en unos minutos, revisa la carpeta de spam o de promociones.',
    volver: 'Volver a la portada',
  },
  en: {
    tuResultado: 'Your results',
    de: 'out of',
    puntos: 'points',
    bloques: 'Your business, area by area',
    masPuntos: 'The more points, the more time there is to win back.',
    mirar: 'Where to look first',
    siguiente: 'The next step',
    llamada:
      'In 30 minutes we’ll go over your results together and tell you where we’d start. We’ve also emailed you your results.',
    responde: 'Reply to the email with your results and we’ll give you a call.',
    spam: 'If you don’t see it within a few minutes, check your spam or promotions folder.',
    volver: 'Back to the home page',
  },
} satisfies Record<Idioma, Record<string, string>>;
const ORDEN_SEMAFORO: ColorTest[] = ['verde', 'ambar', 'rojo'];
const DURACION_CUENTA = 600;

/** Al aparecer el resultado, la cifra cuenta hasta su valor y las barras se llenan. Una vez. */
function useAparicion(objetivo: number) {
  const [valor, setValor] = useState(0);
  const [lleno, setLleno] = useState(false);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setValor(objetivo);
      setLleno(true);
      return;
    }
    const inicio = performance.now();
    let fotograma = requestAnimationFrame(function paso(ahora) {
      const t = Math.min((ahora - inicio) / DURACION_CUENTA, 1);
      setValor(Math.round(objetivo * (1 - (1 - t) ** 3)));
      if (t < 1) fotograma = requestAnimationFrame(paso);
    });
    const temporizador = window.setTimeout(() => setLleno(true), 80);
    return () => {
      cancelAnimationFrame(fotograma);
      window.clearTimeout(temporizador);
    };
  }, [objetivo]);
  return { valor, lleno };
}

interface ResultadoProps {
  resultado: ResultadoTest;
  idioma: Idioma;
}

export const Resultado = forwardRef<HTMLHeadingElement, ResultadoProps>(function Resultado({ resultado, idioma }, ref) {
  const t = TEXTOS[idioma];
  const { valor, lleno } = useAparicion(resultado.puntos);
  const colores = COLORES[resultado.color];
  // La agenda de la web manda; si no está configurada, la que indique el portal.
  const urlReserva = URL_RESERVA ?? resultado.llamada.url;

  return (
    <div className="entrar mt-10 sm:mt-14">
      <section aria-labelledby="resultado-titulo">
        <p className="text-detalle text-tinta-tenue">{t.tuResultado}</p>
        <div className="mt-3 flex items-end justify-between gap-6">
          <p className="flex items-baseline gap-3">
            <span className="text-display font-bold tabular-nums text-tinta" aria-hidden="true">
              {valor}
            </span>
            <span className="sr-only">{resultado.puntos}</span>
            <span className="text-tinta-tenue">
              {t.de} {resultado.maximo} {t.puntos}
            </span>
          </p>
          {/* Semáforo: tres tramos, el que toca encendido. */}
          <div aria-hidden="true" className="mb-3 flex gap-1">
            {ORDEN_SEMAFORO.map((c) => (
              <span key={c} className={`h-1.5 w-7 rounded-full ${c === resultado.color ? `${COLORES[c].fondo} ${COLORES[c].brillo}` : 'bg-white/10'}`} />
            ))}
          </div>
        </div>
        <p className={`mt-4 text-detalle font-medium ${colores.texto}`}>{resultado.nombreColor}</p>
        <h2 ref={ref} id="resultado-titulo" tabIndex={-1} className="mt-1 text-titulo text-tinta outline-none">
          {resultado.titular}
        </h2>
        <p className="mt-4 max-w-lectura text-tinta-suave">{resultado.mensaje}</p>
      </section>

      <section aria-labelledby="bloques-titulo" className="mt-12 border-t border-white/10 pt-10">
        <h2 id="bloques-titulo" className="text-subtitulo text-tinta">
          {t.bloques}
        </h2>
        <p className="mt-1 text-detalle text-tinta-tenue">{t.masPuntos}</p>
        <ul className="mt-6 space-y-6">
          {resultado.bloques.map((b, i) => {
            const c = COLORES[b.color];
            const porcentaje = b.maximo > 0 ? (b.puntos / b.maximo) * 100 : 0;
            return (
              <li key={b.clave}>
                <div className="flex items-baseline justify-between gap-4 text-detalle">
                  <span className="font-medium text-tinta">{b.nombre}</span>
                  <span className={`shrink-0 tabular-nums ${c.texto}`}>
                    {NOMBRES[idioma][b.color]}, {b.puntos} {t.de} {b.maximo}
                  </span>
                </div>
                <div className="mt-2 h-1.5 rounded-full bg-white/10" aria-hidden="true">
                  <div
                    className={`h-full rounded-full ${c.fondo} ${c.brillo} transition-[width] duration-700 ease-out`}
                    style={{ width: lleno ? `${Math.max(porcentaje, 3)}%` : '0%', transitionDelay: `${i * 70}ms` }}
                  />
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      {resultado.destacados.length > 0 && (
        <section aria-labelledby="destacados-titulo" className="mt-12 border-t border-white/10 pt-10">
          <h2 id="destacados-titulo" className="text-subtitulo text-tinta">
            {t.mirar}
          </h2>
          <div className="mt-6 space-y-6">
            {resultado.destacados.map((d) => (
              <article key={d.clave}>
                <h3 className="text-detalle font-medium text-tinta">{d.nombre}</h3>
                <p className="mt-1 max-w-lectura text-tinta">{d.frase}</p>
              </article>
            ))}
          </div>
        </section>
      )}

      <section aria-labelledby="siguiente-titulo" className="mt-12 border-t border-white/10 pt-10">
        {resultado.llamada.mostrar ? (
          <>
            <h2 id="siguiente-titulo" className="text-subtitulo text-tinta">
              {t.siguiente}
            </h2>
            <p className="mt-2 max-w-lectura text-tinta-suave">{t.llamada}</p>
            {urlReserva ? (
              <EnlaceBoton href={urlReserva} className="mt-8 w-full">
                {TEXTO_RESERVA[idioma]}
              </EnlaceBoton>
            ) : (
              // Texto propio y no el del portal: la web habla siempre en plural.
              <p className="mt-6 font-medium text-tinta">{t.responde}</p>
            )}
          </>
        ) : (
          <>
            <h2 id="siguiente-titulo" className="text-subtitulo text-tinta">
              {resultado.llamada.texto}
            </h2>
            <p className="mt-2 max-w-lectura text-tinta-suave">{t.spam}</p>
          </>
        )}
      </section>

      <p className="mt-12 border-t border-white/10 pt-6">
        <EnlaceBoton href={getRuta('portada', idioma)} variante="texto">
          {t.volver}
        </EnlaceBoton>
      </p>
    </div>
  );
});
