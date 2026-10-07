import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";
import { useConsent } from "../../lib/consent";
import { Link, useLang, useT } from "../../lib/i18n";

// Keep this table in sync with what the site really stores. If you add analytics (e.g. Google
// Analytics, Plausible) or embeds (YouTube, Instagram), list them here and only load them after
// consent: see src/lib/consent.jsx.
const STORED = [
  {
    name: "nv-consent",
    type: { en: "Local storage", nl: "Lokale opslag" },
    purpose: {
      en: "Remembers your cookie choice so we don't ask again on every page.",
      nl: "Onthoudt je cookiekeuze, zodat we het niet op elke pagina opnieuw vragen.",
    },
    category: { en: "Strictly necessary", nl: "Strikt noodzakelijk" },
    duration: { en: "6 months", nl: "6 maanden" },
  },
  {
    name: "Calendly cookies",
    type: { en: "Third-party cookies", nl: "Cookies van derden" },
    purpose: {
      en: "Set by Calendly when you choose to show the booking calendar on the contact page. See Calendly's own cookie policy.",
      nl: "Geplaatst door Calendly als je ervoor kiest de boekingskalender op de contactpagina te tonen. Zie het cookiebeleid van Calendly.",
    },
    category: { en: "External media", nl: "Externe media" },
    duration: { en: "Set by Calendly", nl: "Bepaald door Calendly" },
  },
];

const mail = <a href={`mailto:${SITE.email}`}>{SITE.email}</a>;

export default function Cookies() {
  const t = useT();
  const lang = useLang();
  const { openSettings } = useConsent();
  const nl = lang === "nl";

  return (
    <LegalLayout
      page="cookies"
      intro={{
        en: `This policy explains which cookies and similar technologies ${SITE.name} uses and how you can control them.`,
        nl: `Dit beleid legt uit welke cookies en gelijkaardige technologieën ${SITE.name} gebruikt en hoe je ze kan beheren.`,
      }}
    >
      <h2>{nl ? "1. Wat zijn cookies?" : "1. What are cookies?"}</h2>
      <p>
        {nl
          ? "Cookies zijn kleine bestanden die een website op je toestel bewaart. Gelijkaardige technologieën, zoals lokale opslag, werken op dezelfde manier. Volgens de Europese en Belgische wetgeving mogen we zonder je toestemming enkel strikt noodzakelijke informatie bewaren. Voor al de rest vragen we eerst je toestemming."
          : "Cookies are small files a website stores on your device. Similar technologies, such as local storage, work the same way. Under EU and Belgian law we may only store strictly necessary information without your consent. Everything else needs your permission first."}
      </p>

      <h2>{nl ? "2. Wat we gebruiken" : "2. What we use"}</h2>
      <p>
        {nl
          ? "We houden dit tot een minimum. Momenteel gebruiken we geen statistiek-, advertentie- of trackingcookies. De enige externe dienst is de Calendly-boekingskalender op onze contactpagina, die pas laadt nadat je dat toestaat. Onze lettertypes en de video op de homepage staan op onze eigen site, dus er worden geen gegevens naar derden zoals Google gestuurd terwijl je surft."
          : "We keep this to a minimum. We don't currently use any analytics, advertising or tracking cookies. The only third-party service is the Calendly booking calendar on our contact page, which only loads after you allow it. Our fonts and hero video are hosted on our own site, so no data is sent to third parties like Google when you browse."}
      </p>
      <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
        <table>
          <thead>
            <tr>
              <th>{nl ? "Naam" : "Name"}</th>
              <th>Type</th>
              <th>{nl ? "Doel" : "Purpose"}</th>
              <th>{nl ? "Categorie" : "Category"}</th>
              <th>{nl ? "Duur" : "Duration"}</th>
            </tr>
          </thead>
          <tbody>
            {STORED.map((row) => (
              <tr key={row.name}>
                <td>
                  <code>{row.name}</code>
                </td>
                <td>{t(row.type)}</td>
                <td>{t(row.purpose)}</td>
                <td>{t(row.category)}</td>
                <td>{t(row.duration)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>{nl ? "3. Links naar andere sites" : "3. Third-party links"}</h2>
      <p>
        {nl
          ? "Onze links naar Instagram en Facebook zijn gewone links. Die platformen ontvangen pas gegevens als je erop klikt, volgens hun eigen privacybeleid."
          : "Our Instagram and Facebook links are plain links. Those platforms only receive data when you click through to them, under their own privacy policies."}
      </p>

      <h2>{nl ? "4. Je keuze beheren" : "4. Managing your choice"}</h2>
      <p>
        {nl
          ? "Je kan je toestemming altijd wijzigen of intrekken. Intrekken is even eenvoudig als toestemming geven."
          : "You can change or withdraw your consent at any time. Withdrawing is as easy as giving it."}
      </p>
      <p>
        <button
          onClick={openSettings}
          className="rounded-full border border-[var(--ink)] px-5 py-2.5 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
        >
          {nl ? "Cookie-instellingen openen" : "Open cookie settings"}
        </button>
      </p>
      <p>
        {nl
          ? "Je kan cookies en sitegegevens ook verwijderen of blokkeren in je browserinstellingen. Lees ons "
          : "You can also delete or block cookies and site data in your browser settings. See our "}
        <Link to="/privacy">{nl ? "privacybeleid" : "privacy policy"}</Link>
        {nl
          ? " voor hoe we in het algemeen met persoonsgegevens omgaan."
          : " for how we handle personal data in general."}
      </p>

      <h2>{nl ? "5. Contact" : "5. Contact"}</h2>
      <p>
        {nl ? "Vragen over cookies? Mail naar " : "Questions about cookies? Email "}
        {mail}.
      </p>
    </LegalLayout>
  );
}
