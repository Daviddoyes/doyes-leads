import { Inter, Sofia_Sans_Extra_Condensed } from 'next/font/google';
import type { ReactNode } from 'react';

import type { Idioma } from '@/lib/idioma';

import { BotonWhatsApp } from './BotonWhatsApp';
import { CapturaOrigen } from './CapturaOrigen';

import '@/app/globals.css';

// next/font descarga las fuentes al compilar y las sirve desde la propia web:
// no hay peticiones a Google desde el navegador del visitante.
const inter = Inter({ variable: '--font-inter', subsets: ['latin'], display: 'swap' });
// Display de los títulos: estrecha, con carácter, en mayúsculas en titulares y secciones.
const display = Sofia_Sans_Extra_Condensed({ variable: '--font-display', subsets: ['latin'], weight: ['700', '800'], display: 'swap' });

const LANG: Record<Idioma, string> = { es: 'es', en: 'en-US' };

/**
 * El documento entero, igual en los dos idiomas. Cada idioma tiene su propio
 * layout raíz (app/(es) y app/en) solo para que <html lang> sea el correcto.
 */
export function Documento({ idioma, children }: { idioma: Idioma; children: ReactNode }) {
  return (
    <html lang={LANG[idioma]} className={`${inter.variable} ${display.variable} antialiased`}>
      <body className="flex min-h-dvh flex-col font-sans">
        <CapturaOrigen />
        {children}
        <BotonWhatsApp />
      </body>
    </html>
  );
}
