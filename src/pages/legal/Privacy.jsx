import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";
import { Link, useLang } from "../../lib/i18n";

// Template written for a Belgian photography business, in English and Dutch. Have it checked
// against how you actually work (gallery platform, accountant) before launch, and keep both
// languages in sync.
const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const dpa = (
  <a href="https://www.dataprotectionauthority.be" target="_blank" rel="noopener noreferrer">
    www.dataprotectionauthority.be
  </a>
);

function English() {
  return (
    <>
      <h2>1. Who we are</h2>
      <p>The controller responsible for your personal data is:</p>
      <ul>
        <li>
          {SITE.legalName}, trading as {SITE.name}
        </li>
        <li>{SITE.address}</li>
        <li>Enterprise number {SITE.enterpriseNumber}</li>
        <li>Email: {mail}</li>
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
          Showing the Calendly booking calendar: only with your consent. Booking a session is a step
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
          Appointment booking: Calendly LLC (United States), when you book a session through our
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
        affecting earlier processing. Email us at {mail} and we'll respond within one month.
      </p>

      <h2>8. Complaints</h2>
      <p>
        If you think we're mishandling your data, please contact us first. You can also lodge a
        complaint with the Belgian Data Protection Authority (Gegevensbeschermingsautoriteit /
        Autorité de protection des données), Drukpersstraat 35, 1000 Brussels, {dpa}.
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
    </>
  );
}

