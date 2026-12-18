/*
 * PENDIENTE DE REVISIÓN LEGAL. Términos de uso para la versión en inglés
 * (EE. UU.), equivalentes al aviso legal en español (app/(es)/aviso-legal).
 * Primera versión: debe revisarla un abogado antes de darla por definitiva.
 */
import type { Metadata } from 'next';

import { PaginaLegal, TablaLegal } from '@/components/PaginaLegal';
import { getAlternativas, getRuta } from '@/lib/idioma';
import { DATOS_EMPRESA as D, URL_SITIO } from '@/lib/marca';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description: 'Who owns doyesdigital.com and the terms for using the website.',
  alternates: getAlternativas('avisoLegal', 'en'),
};

export default function Terms() {
  return (
    <PaginaLegal idioma="en" titulo="Terms of Use" actualizado="December 2026">
      <h2>1. Who owns this website</h2>
      <p>
        This website, {URL_SITIO.replace('https://', '')}, and the services offered on it are owned and provided by{' '}
        {D.razonSocial}. {D.marca} is a brand of {D.razonSocial}.
      </p>
      <TablaLegal
        filas={[
          ['Owner', D.razonSocial],
          ['Legal form', D.formaJuridica.en],
          ['Address', D.domicilio],
          ['Brand', D.marca],
          ['Email', <a key="email" href={`mailto:${D.email}`}>{D.email}</a>],
          ['Phone', <a key="tel" href={`tel:${D.telefonoEnlace}`}>{D.telefono}</a>],
        ]}
      />

      <h2>2. What this website is for</h2>
      <p>
        This website presents the business process and artificial intelligence consulting services that {D.razonSocial}{' '}
        provides under the {D.marca} brand and the IA360Empresas name. It also lets you take the IA360 Test, a free
        questionnaire that gives you a first read on where your business stands.
      </p>

      <h2>3. Using the website</h2>
      <p>
        By using this website, you agree to these Terms of Use. You agree to use it lawfully, not to interfere with how it
        works, and to provide information that is accurate and belongs to you or your company.
      </p>
      <p>
        The IA360 Test results are for guidance only: they are calculated automatically from your answers and are not a
        substitute for a professional assessment of your business. Prices shown on the website are indicative and do not
        constitute a binding offer; each service is set out in a written proposal.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        The text, design, logos, trademarks (including {D.marca} and IA360Empresas), the IA360 Test and all other content
        on this website belong to {D.razonSocial} or are used with their owners’ permission. You may not copy, distribute
        or modify them without written permission, except for personal, non-commercial use.
      </p>

      <h2>5. Disclaimer and limitation of liability</h2>
      <p>
        We do our best to keep the website working and its information accurate, but it is provided “as is” and “as
        available”, without warranties of any kind. To the fullest extent permitted by law, {D.razonSocial} is not liable
        for any damages arising from service interruptions, misuse of the website, or decisions made solely on the basis
        of the test results.
      </p>

      <h2>6. Links to other websites</h2>
      <p>
        Some links take you to third-party services, such as the calendar for booking a call. We don’t control those
        websites and are not responsible for their content or policies, which we encourage you to review.
      </p>

      <h2>7. Privacy and cookies</h2>
      <p>
        How we handle your personal information is explained in our <a href={getRuta('privacidad', 'en')}>Privacy
        Policy</a>. This website does not use tracking cookies; details are in our{' '}
        <a href={getRuta('cookies', 'en')}>Cookie Policy</a>.
      </p>

      <h2>8. Governing law</h2>
      <p>
        These Terms of Use are governed by the laws of the State of Wyoming, USA, without regard to its conflict of laws
        rules. Any dispute will be brought before the competent state or federal courts located in Wyoming, unless
        applicable law gives you the right to bring it elsewhere.
      </p>

      <h2>9. Changes</h2>
      <p>
        We may update these Terms of Use from time to time. When we do, we’ll post the new version here and change the
        date at the top.
      </p>
    </PaginaLegal>
  );
}
