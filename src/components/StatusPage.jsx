import { Arrow } from "../icons";
import { localize, useLang, useT } from "../lib/i18n";
import Eyebrow from "./Eyebrow";

// Shared layout for the 404 and error pages. Uses plain <a> links on purpose: after an error a
// full page load is the most reliable way to recover.
const QUICK_LINKS = [
  { label: { en: "Weddings", nl: "Huwelijk" }, href: "/weddings" },
  { label: { en: "Family", nl: "Familie" }, href: "/family" },
  { label: { en: "Business", nl: "Zakelijk" }, href: "/business" },
  { label: { en: "Contact", nl: "Contact" }, href: "/contact" },
];

const pill = "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition";

export default function StatusPage({ code, title, text, primary, secondary }) {
  const t = useT();
  const lang = useLang();
  const href = (to) => localize(to, lang);

  return (
    <section className="swiss flex min-h-[85svh] items-center pb-24 pt-36">
      <div className="mx-auto grid w-full max-w-[1500px] items-end gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <Eyebrow className="up">{code}</Eyebrow>
          <h1
            className="up mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]"
            style={{ animationDelay: ".1s" }}
          >
            {t(title)}
          </h1>
          <p className="up mt-6 max-w-md text-[var(--mute)]" style={{ animationDelay: ".2s" }}>
            {t(text)}
          </p>
          <div className="up mt-10 flex flex-wrap gap-3" style={{ animationDelay: ".3s" }}>
            {primary && (
              <a
                href={href(primary.href)}
                onClick={primary.onClick}
                className={`${pill} bg-[var(--acc)] text-[var(--accfg)] hover:opacity-90`}
              >
                {t(primary.label)}
                <span className="transition group-hover:translate-x-1">
                  <Arrow />
                </span>
              </a>
            )}
            {secondary && (
              <a
                href={href(secondary.href)}
                onClick={secondary.onClick}
                className={`${pill} border border-[var(--ink)] hover:border-[var(--acc)] hover:text-[var(--acc)]`}
              >
                {t(secondary.label)}
              </a>
            )}
          </div>
        </div>

        <nav
          className="up md:col-span-4 md:col-start-9"
          style={{ animationDelay: ".35s" }}
          aria-label={t({ en: "Popular pages", nl: "Populaire pagina's" })}
        >
          <p className="text-[11px] text-[var(--mute)]">
            {t({ en: "Or have a look at", nl: "Of bekijk" })}
          </p>
          <ul className="mt-4 border-b" style={{ borderColor: "var(--line)" }}>
            {QUICK_LINKS.map(({ label, href: to }) => (
              <li key={to} className="border-t" style={{ borderColor: "var(--line)" }}>
                <a
                  href={href(to)}
                  className="group flex items-center justify-between py-3 text-2xl font-medium tracking-tight transition-colors hover:text-[var(--acc)]"
                >
                  {t(label)}.
                  <span className="transition group-hover:translate-x-1">
                    <Arrow />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
