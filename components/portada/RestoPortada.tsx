import { Pie } from '@/components/Pie';
import type { Idioma } from '@/lib/idioma';

import {
  SeccionComoTrabajamos,
  SeccionFinal,
  SeccionGanas,
  SeccionMetodo,
  SeccionPartner,
  SeccionPreguntas,
  SeccionQueRecibes,
  SeccionTeSuena,
} from './Secciones';

/** Lo que va debajo de la primera pantalla de la portada: sin cabecera, "Contacto" va al final y al pie. */
export function RestoPortada({ idioma }: { idioma: Idioma }) {
  return (
    <>
      <SeccionTeSuena idioma={idioma} />
      <SeccionGanas idioma={idioma} />
      <SeccionMetodo idioma={idioma} />
      <SeccionComoTrabajamos idioma={idioma} />
      <SeccionQueRecibes idioma={idioma} />
      <SeccionPreguntas idioma={idioma} />
      <SeccionPartner idioma={idioma} />
      <SeccionFinal idioma={idioma} conContacto />
    </>
  );
}

export function PieConContacto({ idioma }: { idioma: Idioma }) {
  return <Pie idioma={idioma} conContacto />;
}
