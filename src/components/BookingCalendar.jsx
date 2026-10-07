import { SITE } from "../config/site";
import { Calendar } from "../icons";
import { useConsent } from "../lib/consent";
import { useLang, useT } from "../lib/i18n";
import Eyebrow from "./Eyebrow";

// Calendly colours match the site (custom colours need a paid Calendly plan; ignored otherwise).
const embedUrl = (url, lang) => {
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    hide_event_type_details: "0",
    background_color: "fbfaf7",
    text_color: "1c1a17",
    primary_color: "723636",
    locale: lang,
  });
  return `${url}${url.includes("?") ? "&" : "?"}${params}`;
};

function Placeholder({ onAllow }) {
  const t = useT();
  return (
    <div className="grid h-full min-h-[420px] place-items-center px-6 py-16 text-center">
      <div className="max-w-sm">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--panel)] text-[var(--mute)]">
          <Calendar />
        </span>
        <p className="mt-5 text-lg tracking-tight">
          {t({ en: "See our upcoming sessions.", nl: "Bekijk onze komende shoots." })}
        </p>
        <p className="mt-2 text-xs leading-relaxed text-[var(--mute)]">
          {t({
            en: "The booking calendar is provided by Calendly. Showing it loads content and cookies from Calendly.",
            nl: "De boekingskalender wordt aangeboden door Calendly. Als je hem toont, worden inhoud en cookies van Calendly geladen.",
          })}
        </p>
        <button
          onClick={onAllow}
          className="mt-6 rounded-full bg-[var(--ink)] px-6 py-3 text-sm text-[var(--bg)] transition hover:bg-[var(--acc)]"
        >
          {t({ en: "Show upcoming sessions", nl: "Toon komende shoots" })}
        </button>
      </div>
    </div>
  );
}

// "Mini sessions" on the contact page: themed mini sessions booked through Calendly.
// Set the link in src/config/site.js (calendly).
export default function BookingCalendar() {
  const t = useT();
  const lang = useLang();
  const { consent, save } = useConsent();

  if (!SITE.calendly) {
    if (!import.meta.env.DEV) return null;
    return (
      <div className="swiss mx-auto max-w-[1500px] px-6 pb-16 md:px-10">
        <p className="rounded-xl bg-[var(--panel)] px-4 py-3 text-xs">
          Booking calendar: add your Calendly link to <code>calendly</code> in{" "}
          <code>src/config/site.js</code> to show it here. (This note only shows on localhost.)
        </p>
      </div>
    );
  }

  const allow = () =>
    save({ analytics: consent?.analytics, marketing: consent?.marketing, external: true });

  return (
    <section
      id="book"
      className="swiss border-t pb-20 pt-16 md:pb-28 md:pt-24"
      style={{ borderColor: "var(--line)" }}
    >
      <div className="mx-auto grid max-w-[1500px] items-start gap-10 px-6 md:grid-cols-12 md:px-10">
        <div data-reveal className="md:col-span-4">
          <Eyebrow>{t({ en: "Mini sessions", nl: "Minishoots" })}</Eyebrow>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[.98] tracking-[-0.045em]">
            {t({ en: "Join a mini session.", nl: "Boek een minishoot." })}
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--mute)]">
            {t({
              en: "Throughout the year we host themed mini sessions on special dates and locations, from Christmas to Furever Moments with your four-legged family. Pick a session, book a time slot and we'll take care of the rest.",
              nl: "Doorheen het jaar organiseren we thematische minishoots op speciale data en locaties, van Kerst tot Furever Moments met je viervoeter. Kies een shoot, boek een tijdslot en wij zorgen voor de rest.",
            })}
          </p>
        </div>

        <div
          data-reveal
          className="-mx-2 overflow-hidden rounded-3xl border md:col-span-8 md:mx-0"
          style={{
            background: "var(--tint)",
            borderColor: "var(--line)",
            "--reveal-delay": "120ms",
          }}
        >
          {consent?.external ? (
            <iframe
              src={embedUrl(SITE.calendly, lang)}
              title={t({ en: "Mini sessions with New Visuals", nl: "Minishoots bij New Visuals" })}
              className="block h-[700px] w-full md:h-[760px]"
              loading="lazy"
            />
          ) : (
            <Placeholder onAllow={allow} />
          )}
        </div>
      </div>
    </section>
  );
}
