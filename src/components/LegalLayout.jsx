import Eyebrow from "./Eyebrow";
import useDocumentTitle from "../lib/useDocumentTitle";
import { SITE } from "../config/site";
import { Link, useT } from "../lib/i18n";

const PAGES = [
  { id: "privacy", label: { en: "Privacy policy", nl: "Privacybeleid" }, to: "/privacy" },
  { id: "cookies", label: { en: "Cookie policy", nl: "Cookiebeleid" }, to: "/cookies" },
  { id: "terms", label: { en: "Terms of use", nl: "Gebruiksvoorwaarden" }, to: "/terms" },
  { id: "legal", label: { en: "Legal notice", nl: "Juridische informatie" }, to: "/legal-notice" },
];

const UPDATED = { en: SITE.legalUpdated, nl: "6 oktober 2026" };

// Shared layout for the legal pages: title, side menu and readable body text.
// `page` is the id of the current page; `intro` can be plain text or { en, nl }.
export default function LegalLayout({ page, intro, children }) {
  const t = useT();
  const current = PAGES.find((p) => p.id === page);
  const title = t(current.label);
  useDocumentTitle(current.label, {
    description: {
      en: `${current.label.en} of New Visuals Fotografie.`,
      nl: `${current.label.nl} van New Visuals Fotografie.`,
    },
  });

  return (
    <section className="swiss pb-24 pt-32 md:pb-32 md:pt-44">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <Eyebrow className="up">{t({ en: "Legal", nl: "Juridisch" })}</Eyebrow>
        <h1
          className="up mt-4 text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[.98] tracking-[-0.045em]"
          style={{ animationDelay: ".1s" }}
        >
          {title}
        </h1>
        <p className="mt-4 text-xs text-[var(--mute)]">
          {t({ en: "Last updated", nl: "Laatst bijgewerkt op" })} {t(UPDATED)}
        </p>

        <div
          className="mt-12 grid gap-12 border-t pt-10 md:mt-16 md:grid-cols-12"
          style={{ borderColor: "var(--line)" }}
        >
          <nav
            className="md:col-span-3"
            aria-label={t({ en: "Legal pages", nl: "Juridische pagina's" })}
          >
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:sticky md:top-28 md:flex-col md:gap-3">
              {PAGES.map((p) => (
                <li key={p.id}>
                  <Link
                    to={p.to}
                    className="transition hover:text-[var(--acc)]"
                    style={{ opacity: p.id === page ? 1 : 0.55 }}
                    aria-current={p.id === page ? "page" : undefined}
                  >
                    {t(p.label)}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="legal md:col-span-7 md:col-start-5">
            {intro && <p className="text-lg leading-relaxed">{t(intro)}</p>}
            {children}
          </article>
        </div>
      </div>
    </section>
  );
}
