import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";
import { useLang, useT } from "../../lib/i18n";

// Company details Belgian law requires on a business website (Code of Economic Law, art. XII.6
// and art. III.74). All values come from src/config/site.js.
export default function LegalNotice() {
  const t = useT();
  const nl = useLang() === "nl";
  const rows = [
    [{ en: "Trade name", nl: "Handelsnaam" }, SITE.name],
    [{ en: "Legal name", nl: "Juridische naam" }, SITE.legalName],
    [{ en: "Legal form", nl: "Rechtsvorm" }, SITE.legalForm],
    [{ en: "Registered address", nl: "Maatschappelijke zetel" }, SITE.address],
    [{ en: "Enterprise number (KBO/BCE)", nl: "Ondernemingsnummer (KBO)" }, SITE.enterpriseNumber],
    [{ en: "VAT number", nl: "Btw-nummer" }, SITE.vatNumber],
    [{ en: "Email", nl: "E-mail" }, <a href={`mailto:${SITE.email}`}>{SITE.email}</a>],
    [{ en: "Phone", nl: "Telefoon" }, <a href={SITE.phoneHref}>{SITE.phone}</a>],
    [{ en: "Hosting", nl: "Hosting" }, SITE.hosting],
  ];

  return (
    <LegalLayout
      page="legal"
      intro={{
        en: "Information about the business behind this website.",
        nl: "Informatie over de onderneming achter deze website.",
      }}
    >
      <dl className="legal-list">
        {rows.map(([label, value]) => (
          <div key={label.en}>
            <dt>{t(label)}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h2>{nl ? "Auteursrecht" : "Copyright"}</h2>
      <p>
        © {new Date().getFullYear()} {SITE.name}.{" "}
        {nl
          ? "Alle foto's, video's en inhoud op deze website zijn auteursrechtelijk beschermd en mogen niet zonder schriftelijke toestemming gebruikt worden."
          : "All photos, videos and content on this website are protected by copyright and may not be used without written permission."}
      </p>

      <h2>Website</h2>
      <p>
        {nl
          ? "Ontwerp en ontwikkeling door Xpress en Wiebe V."
          : "Design and development by Xpress and Wiebe V."}
      </p>
    </LegalLayout>
  );
}
