import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";
import { Link, useLang } from "../../lib/i18n";

// Terms for using the website, in English and Dutch. The photography services themselves should be
// covered by the studio's own general terms and conditions and a signed agreement per booking.
const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;
const ombuds = (
  <a href="https://consumentenombudsdienst.be" target="_blank" rel="noopener noreferrer">
    consumentenombudsdienst.be
  </a>
);

function English() {
  return (
    <>
      <h2>1. Our services</h2>
      <p>
        This website presents our photography and film services. The information on it is general
        and doesn't constitute a binding offer. Each booking is governed by a personal quote, our
        general terms and conditions and, where applicable, a signed agreement. If those documents
        differ from this website, they take precedence.
      </p>
      <h2>2. Inquiries and quotes</h2>
      <p>
        Sending an inquiry through the contact form doesn't commit you to anything. A booking is
        only confirmed once you've accepted our quote in writing and, where agreed, paid the
        deposit. Quotes are valid for 30 days unless stated otherwise.
      </p>
      <h2>3. Consumer rights</h2>
      <p>
        If you book as a consumer, you keep all the rights given to you by Belgian and European
        consumer law. Where a right of withdrawal applies, its terms are set out in your quote or
        agreement.
      </p>
      <h2>4. Intellectual property</h2>
      <p>
        All photos, videos, texts, logos and designs on this website are protected by copyright and
        belong to {SITE.name} or are used with permission. You may not copy, reproduce, publish or
        use them, including for training AI systems, without our prior written consent. Sharing a
        link to a page is always welcome.
      </p>
      <p>
        People shown in our portfolio have given their permission. If you appear in an image and
        want it removed, email us and we'll take it down promptly.
      </p>
      <h2>5. Use of the website</h2>
      <p>
        Please use the site lawfully. Don't try to disrupt it, gain unauthorised access or send
        unsolicited commercial messages through the contact form.
      </p>
      <h2>6. Liability</h2>
      <p>
        We take care to keep this website accurate and available, but can't guarantee it's always
        complete, up to date or free of errors and interruptions. To the extent permitted by law, we
        aren't liable for damage resulting from using the site or from websites we link to, which we
        don't control. Nothing in these terms limits liability that can't be limited under Belgian
        law.
      </p>
      <h2>7. Privacy</h2>
      <p>
        How we handle personal data is explained in our <Link to="/privacy">privacy policy</Link>{" "}
        and <Link to="/cookies">cookie policy</Link>.
      </p>
      <h2>8. Applicable law and disputes</h2>
      <p>
        These terms are governed by Belgian law. We always try to resolve disagreements amicably
        first. Otherwise, the courts of {SITE.court} have jurisdiction, without prejudice to the
        mandatory rules that let consumers go to the courts of their place of residence. Consumers
        can also contact the Belgian Consumer Mediation Service ({ombuds}) for out-of-court
        settlement.
      </p>
      <h2>9. Changes</h2>
      <p>
        We may update these terms from time to time. The version published on this page applies.
      </p>
      <h2>10. Contact</h2>
      <p>
        {SITE.legalName}, {SITE.address}. Email {mail}.
      </p>
    </>
  );
}

function Dutch() {
  return (
    <>
      <h2>1. Onze diensten</h2>
      <p>
        Deze website stelt onze foto- en filmdiensten voor. De informatie is algemeen en geldt niet
        als bindend aanbod. Elke boeking valt onder een persoonlijke offerte, onze algemene
        voorwaarden en, waar van toepassing, een ondertekende overeenkomst. Als die documenten
        afwijken van deze website, hebben zij voorrang.
      </p>
      <h2>2. Aanvragen en offertes</h2>
      <p>
        Een aanvraag via het contactformulier verplicht je tot niets. Een boeking is pas bevestigd
        nadat je onze offerte schriftelijk hebt aanvaard en, indien afgesproken, het voorschot hebt
        betaald. Offertes zijn 30 dagen geldig, tenzij anders vermeld.
      </p>
      <h2>3. Rechten als consument</h2>
      <p>
        Boek je als consument, dan behoud je alle rechten die het Belgische en Europese
        consumentenrecht je geeft. Waar een herroepingsrecht geldt, staan de voorwaarden in je
        offerte of overeenkomst.
      </p>
      <h2>4. Intellectuele eigendom</h2>
      <p>
        Alle foto's, video's, teksten, logo's en ontwerpen op deze website zijn auteursrechtelijk
        beschermd en behoren toe aan {SITE.name} of worden met toestemming gebruikt. Je mag ze niet
        kopiëren, verveelvoudigen, publiceren of gebruiken, ook niet om AI-systemen te trainen,
        zonder onze voorafgaande schriftelijke toestemming. Een link naar een pagina delen mag
        altijd.
      </p>
      <p>
        Wie in ons portfolio staat, heeft daarvoor toestemming gegeven. Sta je op een beeld en wil
        je dat het verwijderd wordt, mail ons dan en we halen het snel weg.
      </p>
      <h2>5. Gebruik van de website</h2>
      <p>
        Gebruik de site op een wettige manier. Probeer ze niet te verstoren, je geen ongeoorloofde
        toegang te verschaffen of ongevraagde commerciële berichten via het contactformulier te
        sturen.
      </p>
      <h2>6. Aansprakelijkheid</h2>
      <p>
        We doen ons best om deze website correct en beschikbaar te houden, maar kunnen niet
        garanderen dat ze altijd volledig, actueel of vrij van fouten en onderbrekingen is. Voor
        zover de wet het toelaat, zijn we niet aansprakelijk voor schade door het gebruik van de
        site of van websites waarnaar we linken en waarover we geen controle hebben. Niets in deze
        voorwaarden beperkt aansprakelijkheid die volgens de Belgische wet niet beperkt mag worden.
      </p>
      <h2>7. Privacy</h2>
      <p>
        Hoe we met persoonsgegevens omgaan, lees je in ons <Link to="/privacy">privacybeleid</Link>{" "}
        en <Link to="/cookies">cookiebeleid</Link>.
      </p>
      <h2>8. Toepasselijk recht en geschillen</h2>
      <p>
        Op deze voorwaarden is het Belgisch recht van toepassing. We proberen meningsverschillen
        altijd eerst in onderling overleg op te lossen. Lukt dat niet, dan zijn de rechtbanken van{" "}
        {SITE.court} bevoegd, onverminderd de dwingende regels die consumenten toelaten naar de
        rechtbank van hun woonplaats te stappen. Consumenten kunnen ook terecht bij de
        Consumentenombudsdienst ({ombuds}) voor een buitengerechtelijke oplossing.
      </p>
      <h2>9. Wijzigingen</h2>
      <p>
        We kunnen deze voorwaarden af en toe aanpassen. De versie die op deze pagina staat, is van
        toepassing.
      </p>
      <h2>10. Contact</h2>
      <p>
        {SITE.legalName}, {SITE.address}. E-mail {mail}.
      </p>
    </>
  );
}

export default function Terms() {
  const lang = useLang();
  return (
    <LegalLayout
      page="terms"
      intro={{
        en: `These terms apply to your use of this website, operated by ${SITE.legalName}, trading as ${SITE.name}. By using the site you accept them.`,
        nl: `Deze voorwaarden gelden voor je gebruik van deze website, uitgebaat door ${SITE.legalName}, handelend onder de naam ${SITE.name}. Door de site te gebruiken, aanvaard je ze.`,
      }}
    >
      {lang === "nl" ? <Dutch /> : <English />}
    </LegalLayout>
  );
}
