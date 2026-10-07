import { useEffect, useRef, useState } from "react";
import { ChevronDown, Send, Tick } from "../icons";
import { SITE } from "../config/site";
import { Link, useLang, useT } from "../lib/i18n";

const EMPTY = {
  first: "",
  last: "",
  email: "",
  phone: "",
  date: "",
  location: "",
  heard: "",
  service: "Weddings",
  message: "",
  newsletter: false,
  company: "", // honeypot, hidden from people
};

// Same order as the portfolio list on the home page. Values stay English (they appear in the
// inquiry email to the studio); only the labels are translated.
const SERVICES = [
  { value: "Weddings", label: { en: "Weddings", nl: "Huwelijk" } },
  { value: "Family", label: { en: "Family", nl: "Familie" } },
  { value: "Business", label: { en: "Business", nl: "Zakelijk" } },
];

const HEARD = [
  { value: "Instagram", label: { en: "Instagram", nl: "Instagram" } },
  { value: "Facebook", label: { en: "Facebook", nl: "Facebook" } },
  { value: "Google", label: { en: "Google", nl: "Google" } },
  { value: "Recommendation", label: { en: "Recommendation", nl: "Aanbeveling" } },
  { value: "Wedding fair", label: { en: "Wedding fair", nl: "Huwelijksbeurs" } },
  { value: "Other", label: { en: "Other", nl: "Andere" } },
];

const TEXT = {
  lookingFor: { en: "What are you looking for?", nl: "Waarvoor zoek je een fotograaf?" },
  optional: { en: "optional", nl: "optioneel" },
  first: { en: "First name", nl: "Voornaam" },
  last: { en: "Last name", nl: "Achternaam" },
  email: { en: "Email address", nl: "E-mailadres" },
  phone: { en: "Phone", nl: "Telefoon" },
  date: { en: "Date or period", nl: "Datum of periode" },
  datePh: { en: "e.g. June 2027", nl: "bv. juni 2027" },
  location: { en: "Location or venue", nl: "Locatie" },
  locationPh: { en: "e.g. Brugge", nl: "bv. Brugge" },
  message: { en: "Message", nl: "Bericht" },
  messagePh: {
    en: "Tell us about your plans: the occasion, who'll be in the photos and what you have in mind.",
    nl: "Vertel ons over je plannen: de gelegenheid, wie er op de foto's komt en wat je in gedachten hebt.",
  },
  heard: { en: "How did you hear about us?", nl: "Hoe heb je ons gevonden?" },
  choose: { en: "Choose one", nl: "Kies" },
  newsletter: {
    en: `Yes, keep me posted about mini sessions, offers and news from ${SITE.name}. You can unsubscribe at any time.`,
    nl: `Ja, hou me op de hoogte van minishoots, aanbiedingen en nieuws van ${SITE.name}. Je kan je altijd uitschrijven.`,
  },
  errFirst: { en: "Please tell us your name", nl: "Vul je naam in" },
  errName: { en: "Please use only letters in your name", nl: "Gebruik enkel letters in je naam" },
  tooMany: {
    en: "You've sent several messages in a short time. Please try again in a few minutes, or email us directly at ",
    nl: "Je stuurde kort na elkaar meerdere berichten. Probeer het over enkele minuten opnieuw, of mail ons rechtstreeks op ",
  },
  errEmail: { en: "A valid email, please", nl: "Vul een geldig e-mailadres in" },
  errMessage: {
    en: "Share a few words about your vision",
    nl: "Vertel ons kort wat je in gedachten hebt",
  },
  sendError: {
    en: "Sorry, something went wrong while sending. Please try again, or email us directly at ",
    nl: "Sorry, er ging iets mis bij het versturen. Probeer het opnieuw, of mail ons rechtstreeks op ",
  },
  privacy: {
    en: "We use your details to reply to your inquiry. See our ",
    nl: "We gebruiken je gegevens om je aanvraag te beantwoorden. Lees ons ",
  },
  privacyLink: { en: "privacy policy", nl: "privacybeleid" },
  send: { en: "Send inquiry", nl: "Aanvraag versturen" },
  sending: { en: "Sending…", nl: "Versturen…" },
  thanks: { en: "Thank you", nl: "Bedankt" },
  sentText: {
    en: "We'll write to {email} very soon. A copy of your message is on its way to your inbox.",
    nl: "We mailen je heel snel op {email}. Een kopie van je bericht is onderweg naar je inbox.",
  },
  confirmNews: {
    en: "Please confirm your newsletter subscription via the email we just sent you.",
    nl: "Bevestig je inschrijving voor de nieuwsbrief via de e-mail die we je net stuurden.",
  },
  another: { en: "Send another", nl: "Nog een bericht sturen" },
};

