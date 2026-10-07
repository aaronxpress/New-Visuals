import { Arrow } from "../icons";
import Eyebrow from "./Eyebrow";

// Shared layout for the 404 and error pages. Uses plain <a> links on purpose: after an error a
// full page load is the most reliable way to recover.
const QUICK_LINKS = [
  { label: "Weddings", href: "/weddings" },
  { label: "Family", href: "/family" },
  { label: "Business", href: "/business" },
  { label: "Contact", href: "/contact" },
];

const pill = "group inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm transition";

export default function StatusPage({ code, title, text, primary, secondary }) {
  return (
    <section className="swiss flex min-h-[85svh] items-center pb-24 pt-36">
      <div className="mx-auto grid w-full max-w-[1500px] items-end gap-16 px-6 md:grid-cols-12 md:px-10">
        <div className="md:col-span-7">
          <Eyebrow>{code}</Eyebrow>
          <h1 className="mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]">
            {title}
          </h1>
          <p className="mt-6 max-w-md text-[var(--mute)]">{text}</p>
          <div className="mt-10 flex flex-wrap gap-3">
            {primary && (
              <a
                href={primary.href}
                onClick={primary.onClick}
                className={`${pill} bg-[var(--acc)] text-[var(--accfg)] hover:opacity-90`}
              >
                {primary.label}
                <span className="transition group-hover:translate-x-1">
                  <Arrow />
                </span>
              </a>
            )}
            {secondary && (
              <a
                href={secondary.href}
                onClick={secondary.onClick}
                className={`${pill} border border-[var(--ink)] hover:border-[var(--acc)] hover:text-[var(--acc)]`}
              >
                {secondary.label}
              </a>
            )}
          </div>
        </div>

        <nav className="md:col-span-4 md:col-start-9" aria-label="Popular pages">
          <p className="text-[11px] text-[var(--mute)]">Or have a look at</p>
          <ul className="mt-4 border-b" style={{ borderColor: "var(--line)" }}>
            {QUICK_LINKS.map(({ label, href }) => (
              <li key={href} className="border-t" style={{ borderColor: "var(--line)" }}>
                <a
                  href={href}
                  className="group flex items-center justify-between py-3 text-2xl font-medium tracking-tight transition-colors hover:text-[var(--acc)]"
                >
                  {label}.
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
