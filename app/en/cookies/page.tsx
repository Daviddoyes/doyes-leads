/*
 * PENDIENTE DE REVISIÓN LEGAL. Equivalente en inglés de app/(es)/cookies. Si
 * algún día se añade analítica, píxeles de Meta o cualquier cookie que no sea
 * técnica, las dos páginas dejan de ser válidas.
 */
import type { Metadata } from 'next';

import { PaginaLegal } from '@/components/PaginaLegal';
import { getAlternativas } from '@/lib/idioma';
import { DATOS_EMPRESA as D } from '@/lib/marca';

export const metadata: Metadata = {
  title: 'Cookie Policy',
  description: 'This website does not use tracking or advertising cookies.',
  alternates: getAlternativas('cookies', 'en'),
};

export default function Cookies() {
  return (
    <PaginaLegal idioma="en" titulo="Cookie Policy" actualizado="December 2026">
      <h2>This website doesn’t use cookies</h2>
      <p>
        Cookies are small files that some websites store in your browser, often to track what you do or show you ads.{' '}
        <strong>This website doesn’t set any cookies</strong>: no analytics, advertising or social media cookies. That’s
        why we don’t show you a cookie banner.
      </p>
      <p>
        We also don’t load third-party content that could set them: fonts and images are served from this website itself.
      </p>

      <h2>The only thing we store in your browser</h2>
      <p>
        While you take the IA360 Test, the website uses your browser’s <strong>session storage</strong> (sessionStorage)
        for two things:
      </p>
      <ul>
        <li>So you don’t lose your answers if the page reloads halfway through (it often happens when coming back from Instagram).</li>
        <li>To remember which link brought you to the website, so it can be sent along with the test.</li>
      </ul>
      <p>
        This information is not a cookie, is not shared with anyone and is deleted automatically when you close the tab.
        When you finish the test, we also delete your answers from it. It is strictly necessary to provide the service you
        request.
      </p>

      <h2>Links to other services</h2>
      <p>
        If you book a call, the button takes you to Google Calendar, which has its own cookie policy. What happens there
        is outside this website’s control.
      </p>

      <h2>How to clear your browser data</h2>
      <p>
        You can clear any website’s storage from your browser settings (under privacy or site data). If you have any
        questions, email us at <a href={`mailto:${D.email}`}>{D.email}</a>.
      </p>
    </PaginaLegal>
  );
}
