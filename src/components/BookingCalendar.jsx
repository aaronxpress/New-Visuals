import { SITE } from "../config/site";
import { Calendar } from "../icons";
import { useConsent } from "../lib/consent";
import Eyebrow from "./Eyebrow";

// Calendly colours match the site (custom colours need a paid Calendly plan; ignored otherwise).
const embedUrl = (url) => {
  const params = new URLSearchParams({
    hide_gdpr_banner: "1",
    hide_event_type_details: "0",
    background_color: "fbfaf7",
    text_color: "1c1a17",
    primary_color: "723636",
  });
  return `${url}${url.includes("?") ? "&" : "?"}${params}`;
};

function Placeholder({ onAllow }) {
  return (
    <div className="grid h-full min-h-[420px] place-items-center px-6 py-16 text-center">
      <div className="max-w-sm">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-[var(--panel)] text-[var(--mute)]">
          <Calendar />
        </span>
        <p className="mt-5 text-lg tracking-tight">See our upcoming sessions.</p>
        <p className="mt-2 text-xs leading-relaxed text-[var(--mute)]">
          The booking calendar is provided by Calendly. Showing it loads content and cookies from
          Calendly.
        </p>
        <button
          onClick={onAllow}
          className="mt-6 rounded-full bg-[var(--ink)] px-6 py-3 text-sm text-[var(--bg)] transition hover:bg-[var(--acc)]"
        >
          Show upcoming sessions
        </button>
      </div>
    </div>
  );
}

// "Mini sessions" on the contact page: themed mini sessions booked through Calendly. Set the link in src/config/site.js (calendly).
export default function BookingCalendar() {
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
        <div className="md:col-span-4">
          <Eyebrow>Mini sessions</Eyebrow>
          <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[.98] tracking-[-0.045em]">
            Join a mini session.
          </h2>
          <p className="mt-6 max-w-sm text-sm leading-relaxed text-[var(--mute)]">
            Throughout the year we host themed mini sessions on special dates and locations, from
            Christmas to Furever Moments with your four-legged family. Pick a session, book a time
            slot and we'll take care of the rest.
          </p>
        </div>

        <div
          className="-mx-2 overflow-hidden rounded-3xl border md:col-span-8 md:mx-0"
          style={{ background: "var(--tint)", borderColor: "var(--line)" }}
        >
          {consent?.external ? (
            <iframe
              src={embedUrl(SITE.calendly)}
              title={`Mini sessions with ${SITE.name}`}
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
