import { useState } from "react";
import { Link } from "react-router-dom";
import { Arrow } from "../../icons";
import { CATS } from "../../data";
import { PHOTOS } from "../../assets";
import Eyebrow from "../Eyebrow";

const ORDER = ["weddings", "family", "business"];
// Which photo (index into PHOTOS) previews each discipline.
const PREVIEW = { weddings: 3, family: 0, business: 4 };

const title = (id) => CATS.find((c) => c.id === id).t;

export default function Portfolio({ onPick }) {
  const [hovered, setHovered] = useState(null);
  const current = hovered || "weddings";

  const choose = (id) => {
    onPick(id);
    setTimeout(
      () => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" }),
      60,
    );
  };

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
            {ORDER.map((id) => (
              <li key={id} className="border-t" style={{ borderColor: "var(--line)" }}>
                <button
                  onClick={() => choose(id)}
                  onMouseEnter={() => setHovered(id)}
                  onFocus={() => setHovered(id)}
                  onBlur={() => setHovered(null)}
                  className="block w-full py-1 text-left text-[clamp(3.4rem,10.5vw,10rem)] font-medium leading-[.98] tracking-[-0.045em] transition-colors duration-300 md:py-0"
                  style={{ color: colour(id) }}
                >
                  <span className="flex items-center justify-between gap-4">
                    {title(id)}.
                    <img
                      src={PHOTOS[PREVIEW[id]]}
                      alt=""
                      className="aspect-[4/5] h-[.8em] rounded-sm object-cover md:hidden"
                    />
                  </span>
                </button>
              </li>
            ))}
          </ul>

          <div className="hidden md:col-span-4 md:block">
            <div className="relative ml-auto aspect-[4/5] w-full max-w-[360px] overflow-hidden">
              {ORDER.map((id) => (
                <img
                  key={id}
                  src={PHOTOS[PREVIEW[id]]}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover transition-opacity duration-500"
                  style={{ opacity: current === id ? 1 : 0 }}
                />
              ))}
            </div>
            <p className="ml-auto mt-3 flex max-w-[360px] justify-between text-[11px] text-[var(--mute)]">
              <span>Selected work</span>
              <span>{title(current)}</span>
            </p>
          </div>
        </div>

        <div
          className="mt-12 grid gap-x-8 gap-y-3 border-t py-6 md:mt-24 md:grid-cols-12"
          style={{ borderColor: "var(--line)" }}
        >
          <p className="text-[11px] text-[var(--mute)] md:col-span-2">The Studio</p>
          <p className="text-sm leading-relaxed md:col-span-4">
            Weddings, families and brands told in one quiet, natural visual language. Choose a
            discipline to start an inquiry for it.
          </p>
          <p className="mt-4 text-[11px] text-[var(--mute)] md:col-span-2 md:mt-0">Inquire</p>
          <div className="md:col-span-4">
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-6 py-3 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
            >
              Start an inquiry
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
