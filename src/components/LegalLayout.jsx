import { Link } from "react-router-dom";
import Eyebrow from "./Eyebrow";
import useDocumentTitle from "../lib/useDocumentTitle";
import { SITE } from "../config/site";

const PAGES = [
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cookie policy", to: "/cookies" },
  { label: "Terms of use", to: "/terms" },
  { label: "Legal notice", to: "/legal-notice" },
];

// Shared layout for the legal pages: title, side menu and readable body text.
export default function LegalLayout({ title, intro, children }) {
  useDocumentTitle(title, { description: `${title} of New Visuals Fotografie.` });

  return (
    <section className="swiss pb-24 pt-32 md:pb-32 md:pt-44">
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <Eyebrow>Legal</Eyebrow>
        <h1 className="mt-4 text-[clamp(2.6rem,7vw,6rem)] font-medium leading-[.98] tracking-[-0.045em]">
          {title}
        </h1>
        <p className="mt-4 text-xs text-[var(--mute)]">Last updated {SITE.legalUpdated}</p>

        <div
          className="mt-12 grid gap-12 border-t pt-10 md:mt-16 md:grid-cols-12"
          style={{ borderColor: "var(--line)" }}
        >
          <nav className="md:col-span-3" aria-label="Legal pages">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm md:sticky md:top-28 md:flex-col md:gap-3">
              {PAGES.map((p) => (
                <li key={p.to}>
                  <Link
                    to={p.to}
                    className="transition hover:text-[var(--acc)]"
                    style={{ opacity: p.label === title ? 1 : 0.55 }}
                    aria-current={p.label === title ? "page" : undefined}
                  >
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <article className="legal md:col-span-7 md:col-start-5">
            {intro && <p className="text-lg leading-relaxed">{intro}</p>}
            {children}
          </article>
        </div>
      </div>
    </section>
  );
}
