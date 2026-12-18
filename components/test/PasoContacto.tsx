'use client';

import Link from 'next/link';
import { forwardRef, useState, type FormEvent, type RefObject } from 'react';

import { getClasesBoton } from '@/components/Boton';
import { getRuta, type Idioma } from '@/lib/idioma';
import { OPCIONES_CUANDO, OPCIONES_PERSONAS } from '@/lib/test-ia360';

import {
  ORDEN_CAMPOS,
  validarContacto,
  type CampoContacto,
  type DatosContacto,
  type ErroresContacto,
} from './validacion';

const TEXTOS = {
  es: {
    titulo: '¿Dónde te enviamos tu resultado?',
    entradilla: 'Lo verás aquí mismo al momento y te llegará también por correo.',
    nombre: 'Nombre',
    email: 'Email',
    empresa: 'Empresa',
    personas: '¿Cuántas personas sois?',
    sector: 'Sector',
    cargo: 'Cargo',
    telefono: 'Teléfono',
    cuando: '¿Cuándo te gustaría ponerle solución?',
    aceptoAntes: 'He leído y acepto la',
    politica: 'política de privacidad',
    aceptoDespues: '. Usaremos tus datos para enviarte el resultado y, si quieres, hablar contigo sobre tu empresa.',
    calculando: 'Calculando tu resultado…',
    ver: 'Ver mi resultado',
  },
  en: {
    titulo: 'Where should we send your results?',
    entradilla: 'You’ll see them right here, and we’ll also send them to your inbox.',
    nombre: 'Name',
    email: 'Email',
    empresa: 'Company',
    personas: 'How many people are on your team?',
    sector: 'Industry',
    cargo: 'Job title',
    telefono: 'Phone',
    cuando: 'When would you like to tackle this?',
    aceptoAntes: 'I have read and accept the',
    politica: 'privacy policy',
    aceptoDespues: '. We’ll use your details to send you your results and, if you’d like, to talk with you about your business.',
    calculando: 'Calculating your results…',
    ver: 'See my results',
  },
} satisfies Record<Idioma, Record<string, string>>;

interface PasoContactoProps {
  idioma: Idioma;
  datos: DatosContacto;
  onCambio: (datos: DatosContacto) => void;
  privacidad: boolean;
  onPrivacidad: (valor: boolean) => void;
  /** Errores que devuelve el portal al enviar, por campo. */
  erroresServidor: ErroresContacto;
  errorGeneral: string | null;
  enviando: boolean;
  onEnviar: () => void;
  trampaRef: RefObject<HTMLInputElement>;
}

const CLASES_CAMPO =
  'mt-2 block min-h-14 w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-texto text-tinta placeholder:text-tinta-tenue ' +
  'transition-all duration-200 focus:border-celeste focus:bg-white/[0.06] focus:outline-none';

function MensajeError({ id, texto }: { id: string; texto?: string }) {
  if (!texto) return null;
  return (
    <p id={id} className="mt-2 text-detalle font-medium text-peligro">
      {texto}
    </p>
  );
}

interface CampoTextoProps {
  campo: Exclude<keyof DatosContacto, 'personas' | 'cuando'>;
  etiqueta: string;
  type?: string;
  autoComplete: string;
  inputMode?: 'email' | 'tel' | 'text';
  valor: string;
  error?: string;
  onCambio: (valor: string) => void;
  onSalir: () => void;
}

function CampoTexto({ campo, etiqueta, type = 'text', autoComplete, inputMode, valor, error, onCambio, onSalir }: CampoTextoProps) {
  const idError = `error-${campo}`;
  return (
    <div>
      <label htmlFor={`campo-${campo}`} className="text-detalle font-medium text-tinta">
        {etiqueta}
      </label>
      <input
        id={`campo-${campo}`}
        name={campo}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        value={valor}
        onChange={(e) => onCambio(e.target.value)}
        onBlur={onSalir}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? idError : undefined}
        aria-required
        className={`${CLASES_CAMPO} ${error ? 'border-peligro' : 'border-borde-campo'}`}
      />
      <MensajeError id={idError} texto={error} />
    </div>
  );
}

interface GrupoOpcionesProps<T extends string> {
  campo: 'personas' | 'cuando';
  etiqueta: string;
  opciones: { clave: T; texto: string }[];
  valor: T | '';
  error?: string;
  onCambio: (valor: T) => void;
  columnas: string;
}

/** Radios con aspecto de botón: grandes y fáciles de tocar en el móvil. */
function GrupoOpciones<T extends string>({ campo, etiqueta, opciones, valor, error, onCambio, columnas }: GrupoOpcionesProps<T>) {
  const idError = `error-${campo}`;
  return (
    <fieldset id={`campo-${campo}`} tabIndex={-1} aria-describedby={error ? idError : undefined} className="outline-none">
      <legend className="text-detalle font-medium text-tinta">{etiqueta}</legend>
      <div className={`mt-2 grid gap-2 ${columnas}`}>
        {opciones.map((o) => {
          const elegida = valor === o.clave;
          return (
            <label
              key={o.clave}
              className={`flex min-h-14 cursor-pointer items-center justify-center rounded-xl border px-3 py-2 text-center text-detalle font-medium transition-all duration-200 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-celeste ${
                elegida
                  ? 'border-celeste bg-celeste/15 text-white shadow-[0_0_28px_-6px_rgba(21,168,245,0.75),inset_0_0_0_1px_rgba(21,168,245,0.6)]'
                  : `bg-white/[0.035] text-tinta hover:border-celeste/50 hover:bg-white/[0.06] ${error ? 'border-peligro' : 'border-white/10'}`
              }`}
            >
              <input type="radio" name={campo} value={o.clave} checked={elegida} onChange={() => onCambio(o.clave)} className="sr-only" />
              {o.texto}
            </label>
          );
        })}
      </div>
      <MensajeError id={idError} texto={error} />
    </fieldset>
  );
}