function Dutch() {
  return (
    <>
      <h2>1. Wie we zijn</h2>
      <p>De verwerkingsverantwoordelijke voor je persoonsgegevens is:</p>
      <ul>
        <li>
          {SITE.legalName}, handelend onder de naam {SITE.name}
        </li>
        <li>{SITE.address}</li>
        <li>Ondernemingsnummer {SITE.enterpriseNumber}</li>
        <li>E-mail: {mail}</li>
      </ul>

      <h2>2. Welke gegevens we verzamelen</h2>
      <ul>
        <li>
          <strong>Aanvragen:</strong> als je het contactformulier gebruikt, ons mailt of belt,
          ontvangen we je naam, e-mailadres, telefoonnummer (indien opgegeven), gewenste datum, de
          dienst waarin je interesse hebt en je bericht.
        </li>
        <li>
          <strong>Klanten:</strong> als je ons boekt, verwerken we ook facturatiegegevens, adressen
          en de informatie die nodig is om je shoot te plannen en af te leveren.
        </li>
        <li>
          <strong>Foto's en film:</strong> beelden waarop je herkenbaar bent, zijn persoonsgegevens.
        </li>
        <li>
          <strong>Technische gegevens:</strong> onze hostingprovider verwerkt automatisch je
          IP-adres, browsertype en het tijdstip van je bezoek om de website te leveren en te
          beveiligen.
        </li>
        <li>
          <strong>Cookievoorkeur:</strong> je cookiekeuze wordt op je eigen toestel bewaard. Zie ons{" "}
          <Link to="/cookies">cookiebeleid</Link>.
        </li>
      </ul>

      <h2>3. Waarom we ze gebruiken en op welke rechtsgrond</h2>
      <ul>
        <li>
          Om je aanvraag te beantwoorden en een offerte op te maken: stappen op jouw verzoek vóór
          het sluiten van een overeenkomst (art. 6.1.b AVG).
        </li>
        <li>
          Om de geboekte fotografie of film te plannen en af te leveren: uitvoering van een
          overeenkomst (art. 6.1.b).
        </li>
        <li>Om facturen en boekhouding bij te houden: wettelijke verplichting (art. 6.1.c).</li>
        <li>Om de website veilig en werkend te houden: ons gerechtvaardigd belang (art. 6.1.f).</li>
        <li>
          Om beelden van jou in ons portfolio of op sociale media te tonen: enkel met je toestemming
          (art. 6.1.a), die je altijd kan intrekken.
        </li>
        <li>
          Het tonen van de Calendly-boekingskalender: enkel met je toestemming. Een shoot boeken is
          een stap die je zet vóór het sluiten van een overeenkomst (art. 6.1.b).
        </li>
        <li>
          Om je onze nieuwsbrief over minishoots, aanbiedingen en nieuws te sturen: enkel als je het
          vakje op ons contactformulier aanvinkt en bevestigt via de e-mail die we je sturen (art.
          6.1.a). Je kan je altijd uitschrijven via de link in elke nieuwsbrief.
        </li>
        <li>
          Statistiek- of marketingcookies: enkel met je toestemming. Momenteel gebruiken we er geen.
        </li>
      </ul>
      <p>
        We verkopen je gegevens nooit en gebruiken ze niet voor geautomatiseerde besluitvorming of
        profilering.
      </p>

      <h2>4. Met wie we ze delen</h2>
      <p>
        We delen gegevens enkel met dienstverleners die ons helpen onze zaak te runnen, waar nodig
        met een verwerkersovereenkomst:
      </p>
      <ul>
        <li>Websitehosting: {SITE.hosting}</li>
        <li>
          E-mailverzending, contactbeheer en nieuwsbrieven: Brevo (Sendinblue SAS, Frankrijk).
          Gegevens worden verwerkt in de Europese Unie.
        </li>
        <li>
          Afspraken boeken: Calendly LLC (Verenigde Staten), als je via onze contactpagina een shoot
          boekt. Calendly laadt pas nadat je dat toestaat.
        </li>
        <li>Online galerijen en het bezorgen van bestanden: [naam van je galerijplatform]</li>
        <li>Onze boekhouder, voor facturen en belastingaangiftes</li>
      </ul>
      <p>We kunnen gegevens ook doorgeven als de wet dat vereist.</p>

      <h2>5. Doorgifte buiten de EU</h2>
      <p>
        Sommige dienstverleners, zoals onze hostingprovider, zijn gevestigd in de Verenigde Staten.
        Wanneer gegevens de Europese Economische Ruimte verlaten, steunen we op het EU-VS Data
        Privacy Framework of op de modelcontractbepalingen van de Europese Commissie om ze te
        beschermen.
      </p>

      <h2>6. Hoe lang we ze bewaren</h2>
      <ul>
        <li>Abonnees van de nieuwsbrief: tot je je uitschrijft.</li>
        <li>Aanvragen die niet tot een boeking leiden: tot 12 maanden na ons laatste contact.</li>
        <li>
          Klantendossiers en facturen: zo lang als de Belgische boekhoud- en belastingwetgeving
          vereist (momenteel 7 jaar).
        </li>
        <li>
          Foto's en film: we bewaren een back-up van afgeleverd werk gedurende [X jaar], zodat we je
          kunnen helpen als je je kopieën kwijt bent.
        </li>
        <li>
          Hostinglogs: een korte periode die onze hostingprovider bepaalt, meestal enkele dagen tot
          weken.
        </li>
      </ul>

      <h2>7. Je rechten</h2>
      <p>
        Je hebt het recht om je gegevens in te kijken, te laten verbeteren of wissen, de verwerking
        te beperken of er bezwaar tegen te maken, ze in een overdraagbaar formaat te ontvangen, en
        je toestemming altijd in te trekken zonder dat dit eerdere verwerking beïnvloedt. Mail ons
        op {mail} en we antwoorden binnen een maand.
      </p>

      <h2>8. Klachten</h2>
      <p>
        Denk je dat we niet goed met je gegevens omgaan, neem dan eerst contact met ons op. Je kan
        ook een klacht indienen bij de Gegevensbeschermingsautoriteit, Drukpersstraat 35, 1000
        Brussel, {dpa}.
      </p>

      <h2>9. Beveiliging</h2>
      <p>
        We beschermen je gegevens met passende technische en organisatorische maatregelen, waaronder
        versleutelde verbindingen (HTTPS), beveiligde accounts en veilige back-ups.
      </p>

      <h2>10. Wijzigingen</h2>
      <p>
        We kunnen dit beleid aanpassen wanneer onze diensten of de wet veranderen. De datum bovenaan
        toont wanneer het laatst werd bijgewerkt.
      </p>
    </>
  );
}

export default function Privacy() {
  const lang = useLang();
  return (
    <LegalLayout
      page="privacy"
      intro={{
        en: `This policy explains what personal data ${SITE.name} collects, why, and what rights you have under the EU General Data Protection Regulation (GDPR).`,
        nl: `Dit beleid legt uit welke persoonsgegevens ${SITE.name} verzamelt, waarom, en welke rechten je hebt onder de Algemene Verordening Gegevensbescherming (AVG/GDPR).`,
      }}
    >
      {lang === "nl" ? <Dutch /> : <English />}
    </LegalLayout>
  );
}
