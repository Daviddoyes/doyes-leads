import type { Metadata, Viewport } from 'next';

import { Documento } from '@/components/Documento';
import { getAlternativas } from '@/lib/idioma';
import { URL_SITIO } from '@/lib/marca';

const TITULO = 'IA360Empresas · Ordena tu empresa. Poténciala con IA.';
const DESCRIPCION =
  'Haz el Test IA360 gratis: en 3 minutos sabrás cómo está tu empresa, qué ordenar y dónde la IA te ahorra tiempo y dinero.';

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: { default: TITULO, template: '%s · IA360Empresas' },
  description: DESCRIPCION,
  applicationName: 'IA360Empresas',
  authors: [{ name: 'Doyes Digital' }],
  alternates: getAlternativas('portada', 'es'),
  openGraph: {
    type: 'website',
    locale: 'es_ES',
    alternateLocale: 'en_US',
    siteName: 'IA360Empresas · Doyes Digital',
    title: TITULO,
    description: DESCRIPCION,
    url: '/',
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION },
};

export const viewport: Viewport = {
  themeColor: '#01030d',
  width: 'device-width',
  initialScale: 1,
};

export default function LayoutEspanol({ children }: { children: React.ReactNode }) {
  return <Documento idioma="es">{children}</Documento>;
}
