import { Link } from "react-router-dom";
import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";

// Template written for a Belgian photography business. Have it checked against how you actually
// work (email provider, form service, gallery platform, accountant) before launch.
export default function Privacy() {
  return (
    <LegalLayout
      title="Privacy policy"
      intro={`This policy explains what personal data ${SITE.name} collects, why, and what rights you have under the EU General Data Protection Regulation (GDPR).`}
    >
      <h2>1. Who we are</h2>
      <p>The controller responsible for your personal data is:</p>
      <ul>
        <li>
          {SITE.legalName}, trading as {SITE.name}
        </li>
        <li>{SITE.address}</li>
        <li>Enterprise number {SITE.enterpriseNumber}</li>
        <li>
          Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a>
        </li>
      </ul>

      <h2>2. What data we collect</h2>
      <ul>
        <li>
          <strong>Inquiries:</strong> when you use the contact form or email or call us, we receive
          your name, email address, phone number (if given), preferred date, the service you're
          interested in and your message.
        </li>
        <li>
          <strong>Clients:</strong> when you book us, we also process billing details, addresses and
          the information needed to plan and deliver your shoot.
        </li>
        <li>
          <strong>Photos and film:</strong> images in which you can be recognised are personal data.
        </li>
        <li>
          <strong>Technical data:</strong> our hosting provider automatically processes your IP
          address, browser type and the time of your visit to deliver and protect the website.
        </li>
        <li>
          <strong>Cookie preference:</strong> your cookie choice is stored on your own device. See
          our <Link to="/cookies">cookie policy</Link>.
        </li>
      </ul>

      <h2>3. Why we use it and on what legal basis</h2>
      <ul>
        <li>
          To answer your inquiry and prepare a quote: steps taken at your request before entering
          into a contract (Art. 6(1)(b) GDPR).
        </li>
        <li>
          To plan and deliver the photography or film you booked: performance of a contract (Art.
          6(1)(b)).
        </li>
        <li>To keep invoices and accounting records: legal obligation (Art. 6(1)(c)).</li>
        <li>To keep the website secure and working: our legitimate interest (Art. 6(1)(f)).</li>
        <li>
          To show images of you in our portfolio or on social media: only with your consent (Art.
          6(1)(a)), which you can withdraw at any time.
        </li>
        <li>
          Showing the Calendly booking calendar: only with your consent. Booking a call is a step
          you take before entering into a contract (Art. 6(1)(b)).
        </li>
        <li>
          To send you our newsletter about mini sessions, offers and news: only if you tick the box
          on our contact form and confirm via the email we send you (Art. 6(1)(a)). You can
          unsubscribe at any time with the link in every newsletter.
        </li>
        <li>Analytics or marketing cookies: only with your consent. We currently don't use any.</li>
      </ul>
      <p>We never sell your data and we don't use it for automated decision-making or profiling.</p>

      <h2>4. Who we share it with</h2>
      <p>
        We only share data with service providers that help us run our business, under a data
        processing agreement where required:
      </p>
      <ul>
        <li>Website hosting: {SITE.hosting}</li>
        <li>
          Email delivery, contact management and newsletters: Brevo (Sendinblue SAS, France). Data
          is processed in the European Union.
        </li>
        <li>
          Appointment booking: Calendly LLC (United States), when you book a call through our
          contact page. Calendly only loads after you allow it.
        </li>
        <li>Online galleries and file delivery: [name of your gallery platform]</li>
        <li>Our accountant, for invoices and tax filings</li>
      </ul>
      <p>We may also disclose data when the law requires it.</p>

      <h2>5. Transfers outside the EU</h2>
      <p>
        Some providers, such as our hosting provider, are based in the United States. Where data
        leaves the European Economic Area, we rely on the EU-US Data Privacy Framework or the
        European Commission's Standard Contractual Clauses to protect it.
      </p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li>Newsletter subscribers: until you unsubscribe.</li>
        <li>Inquiries that don't lead to a booking: up to 12 months after our last contact.</li>
        <li>
          Client files and invoices: as long as Belgian accounting and tax law requires (currently 7
          years).
        </li>
        <li>
          Photos and film: we keep a backup of delivered work for [X years] so we can help if you
          lose your copies.
        </li>
        <li>
          Hosting logs: a short period set by our hosting provider, typically a few days to weeks.
        </li>
      </ul>

      <h2>7. Your rights</h2>
      <p>
        You have the right to access your data, have it corrected or erased, restrict or object to
        its processing, receive it in a portable format, and withdraw consent at any time without
        affecting earlier processing. Email us at <a href={`mailto:${SITE.email}`}>{SITE.email}</a>{" "}
        and we'll respond within one month.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you think we're mishandling your data, please contact us first. You can also lodge a
        complaint with the Belgian Data Protection Authority (Gegevensbeschermingsautoriteit /
        Autorité de protection des données), Drukpersstraat 35, 1000 Brussels,{" "}
        <a href="https://www.dataprotectionauthority.be" target="_blank" rel="noopener noreferrer">
          www.dataprotectionauthority.be
        </a>
        .
      </p>

      <h2>9. Security</h2>
      <p>
        We protect your data with appropriate technical and organisational measures, including
        encrypted connections (HTTPS), access-controlled accounts and secure backups.
      </p>

      <h2>10. Changes</h2>
      <p>
        We may update this policy when our services or the law change. The date at the top shows
        when it was last revised.
      </p>
    </LegalLayout>
  );
}
