import { Arrow, Tick } from "../icons";
import { Link, useT } from "../lib/i18n";
import useDocumentTitle from "../lib/useDocumentTitle";
import Eyebrow from "../components/Eyebrow";

// Where Brevo sends people after they click "confirm" in the double opt-in email.
export default function NewsletterConfirmed() {
  const t = useT();
  useDocumentTitle(
    { en: "Subscription confirmed", nl: "Inschrijving bevestigd" },
    { noindex: true },
  );

  return (
    <section className="swiss flex min-h-[80svh] items-center pb-24 pt-36">
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <span className="up grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] text-[var(--accfg)]">
          <Tick />
        </span>
        <Eyebrow className="mt-8">{t({ en: "Newsletter", nl: "Nieuwsbrief" })}</Eyebrow>
        <h1
          className="up mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]"
          style={{ animationDelay: ".1s" }}
        >
          {t({ en: "You're on the list.", nl: "Je staat op de lijst." })}
        </h1>
        <p className="mt-6 max-w-md text-[var(--mute)]">
          {t({
            en: "Thanks for confirming. We'll let you know about new mini sessions, offers and news. You can unsubscribe at any time via the link in every email.",
            nl: "Bedankt voor je bevestiging. We laten je weten wanneer er nieuwe minishoots, aanbiedingen en nieuws zijn. Je kan je altijd uitschrijven via de link in elke e-mail.",
          })}
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-6 py-3 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
        >
          {t({ en: "Back to home", nl: "Terug naar home" })}
          <span className="transition group-hover:translate-x-1">
            <Arrow />
          </span>
        </Link>
      </div>
    </section>
  );
}
