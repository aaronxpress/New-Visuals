import { Link } from "react-router-dom";
import LegalLayout from "../../components/LegalLayout";
import { SITE } from "../../config/site";
import { useConsent } from "../../lib/consent";

// Keep this table in sync with what the site really stores. If you add analytics (e.g. Google
// Analytics, Plausible) or embeds (YouTube, Instagram), list them here and only load them after
// consent: see src/lib/consent.jsx.
const STORED = [
  {
    name: "nv-consent",
    type: "Local storage",
    purpose: "Remembers your cookie choice so we don't ask again on every page.",
    category: "Strictly necessary",
    duration: "6 months",
  },
  {
    name: "Calendly cookies",
    type: "Third-party cookies",
    purpose:
      "Set by Calendly when you choose to show the booking calendar on the contact page. See Calendly's own cookie policy.",
    category: "External media",
    duration: "Set by Calendly",
  },
];

export default function Cookies() {
  const { openSettings } = useConsent();

  return (
    <LegalLayout
      title="Cookie policy"
      intro={`This policy explains which cookies and similar technologies ${SITE.name} uses and how you can control them.`}
    >
      <h2>1. What are cookies?</h2>
      <p>
        Cookies are small files a website stores on your device. Similar technologies, such as local
        storage, work the same way. Under EU and Belgian law we may only store strictly necessary
        information without your consent. Everything else needs your permission first.
      </p>

      <h2>2. What we use</h2>
      <p>
        We keep this to a minimum. We don't currently use any analytics, advertising or tracking
        cookies. The only third-party service is the Calendly booking calendar on our contact page,
        which only loads after you allow it. Our fonts and hero video are hosted on our own site, so
        no data is sent to third parties like Google when you browse.
      </p>
      <div className="-mx-6 overflow-x-auto px-6 md:mx-0 md:px-0">
        <table>
          <thead>
            <tr>
              <th>Name</th>
              <th>Type</th>
              <th>Purpose</th>
              <th>Category</th>
              <th>Duration</th>
            </tr>
          </thead>
          <tbody>
            {STORED.map((row) => (
              <tr key={row.name}>
                <td>
                  <code>{row.name}</code>
                </td>
                <td>{row.type}</td>
                <td>{row.purpose}</td>
                <td>{row.category}</td>
                <td>{row.duration}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>3. Third-party links</h2>
      <p>
        Our Instagram and Facebook links are plain links. Those platforms only receive data when you
        click through to them, under their own privacy policies.
      </p>

      <h2>4. Managing your choice</h2>
      <p>
        You can change or withdraw your consent at any time. Withdrawing is as easy as giving it.
      </p>
      <p>
        <button
          onClick={openSettings}
          className="rounded-full border border-[var(--ink)] px-5 py-2.5 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
        >
          Open cookie settings
        </button>
      </p>
      <p>
        You can also delete or block cookies and site data in your browser settings. See our{" "}
        <Link to="/privacy">privacy policy</Link> for how we handle personal data in general.
      </p>

      <h2>5. Contact</h2>
      <p>
        Questions about cookies? Email <a href={`mailto:${SITE.email}`}>{SITE.email}</a>.
      </p>
    </LegalLayout>
  );
}