// text-base on phones: iOS zooms into inputs smaller than 16px.
const inputClass =
  "w-full rounded-none border-b bg-transparent py-3 text-base outline-none transition placeholder:text-[var(--mute)] focus:border-[var(--acc)] md:text-sm";
const inputStyle = { borderColor: "color-mix(in srgb, var(--ink) 40%, transparent)" };

function Field({ label, error, optional, children }) {
  const t = useT();
  return (
    <label className="block">
      <span className="text-xs">
        {label}
        {optional && <span className="text-[var(--mute)]"> ({t(TEXT.optional)})</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-[var(--acc)]">{error}</span>}
    </label>
  );
}

// Same rule as the server (api/contact.js): letters, spaces, apostrophes, dots and hyphens.
const NAME = /^[p{L}p{M}][p{L}p{M}' .-]{0,59}$/u;

function validate(form, t) {
  const errors = {};
  if (!form.first.trim()) errors.first = t(TEXT.errFirst);
  else if (!NAME.test(form.first.trim())) errors.first = t(TEXT.errName);
  if (form.last.trim() && !NAME.test(form.last.trim())) errors.last = t(TEXT.errName);
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = t(TEXT.errEmail);
  if (!form.message.trim()) errors.message = t(TEXT.errMessage);
  return errors;
}

// The inquiry card used on the home page and the contact page. Submissions go to
// api/contact.js, which emails them through Brevo (the confirmation follows the site language).
export default function ContactForm({ service, message }) {
  const t = useT();
  const lang = useLang();
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error | limited
  const startedAt = useRef(Date.now()); // lets the server ignore bots that submit instantly

  useEffect(() => {
    if (service) setForm((f) => ({ ...f, service }));
  }, [service]);

  useEffect(() => {
    if (message) setForm((f) => ({ ...f, message }));
  }, [message]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form, t);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...form, lang, elapsed: Date.now() - startedAt.current }),
      });
      setStatus(res.ok ? "sent" : res.status === 429 ? "limited" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setForm(EMPTY);
  };

  const sending = status === "sending";
  const selected = Math.max(
    0,
    SERVICES.findIndex((s) => s.value === form.service),
  );

  return (
    <div
      className="swiss rounded-3xl px-5 py-7 shadow-2xl md:p-14"
      style={{ background: "var(--tint)", color: "var(--ink)" }}
    >
      <fieldset>
        <legend className="text-xs">{t(TEXT.lookingFor)}</legend>
        <div
          role="radiogroup"
          aria-label={t(TEXT.lookingFor)}
          className="relative mt-3 grid grid-cols-3 rounded-full p-1"
          style={{ background: "color-mix(in srgb, var(--ink) 6%, transparent)" }}
        >
          {/* Sliding highlight behind the selected option */}
          <span
            aria-hidden="true"
            className="absolute bottom-1 top-1 rounded-full bg-[var(--ink)] shadow-md transition-transform duration-300 ease-out"
            style={{
              left: "0.25rem",
              width: "calc((100% - 0.5rem) / 3)",
              transform: `translateX(${selected * 100}%)`,
            }}
          />
          {SERVICES.map(({ value, label }) => {
            const active = form.service === value;
            return (
              <button
                key={value}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm({ ...form, service: value })}
                className="relative z-10 rounded-full px-2 py-3 text-sm transition-colors duration-300 md:py-3.5 md:text-base"
                style={{ color: active ? "var(--bg)" : "var(--mute)" }}
              >
                {t(label)}
              </button>
            );
          })}
        </div>
      </fieldset>

      {status === "sent" ? (
        <div className="up mt-12 py-10 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] text-[var(--accfg)]">
            <Tick />
          </span>
          <h3 className="mt-5 text-3xl font-medium tracking-tight">
            {t(TEXT.thanks)}, {form.first}.
          </h3>
          <p className="mt-2 text-sm text-[var(--mute)]">
            {t(TEXT.sentText).replace("{email}", form.email)}
          </p>
          {form.newsletter && (
            <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--mute)]">
              {t(TEXT.confirmNews)}
            </p>
          )}
          <button onClick={reset} className="mt-6 text-sm underline hover:text-[var(--acc)]">
            {t(TEXT.another)}
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid gap-x-14 gap-y-6 md:mt-14 md:grid-cols-2"
        >
          <Field label={t(TEXT.first)} error={errors.first}>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.first}
              onChange={update("first")}
              autoComplete="given-name"
            />
          </Field>
          <Field label={t(TEXT.last)} error={errors.last} optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.last}
              onChange={update("last")}
              autoComplete="family-name"
            />
          </Field>
          <Field label={t(TEXT.email)} error={errors.email}>
            <input
              type="email"
              inputMode="email"
              autoCapitalize="off"
              autoComplete="email"
              className={inputClass}
              style={inputStyle}
              value={form.email}
              onChange={update("email")}
            />
          </Field>
          <Field label={t(TEXT.phone)} optional>
            <input
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              className={inputClass}
              style={inputStyle}
              value={form.phone}
              onChange={update("phone")}
            />
          </Field>
          <Field label={t(TEXT.date)} optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.date}
              onChange={update("date")}
              placeholder={t(TEXT.datePh)}
            />
          </Field>
          <Field label={t(TEXT.location)} optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.location}
              onChange={update("location")}
              placeholder={t(TEXT.locationPh)}
            />
          </Field>

          <div className="md:col-span-2">
            <Field label={t(TEXT.message)} error={errors.message}>
              <textarea
                rows={6}
                className="mt-3 block w-full resize-y rounded-2xl border bg-white/70 px-4 py-3.5 text-base leading-relaxed outline-none transition placeholder:text-[var(--mute)] focus:border-[var(--acc)] focus:bg-white md:text-sm"
                style={inputStyle}
                value={form.message}
                onChange={update("message")}
                placeholder={t(TEXT.messagePh)}
              />
            </Field>
          </div>

          <Field label={t(TEXT.heard)} optional>
            <span className="relative block">
              <select
                className={`${inputClass} cursor-pointer appearance-none pr-8`}
                style={inputStyle}
                value={form.heard}
                onChange={update("heard")}
              >
                <option value="">{t(TEXT.choose)}</option>
                {HEARD.map(({ value, label }) => (
                  <option key={value} value={value}>
                    {t(label)}
                  </option>
                ))}
              </select>
              <span className="pointer-events-none absolute right-0 top-1/2 -translate-y-1/2 text-[var(--mute)]">
                <ChevronDown />
              </span>
            </span>
          </Field>

          {/* Honeypot: hidden from people, bots fill it in and get ignored. */}
          <div className="absolute -left-[9999px]" aria-hidden="true">
            <label>
              Company
              <input
                tabIndex={-1}
                autoComplete="off"
                value={form.company}
                onChange={update("company")}
              />
            </label>
          </div>

          {/* Marketing consent: separate, never pre-ticked, not required (GDPR). */}
          <label className="flex cursor-pointer items-start gap-3 text-xs leading-relaxed md:col-span-2">
            <input
              type="checkbox"
              checked={form.newsletter}
              onChange={(e) => setForm({ ...form, newsletter: e.target.checked })}
              className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--acc)]"
            />
            <span>{t(TEXT.newsletter)}</span>
          </label>

          {(status === "error" || status === "limited") && (
            <p
              className="rounded-xl bg-[var(--panel)] px-4 py-3 text-sm md:col-span-2"
              role="alert"
            >
              {t(status === "limited" ? TEXT.tooMany : TEXT.sendError)}
              <a href={`mailto:${SITE.email}`} className="underline">
                {SITE.email}
              </a>
              .
            </p>
          )}

          <div className="mt-2 flex items-end justify-between gap-6 md:col-span-2">
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="max-w-sm text-[var(--mute)]">
                {t(TEXT.privacy)}
                <Link to="/privacy" className="underline hover:text-[var(--acc)]">
                  {t(TEXT.privacyLink)}
                </Link>
                .
              </p>
              <p>
                <a href={`mailto:${SITE.email}`} className="transition hover:text-[var(--acc)]">
                  {SITE.email}
                </a>
                <br />
                <a href={SITE.phoneHref} className="transition hover:text-[var(--acc)]">
                  {SITE.phone}
                </a>
              </p>
            </div>
            <button
              type="submit"
              disabled={sending}
              aria-label={sending ? t(TEXT.sending) : t(TEXT.send)}
              className="grid h-20 w-20 shrink-0 place-items-center rounded-full transition hover:scale-105 hover:bg-[var(--acc)] hover:text-[var(--accfg)] disabled:cursor-wait disabled:opacity-60 md:h-24 md:w-24"
              style={{ background: "color-mix(in srgb, var(--ink) 7%, transparent)" }}
            >
              {sending ? <span className="text-xs">{t(TEXT.sending)}</span> : <Send />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
