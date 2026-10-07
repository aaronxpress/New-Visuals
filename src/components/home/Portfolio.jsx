import { useState } from "react";
import { Arrow } from "../../icons";
import { catById } from "../../data";
import { gallery } from "../../assets";
import { Link, useT } from "../../lib/i18n";
import Eyebrow from "../Eyebrow";

const ORDER = ["weddings", "family", "business"];
// Each discipline is previewed with the first photo of its gallery.
const preview = (id) => gallery(id)[0].src;

export default function Portfolio() {
  const t = useT();
  const [hovered, setHovered] = useState(null);
  const current = hovered || "weddings";
  const title = (id) => t(catById(id).t);

  const colour = (id) => {
    if (hovered === null) return "var(--ink)";
    return hovered === id ? "var(--acc)" : "color-mix(in srgb, var(--ink) 28%, transparent)";
  };

  return (
    <section
      id="portfolio"
      className="swiss border-t pb-20 pt-14 md:pb-28 md:pt-20"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <Eyebrow>Portfolio</Eyebrow>

        <div className="mt-6 grid items-start gap-y-10 md:grid-cols-12">
          <ul
            className="border-b md:col-span-8"
            style={{ borderColor: "var(--line)" }}
            onMouseLeave={() => setHovered(null)}
          >
            {ORDER.map((id, i) => (
              <li
                key={id}
                data-reveal
                className="border-t"
                style={{ borderColor: "var(--line)", "--reveal-delay": `${i * 110}ms` }}
              >
                <Link
                  to={`/${id}`}
                  onMouseEnter={() => setHovered(id)}
                  onFocus={() => setHovered(id)}
                  onBlur={() => setHovered(null)}
                  className="block w-full py-1 text-left text-[clamp(3.4rem,10.5vw,10rem)] font-medium leading-[.98] tracking-[-0.045em] transition-colors duration-300 md:py-0"
                  style={{ color: colour(id) }}
                >
                  <span className="flex items-center justify-between gap-4">
                    {title(id)}.
                    <img
                      src={preview(id)}
                      alt=""
                      className="aspect-[4/5] h-[.8em] rounded-sm object-cover md:hidden"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <div
            data-reveal
            className="hidden md:col-span-4 md:block"
            style={{ "--reveal-delay": "200ms" }}
          >
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden">
              {ORDER.map((id) => (
                <img
                  key={id}
                  src={preview(id)}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-700"
                  style={{
                    opacity: current === id ? 1 : 0,
                    transform: current === id ? "scale(1)" : "scale(1.04)",
                  }}
                />
              ))}
            </div>
            <p className="ml-auto mt-3 flex max-w-[360px] justify-between text-[11px] text-[var(--mute)]">
              <span>{t({ en: "Selected work", nl: "Geselecteerd werk" })}</span>
              <span>{title(current)}</span>
            </p>
          </div>
        </div>

        <div
          data-reveal
          className="mt-12 grid gap-x-8 gap-y-3 border-t py-6 md:mt-24 md:grid-cols-12"
          style={{ borderColor: "var(--line)" }}
        >
          <p className="text-[11px] text-[var(--mute)] md:col-span-2">
            {t({ en: "The Studio", nl: "De studio" })}
          </p>
          <p className="text-sm leading-relaxed md:col-span-4">
            {t({
              en: "Weddings, families and brands told in one quiet, natural visual language. Choose a discipline to see the work.",
              nl: "Huwelijken, gezinnen en bedrijven, verteld in één rustige, natuurlijke beeldtaal. Kies een categorie om het werk te bekijken.",
            })}
          </p>
          <p className="mt-4 text-[11px] text-[var(--mute)] md:col-span-2 md:mt-0">
            {t({ en: "Inquire", nl: "Aanvragen" })}
          </p>
          <div className="md:col-span-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-6 py-3 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
            >
              {t({ en: "Start an inquiry", nl: "Start je aanvraag" })}
              <span className="transition group-hover:translate-x-1">
                <Arrow />
              </span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