function Spinner() {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className="h-5 w-5 animate-spin" fill="none">
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.3" strokeWidth="2.5" />
      <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export const PasoContacto = forwardRef<HTMLHeadingElement, PasoContactoProps>(function PasoContacto(
  { idioma, datos, onCambio, privacidad, onPrivacidad, erroresServidor, errorGeneral, enviando, onEnviar, trampaRef },
  tituloRef,
) {
  const [tocados, setTocados] = useState<Partial<Record<CampoContacto, boolean>>>({});
  const [intentado, setIntentado] = useState(false);

  const t = TEXTOS[idioma];
  const erroresLocales = validarContacto(datos, privacidad, idioma);
  // Un campo enseña su error al salir de él (o al intentar enviar); el del portal, hasta que se cambia algo.
  const getError = (campo: CampoContacto) =>
    (tocados[campo] || intentado ? erroresLocales[campo] : undefined) ?? erroresServidor[campo];

  const tocar = (campo: CampoContacto) => setTocados((t) => ({ ...t, [campo]: true }));
  const cambiar = <K extends keyof DatosContacto>(campo: K, valor: DatosContacto[K]) => onCambio({ ...datos, [campo]: valor });

  function enviar(evento: FormEvent) {
    evento.preventDefault();
    setIntentado(true);
    const primero = ORDEN_CAMPOS.find((c) => erroresLocales[c]);
    if (primero) {
      document.getElementById(`campo-${primero}`)?.focus();
      return;
    }
    onEnviar();
  }

  const texto = (campo: CampoTextoProps['campo'], etiqueta: string, autoComplete: string, extra: Partial<CampoTextoProps> = {}) => (
    <CampoTexto
      campo={campo}
      etiqueta={etiqueta}
      autoComplete={autoComplete}
      valor={datos[campo]}
      error={getError(campo)}
      onCambio={(v) => cambiar(campo, v)}
      onSalir={() => tocar(campo)}
      {...extra}
    />
  );

  return (
    <form noValidate onSubmit={enviar} className="relative">
      <h2 ref={tituloRef} tabIndex={-1} className="text-pregunta text-tinta outline-none">
        {t.titulo}
      </h2>
      <p className="mt-3 max-w-lectura text-tinta-suave">{t.entradilla}</p>

      <div className="mt-8 space-y-6">
        {texto('nombre', t.nombre, 'name')}
        {texto('email', t.email, 'email', { type: 'email', inputMode: 'email' })}
        {texto('empresa', t.empresa, 'organization')}
        <GrupoOpciones
          campo="personas"
          etiqueta={t.personas}
          opciones={OPCIONES_PERSONAS[idioma]}
          valor={datos.personas}
          error={getError('personas')}
          onCambio={(v) => cambiar('personas', v)}
          columnas="grid-cols-3"
        />
        {texto('sector', t.sector, 'off')}
        {texto('cargo', t.cargo, 'organization-title')}
        {texto('telefono', t.telefono, 'tel', { type: 'tel', inputMode: 'tel' })}
        <GrupoOpciones
          campo="cuando"
          etiqueta={t.cuando}
          opciones={OPCIONES_CUANDO[idioma]}
          valor={datos.cuando}
          error={getError('cuando')}
          onCambio={(v) => cambiar('cuando', v)}
          columnas="grid-cols-1 sm:grid-cols-3"
        />

        {/* Campo trampa: invisible para las personas, los robots lo rellenan. */}
        <div aria-hidden="true" className="absolute -left-[9999px] top-0 h-px w-px overflow-hidden">
          <label>
            Web
            <input ref={trampaRef} type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
          </label>
        </div>

        <div>
          <label className="flex cursor-pointer items-start gap-3 py-1 text-detalle text-tinta-suave">
            <input
              id="campo-privacidad"
              type="checkbox"
              checked={privacidad}
              onChange={(e) => {
                onPrivacidad(e.target.checked);
                tocar('privacidad');
              }}
              aria-invalid={Boolean(getError('privacidad'))}
              aria-describedby={getError('privacidad') ? 'error-privacidad' : undefined}
              className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-celeste"
            />
            <span>
              {t.aceptoAntes}{' '}
              <Link href={getRuta('privacidad', idioma)} target="_blank" className="font-medium text-acento underline underline-offset-2">
                {t.politica}
              </Link>
              {t.aceptoDespues}
            </span>
          </label>
          <MensajeError id="error-privacidad" texto={getError('privacidad')} />
        </div>
      </div>

      {errorGeneral && (
        <p role="alert" className="mt-8 border-l-[3px] border-peligro bg-peligro-suave px-4 py-3 text-detalle text-peligro">
          {errorGeneral}
        </p>
      )}

      <button type="submit" disabled={enviando} className={`${getClasesBoton()} mt-8 w-full`}>
        {enviando ? (
          <>
            <Spinner />
            {t.calculando}
          </>
        ) : (
          t.ver
        )}
      </button>
    </form>
  );
});
