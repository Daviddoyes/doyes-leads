/*
 * PENDIENTE DE REVISIÓN LEGAL. Política de privacidad para la versión en
 * inglés (EE. UU.), equivalente a app/(es)/privacidad: si cambian los
 * proveedores o lo que guarda el portal, hay que actualizar las dos.
 * Primera versión: debe revisarla un abogado antes de darla por definitiva.
 */
import type { Metadata } from 'next';

import { PaginaLegal, TablaLegal } from '@/components/PaginaLegal';
import { getAlternativas } from '@/lib/idioma';
import { DATOS_EMPRESA as D } from '@/lib/marca';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'What information the IA360 Test collects, how we use it, where it is stored and how to exercise your rights.',
  alternates: getAlternativas('privacidad', 'en'),
};

export default function Privacy() {
  const email = <a href={`mailto:${D.email}`}>{D.email}</a>;
  return (
    <PaginaLegal idioma="en" titulo="Privacy Policy" actualizado="December 18, 2026">
      <p>
        This policy explains, in plain language, what personal information we collect on this website, how we use it and
        what choices and rights you have.
      </p>

      <h2>1. Who we are</h2>
      <TablaLegal
        filas={[
          ['Company', D.razonSocial],
          ['Legal form', D.formaJuridica.en],
          ['Address', D.domicilio],
          ['Brand', D.marca],
          ['Email', email],
          ['Phone', <a key="tel" href={`tel:${D.telefonoEnlace}`}>{D.telefono}</a>],
        ]}
      />

      <h2>2. What we collect</h2>
      <p>
        We only collect information when you take the <strong>IA360 Test</strong> or contact us (business outreach is
        covered in section 9). You can browse the website without giving us any information. When you take the test, we
        store:
      </p>
      <ul>
        <li>
          <strong>Your test answers</strong>: the ten questions about how your business runs and what you write in the
          open question (what made you look for an improvement and what you’d like to achieve).
        </li>
        <li>
          <strong>Your contact details</strong>: name, email, company, team size, industry, job title, phone number and
          when you’d like to tackle the issue.
        </li>
        <li>
          <strong>Your results</strong>, calculated from your answers (score, traffic light and areas).
        </li>
        <li>
          <strong>How you found us</strong>: the page you landed on, the website that linked to us and, if the link
          included them, campaign parameters (for example, that you came from Instagram).
        </li>
        <li>
          <strong>Minimal technical data</strong>: the date and time you accepted this policy and an encrypted fingerprint
          of your IP address (not the IP itself), used only to prevent abuse.
        </li>
      </ul>
      <p>
        We don’t ask for sensitive information (health, beliefs, etc.). Please don’t include any in the open question.
      </p>

      <h2>3. How we use it</h2>
      <ul>
        <li>To calculate your test results, show them on screen and email them to you.</li>
        <li>
          To get in touch about your results and, if you’re interested, offer you a call or a proposal for the
          IA360Empresas Assessment.
        </li>
        <li>To understand, in aggregate, which channels bring visitors (for example, Instagram) and improve the website.</li>
      </ul>
      <p>
        Your results are calculated automatically from your answers, but they are guidance only: no decision with legal
        effects on you or your business is made based on them.
      </p>
      <p>
        We don’t send advertising or newsletters (other than the business outreach in section 9).{' '}
        <strong>We do not sell or share your personal information</strong>, including for targeted advertising.
      </p>

      <h2>4. Legal basis (for visitors in the EU and UK)</h2>
      <p>
        If you are in the European Union or the United Kingdom, we process your information based on{' '}
        <strong>your consent</strong>, which you give by checking the box before submitting the test (Article 6(1)(a)
        GDPR), and on the <strong>steps you ask us to take before a contract</strong> (Article 6(1)(b) GDPR): sending you
        your results, answering your questions and, if you request one, preparing a proposal. You can withdraw your
        consent at any time.
      </p>

      <h2>5. Where it is stored and who helps us</h2>
      <p>
        Your information is stored <strong>in the European Union</strong>, in a Supabase database hosted in Ireland. We
        work with these service providers, who process information only on our instructions and under a data processing
        agreement:
      </p>
      <TablaLegal
        filas={[
          ['Supabase', 'Database that stores test answers and contact details. Servers in Ireland (EU).'],
          ['Vercel', 'Hosting for the website and for the portal that calculates the results.'],
          ['Resend', 'Delivery of the email with your results.'],
        ]}
      />
      <p>
        {D.razonSocial}, Vercel and Resend are based in the United States. Where information leaves the European Economic
        Area, the transfer relies on the EU-U.S. Data Privacy Framework or on the Standard Contractual Clauses approved by
        the European Commission.
      </p>

      <h2>6. How long we keep it</h2>
      <p>
        For as long as we’re talking with you about your business and, if we don’t end up working together, for up to two
        years after our last contact. If you become a client, your information is governed by our contract and kept for
        the periods required by law. If you ask us to delete it sooner, we will.
      </p>

      <h2>7. Your rights and choices</h2>
      <p>Wherever you live, you can ask us at any time to:</p>
      <ul>
        <li>
          <strong>Access</strong> the information we hold about you.
        </li>
        <li>
          <strong>Correct</strong> anything that is inaccurate.
        </li>
        <li>
          <strong>Delete</strong> your information.
        </li>
        <li>
          <strong>Stop contacting you</strong>, or limit how we use your information.
        </li>
        <li>
          <strong>Receive a copy</strong> in a format you can take elsewhere.
        </li>
        <li>
          <strong>Withdraw your consent</strong>.
        </li>
      </ul>
      <p>
        To make a request, email {email} from the address you used for the test, or write to {D.razonSocial},{' '}
        {D.domicilio}, telling us what you’d like us to do. We’ll respond within 30 days. If we have reasonable doubts
        about your identity, we may ask you to verify it. We will never treat you differently for exercising your rights.
      </p>
      <p>
        If you are in the EU or the UK, you can also lodge a complaint with your local data protection authority (in
        Spain, the <a href="https://www.aepd.es" target="_blank" rel="noopener noreferrer">AEPD</a>).
      </p>

      <h2>8. Security</h2>
      <p>
        All communication with the website is encrypted (HTTPS), access to the information is restricted to{' '}
        {D.razonSocial}, and we apply technical and organizational measures appropriate to the risk to prevent loss or
        unauthorized access.
      </p>

      <h2>9. Business outreach</h2>
      <p>
        {D.razonSocial} ({D.marca}) may reach out to businesses to introduce its services. To do so, we only use{' '}
        <strong>publicly available business information</strong>: the company’s name, website, industry, location, and the
        general phone number and email published on its own website, plus the public LinkedIn profile of the person we
        speak with. We record where each piece of information came from.
      </p>
      <p>
        We first reach out by phone or LinkedIn. <strong>We only send an email if the person tells us they want to
        receive it</strong>; we keep their name, job title, email and the date they agreed.
      </p>
      <TablaLegal
        filas={[
          ['Purpose', 'To introduce our consulting services and, if the business agrees, send them the IA360 Test.'],
          [
            'Basis',
            'Our legitimate interest in professional business-to-business contact and, for emails, the person’s consent.',
          ],
          [
            'Retention',
            'For as long as there is a business relationship or, with no reply, up to two years. If you ask us not to contact you, we keep only what we need to make sure we don’t do so again.',
          ],
          [
            'Opting out',
            <span key="derechos">
              You can opt out at any time by replying “no” to our message or by emailing {email}, and you can ask to
              access, correct or delete your information.
            </span>,
          ],
        ]}
      />

      <h2>10. WhatsApp</h2>
      <p>
        If you contact us on WhatsApp, your messages are also handled by <strong>Meta Platforms</strong>, the service
        provider, under its own privacy policy.
      </p>

      <h2>11. Children</h2>
      <p>This website is intended for businesses. We do not knowingly collect information from anyone under 16.</p>

      <h2>12. Changes to this policy</h2>
      <p>
        If we make an important change, we’ll update this page and the date at the top. If the change affects information
        you’ve already given us, we’ll let you know.
      </p>
    </PaginaLegal>
  );
}
