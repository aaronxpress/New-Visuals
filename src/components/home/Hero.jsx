import { Logo } from "../Logo";
import { CATS } from "../../data";
import { HERO_POSTER, HERO_VIDEO } from "../../assets";
import { Link, useT } from "../../lib/i18n";

// Colour wash over the video, changed by hovering the discipline buttons.
const TINT = {
  weddings: "rgba(60,40,25,.12)",
  family: "rgba(114,54,54,.14)",
  business: "rgba(40,55,45,.2)",
};

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Hero({ mood, onMood }) {
  const t = useT();

  return (
    <section className="relative flex h-[100svh] min-h-[620px] items-center justify-center overflow-hidden bg-[#1c1610] text-white">
      <video
        className="hero-zoom absolute inset-0 h-full w-full object-cover"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 transition-colors duration-1000"
        style={{ background: TINT[mood] }}
      />
      <div
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse at center, rgba(0,0,0,.18), rgba(0,0,0,.55))",
        }}
      />

      <div className="relative z-10 flex w-full max-w-[1100px] flex-col items-center px-6 text-center">
        <h1 className="up" aria-label="New Visuals">
          <Logo className="h-auto w-[min(78vw,580px)]" />
        </h1>
        <p
          className="up mt-6 text-[11px] uppercase tracking-[.4em] text-white/85 md:text-xs"
          style={{ animationDelay: ".15s" }}
        >
          {t({ en: "Photography & Film Studio", nl: "Fotografie & film" })}
        </p>
        <nav
          className="mt-12 flex flex-wrap items-center justify-center gap-2.5 md:mt-16 md:gap-4"
          aria-label={t({ en: "Disciplines", nl: "Diensten" })}
        >
          {CATS.map((c, i) => (
            <Link
              key={c.id}
              to={`/${c.id}`}
              onMouseEnter={() => onMood(c.id)}
              onFocus={() => onMood(c.id)}
              className="up rounded-full border border-white/35 bg-white/[.06] px-5 py-3 text-[11px] uppercase tracking-[.2em] text-white/90 backdrop-blur-sm transition-[background-color,border-color,color] duration-300 hover:border-white hover:bg-white hover:text-black md:px-7 md:text-xs md:tracking-[.3em]"
              style={{ animationDelay: `${0.35 + i * 0.1}s` }}
            >
              {t(c.t)}
            </Link>
          ))}
        </nav>
      </div>

      <button
        onClick={() => scrollTo("intro")}
        className="scroll-cue absolute left-1/2 -translate-x-1/2 p-3 text-[10px] uppercase tracking-[.35em] opacity-70 hover:opacity-100"
        style={{ bottom: "calc(.75rem + env(safe-area-inset-bottom, 0px))" }}
      >
        {t({ en: "Scroll", nl: "Scroll" })}
      </button>
    </section>
  );
}
