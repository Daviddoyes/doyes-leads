import type { Metadata, Viewport } from 'next';

import { Documento } from '@/components/Documento';
import { getAlternativas } from '@/lib/idioma';
import { URL_SITIO } from '@/lib/marca';

const TITULO = 'IA360Empresas · Get your business in order. Then power it with AI.';
const DESCRIPCION =
  'Take the free IA360 Test: in 3 minutes, see where your business stands, what to fix first and where AI can save you time and money.';

export const metadata: Metadata = {
  metadataBase: new URL(URL_SITIO),
  title: { default: TITULO, template: '%s · IA360Empresas' },
  description: DESCRIPCION,
  applicationName: 'IA360Empresas',
  authors: [{ name: 'Doyes Digital' }],
  alternates: getAlternativas('portada', 'en'),
  openGraph: {
    type: 'website',
    locale: 'en_US',
    alternateLocale: 'es_ES',
    siteName: 'IA360Empresas · Doyes Digital',
    title: TITULO,
    description: DESCRIPCION,
    url: '/en',
    // La misma imagen que en español (app/opengraph-image.png, con texto en español), con el alt en inglés.
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'IA360Empresas: Get your business in order. Then power it with AI. Take the free test.',
      },
    ],
  },
  twitter: { card: 'summary_large_image', title: TITULO, description: DESCRIPCION },
};

export const viewport: Viewport = {
  themeColor: '#01030d',
  width: 'device-width',
  initialScale: 1,
};

export default function LayoutIngles({ children }: { children: React.ReactNode }) {
  return <Documento idioma="en">{children}</Documento>;
}
