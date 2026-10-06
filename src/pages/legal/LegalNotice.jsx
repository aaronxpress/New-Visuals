import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";

// Company details Belgian law requires on a business website (Code of Economic Law, art. XII.6
// and art. III.74). All values come from src/config/site.js.
export default function LegalNotice() {
  const rows = [
    ["Trade name", SITE.name],
    ["Legal name", SITE.legalName],
    ["Legal form", SITE.legalForm],
    ["Registered address", SITE.address],
    ["Enterprise number (KBO/BCE)", SITE.enterpriseNumber],
    ["VAT number", SITE.vatNumber],
    ["Email", <a href={`mailto:${SITE.email}`}>{SITE.email}</a>],
    ["Phone", <a href={SITE.phoneHref}>{SITE.phone}</a>],
    ["Hosting", SITE.hosting],
  ];

  return (
    <LegalLayout title="Legal notice" intro="Information about the business behind this website.">
      <dl className="legal-list">
        {rows.map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <h2>Copyright</h2>
      <p>
        © {new Date().getFullYear()} {SITE.name}. All photos, videos and content on this website are
        protected by copyright and may not be used without written permission.
      </p>

      <h2>Website</h2>
      <p>Design and development by Xpress and Wiebe V.</p>
    </LegalLayout>
  );
}
