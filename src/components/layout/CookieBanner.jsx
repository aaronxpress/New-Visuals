import { useEffect, useState } from "react";
import { useConsent } from "../../lib/consent";
import { Link, useT } from "../../lib/i18n";

const CATEGORIES = [
  {
    id: "necessary",
    title: { en: "Strictly necessary", nl: "Strikt noodzakelijk" },
    text: {
      en: "Remembers your cookie choice. Always on, as the site needs it to respect your preferences.",
      nl: "Onthoudt je cookiekeuze. Staat altijd aan, omdat de site dit nodig heeft om je voorkeur te respecteren.",
    },
    locked: true,
  },
  {
    id: "external",
    title: { en: "External media", nl: "Externe media" },
    text: {
      en: "Loads the Calendly booking calendar on the contact page. Calendly may set its own cookies.",
      nl: "Laadt de Calendly-boekingskalender op de contactpagina. Calendly kan eigen cookies plaatsen.",
    },
  },
  {
    id: "analytics",
    title: { en: "Analytics", nl: "Statistieken" },
    text: {
      en: "Anonymous statistics that help us understand how the site is used. Not in use yet.",
      nl: "Anonieme statistieken die ons helpen begrijpen hoe de site gebruikt wordt. Nog niet in gebruik.",
    },
  },
  {
    id: "marketing",
    title: { en: "Marketing", nl: "Marketing" },
    text: {
      en: "Lets social media and advertising partners show you relevant content. Not in use yet.",
      nl: "Laat sociale media en advertentiepartners relevante inhoud tonen. Nog niet in gebruik.",
    },
  },
];

// Accept and reject are given equal weight, as EU regulators require.
const btn = "rounded-full px-5 py-2.5 text-sm transition";
const solid = `${btn} bg-[var(--ink)] text-[var(--bg)] hover:bg-[var(--acc)]`;
const outline = `${btn} border border-[var(--ink)] hover:border-[var(--acc)] hover:text-[var(--acc)]`;

export default function CookieBanner() {
  const t = useT();
  const { consent, decided, save, settingsOpen, closeSettings } = useConsent();
  const [custom, setCustom] = useState(false);
  const [choices, setChoices] = useState({ external: false, analytics: false, marketing: false });

  useEffect(() => {
    if (settingsOpen) {
      setCustom(true);
      setChoices({
        external: !!consent?.external,
        analytics: !!consent?.analytics,
        marketing: !!consent?.marketing,
      });
    }
  }, [settingsOpen, consent]);

  if (decided && !settingsOpen) return null;

  const close = () => {
    setCustom(false);
    closeSettings();
  };

  return (
    <div
      className="swiss fixed inset-x-0 bottom-0 z-50 px-3 md:px-6"
      style={{ paddingBottom: "calc(.75rem + env(safe-area-inset-bottom, 0px))" }}
    >
      <section
        role="dialog"
        aria-labelledby="cookie-title"
        className="up mx-auto max-h-[85svh] max-w-[720px] overflow-y-auto rounded-3xl border p-6 shadow-2xl md:p-8"
        style={{ background: "var(--tint)", color: "var(--ink)", borderColor: "var(--line)" }}
      >
        <h2 id="cookie-title" className="text-xl font-medium tracking-tight">
          {t({ en: "Your privacy", nl: "Jouw privacy" })}
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-[var(--mute)]">
          {t({
            en: 'We only use what\'s needed to run this site. With your permission we may later add analytics or marketing cookies, and the booking calendar uses Calendly. You can change your choice at any time via "Cookie settings" in the footer. Read our ',
            nl: 'We gebruiken enkel wat nodig is om deze site te laten werken. Met je toestemming kunnen we later statistiek- of marketingcookies toevoegen, en de boekingskalender gebruikt Calendly. Je kan je keuze altijd aanpassen via "Cookie-instellingen" onderaan de pagina. Lees ons ',
          })}
          <Link to="/cookies" className="underline hover:text-[var(--acc)]">
            {t({ en: "cookie policy", nl: "cookiebeleid" })}
          </Link>{" "}
          {t({ en: "and", nl: "en" })}{" "}
          <Link to="/privacy" className="underline hover:text-[var(--acc)]">
            {t({ en: "privacy policy", nl: "privacybeleid" })}
          </Link>
          .
        </p>

        {custom && (
          <ul className="mt-6 divide-y border-y" style={{ borderColor: "var(--line)" }}>
            {CATEGORIES.map((c) => {
              const on = c.locked || choices[c.id];
              return (
                <li
                  key={c.id}
                  className="flex items-start justify-between gap-6 py-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <div>
                    <p className="text-sm font-medium">{t(c.title)}</p>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--mute)]">{t(c.text)}</p>
                  </div>
                  <button
                    role="switch"
                    aria-checked={on}
                    aria-label={t(c.title)}
                    disabled={c.locked}
                    onClick={() => setChoices({ ...choices, [c.id]: !choices[c.id] })}
                    className="relative mt-0.5 h-7 w-12 shrink-0 rounded-full transition disabled:opacity-50"
                    style={{
                      background: on
                        ? "var(--acc)"
                        : "color-mix(in srgb, var(--ink) 18%, transparent)",
                    }}
                  >
                    <span
                      className="absolute top-1 h-5 w-5 rounded-full bg-white shadow transition-all"
                      style={{ left: on ? "1.5rem" : "0.25rem" }}
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        )}

        <div className="mt-6 flex flex-col-reverse gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
          {custom ? (
            <>
              {decided && (
                <button onClick={close} className={`${btn} hover:text-[var(--acc)] sm:mr-auto`}>
                  {t({ en: "Cancel", nl: "Annuleren" })}
                </button>
              )}
              <button onClick={() => save(choices)} className={outline}>
                {t({ en: "Save choices", nl: "Keuze opslaan" })}
              </button>
            </>
          ) : (
            <button
              onClick={() => setCustom(true)}
              className={`${btn} underline hover:text-[var(--acc)] sm:mr-auto`}
            >
              {t({ en: "Customise", nl: "Aanpassen" })}
            </button>
          )}
          <button
            onClick={() => save({ external: false, analytics: false, marketing: false })}
            className={solid}
          >
            {t({ en: "Reject all", nl: "Alles weigeren" })}
          </button>
          <button
            onClick={() => save({ external: true, analytics: true, marketing: true })}
            className={solid}
          >
            {t({ en: "Accept all", nl: "Alles accepteren" })}
          </button>
        </div>
      </section>
    </div>
  );
}
