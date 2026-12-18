import type { Metadata } from 'next';

import { Cabecera } from '@/components/Cabecera';
import { TestIA360 } from '@/components/test/TestIA360';
import { getAlternativas } from '@/lib/idioma';

export const metadata: Metadata = {
  title: 'IA360 Test',
  description: '10 questions, about 3 minutes. Find out how much time your business is losing and where to start winning it back.',
  alternates: getAlternativas('test', 'en'),
  // Defining openGraph here means Next doesn't inherit the home page image: it's set again.
  openGraph: {
    title: 'IA360 Test · How much time is your business losing?',
    description: '10 questions, about 3 minutes. Get your traffic-light results instantly.',
    url: '/en/test',
    images: [
      {
        url: '/opengraph-image.png',
        width: 1200,
        height: 630,
        alt: 'IA360Empresas: Get your business in order. Then power it with AI. Take the free test.',
      },
    ],
  },
};

export default function PaginaTest() {
  return (
    <>
      <Cabecera idioma="en" />
      <main className="flex flex-1 flex-col">
        <TestIA360 idioma="en" />
      </main>
    </>
  );
}
