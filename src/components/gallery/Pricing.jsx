import { Link } from "react-router-dom";
import { Arrow } from "../../icons";
import { PRICING, VAT_NOTE, formatPrice, startingPrice } from "../../pricing";
import Eyebrow from "../Eyebrow";

// "Investment" section on the gallery pages, styled like the portfolio list: hairline rows,
// large type and a numbered index. Prices and packages live in src/pricing.js.
export default function Pricing({ category }) {
  const packages = PRICING[category];

  return (
    <section
      id="pricing"
      className="swiss border-t pb-20 pt-14 md:pb-28 md:pt-20"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div className="grid items-end gap-6 md:grid-cols-12">
          <div className="md:col-span-7">
            <Eyebrow>Investment</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.4rem,6vw,5.5rem)] font-medium leading-[.98] tracking-[-0.045em]">
              Starts from {formatPrice(startingPrice(category))}.
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[var(--mute)] md:col-span-4 md:col-start-9">
            Three packages to start from. Every story is different, so we're happy to put together a
            custom quote.
          </p>
        </div>

        <ul className="mt-12 border-b md:mt-16" style={{ borderColor: "var(--line)" }}>
          {packages.map((pkg, i) => (
            <li key={pkg.name} className="border-t" style={{ borderColor: "var(--line)" }}>
              <Link
                to={`/contact?service=${category}&package=${encodeURIComponent(pkg.name)}`}
                className="group grid gap-x-8 gap-y-4 py-8 transition-colors md:grid-cols-12 md:py-10"
              >
                <span className="text-[11px] text-[var(--mute)] md:col-span-1 md:pt-3">
                  {String(i + 1).padStart(2, "0")}
                  {pkg.featured && (
                    <span className="mt-2 hidden text-[var(--acc)] md:block">Most booked</span>
                  )}
                </span>

                <div className="md:col-span-4">
                  <h3 className="flex flex-wrap items-baseline gap-x-4 text-[clamp(2.2rem,4.2vw,3.8rem)] font-medium leading-none tracking-[-0.045em] transition-colors duration-300 group-hover:text-[var(--acc)]">
                    {pkg.name}.
                    {pkg.featured && (
                      <span className="text-[11px] font-normal tracking-normal text-[var(--acc)] md:hidden">
                        Most booked
                      </span>
                    )}
                  </h3>
                  <p className="mt-3 max-w-xs text-sm leading-relaxed text-[var(--mute)]">
                    {pkg.note}
                  </p>
                </div>

                <ul className="space-y-1.5 text-sm text-[var(--mute)] md:col-span-4 md:pt-2">
                  {pkg.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>

                <div className="flex items-end justify-between gap-6 md:col-span-3 md:flex-col md:items-end md:justify-start md:text-right">
                  <p>
                    <span className="block text-[11px] text-[var(--mute)]">from</span>
                    <span className="text-4xl font-medium tracking-[-0.04em] md:text-5xl">
                      {formatPrice(pkg.price)}
                    </span>
                  </p>
                  <span className="inline-flex items-center gap-2 text-[13px] uppercase tracking-[.18em] transition-colors group-hover:text-[var(--acc)] md:mt-6">
                    Inquire
                    <span className="transition group-hover:translate-x-1">
                      <Arrow />
                    </span>
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-6 text-xs text-[var(--mute)]">{VAT_NOTE}</p>
      </div>
    </section>
  );
}
