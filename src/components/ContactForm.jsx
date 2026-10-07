import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { ChevronDown, Send, Tick } from "../icons";
import { SITE } from "../config/site";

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

// Same order as the portfolio list on the home page.
const SERVICE_ORDER = ["Weddings", "Family", "Business"];

const HEARD = ["Instagram", "Facebook", "Google", "Recommendation", "Wedding fair", "Other"];

// text-base on phones: iOS zooms into inputs smaller than 16px.
const inputClass =
  "w-full rounded-none border-b bg-transparent py-3 text-base outline-none transition placeholder:text-[var(--mute)] focus:border-[var(--acc)] md:text-sm";
const inputStyle = { borderColor: "color-mix(in srgb, var(--ink) 40%, transparent)" };

function Field({ label, error, optional, children }) {
  return (
    <label className="block">
      <span className="text-xs">
        {label}
        {optional && <span className="text-[var(--mute)]"> (optional)</span>}
      </span>
      {children}
      {error && <span className="mt-1 block text-xs text-[var(--acc)]">{error}</span>}
    </label>
  );
}

function validate(form) {
  const errors = {};
  if (!form.first.trim()) errors.first = "Please tell us your name";
  if (!/^\S+@\S+\.\S+$/.test(form.email)) errors.email = "A valid email, please";
  if (!form.message.trim()) errors.message = "Share a few words about your vision";
  return errors;
}

// The inquiry card used on the home page and the contact page. Submissions go to
// api/contact.js, which emails them through Brevo.
export default function ContactForm({ service, message }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  useEffect(() => {
    if (service) setForm((f) => ({ ...f, service }));
  }, [service]);

  useEffect(() => {
    if (message) setForm((f) => ({ ...f, message }));
  }, [message]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      setStatus(res.ok ? "sent" : "error");
    } catch {
      setStatus("error");
    }
  };

  const reset = () => {
    setStatus("idle");
    setForm(EMPTY);
  };

  const sending = status === "sending";

  return (
    <div
      className="swiss rounded-3xl px-5 py-7 shadow-2xl md:p-14"
      style={{ background: "var(--tint)", color: "var(--ink)" }}
    >
      <fieldset>
        <legend className="text-xs">What are you looking for?</legend>
        <div
          role="radiogroup"
          aria-label="Service"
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
              transform: `translateX(${Math.max(0, SERVICE_ORDER.indexOf(form.service)) * 100}%)`,
            }}
          />
          {SERVICE_ORDER.map((t) => {
            const active = form.service === t;
            return (
              <button
                key={t}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setForm({ ...form, service: t })}
                className="relative z-10 rounded-full px-2 py-3 text-sm transition-colors duration-300 md:py-3.5 md:text-base"
                style={{ color: active ? "var(--bg)" : "var(--mute)" }}
              >
                {t}
              </button>
            );
          })}
        </div>
      </fieldset>

      {status === "sent" ? (
        <div className="mt-12 py-10 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] text-[var(--accfg)]">
            <Tick />
          </span>
          <h3 className="mt-5 text-3xl font-medium tracking-tight">Thank you, {form.first}.</h3>
          <p className="mt-2 text-sm text-[var(--mute)]">
            We'll write to {form.email} very soon. A copy of your message is on its way to your
            inbox.
          </p>
          {form.newsletter && (
            <p className="mx-auto mt-2 max-w-sm text-sm text-[var(--mute)]">
              Please confirm your newsletter subscription via the email we just sent you.
            </p>
          )}
          <button onClick={reset} className="mt-6 text-sm underline hover:text-[var(--acc)]">
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid gap-x-14 gap-y-6 md:mt-14 md:grid-cols-2"
        >
          <Field label="First name" error={errors.first}>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.first}
              onChange={update("first")}
              autoComplete="given-name"
            />
          </Field>
          <Field label="Last name" optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.last}
              onChange={update("last")}
              autoComplete="family-name"
            />
          </Field>
          <Field label="Email address" error={errors.email}>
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
          <Field label="Phone" optional>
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
          <Field label="Date or period" optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.date}
              onChange={update("date")}
              placeholder="e.g. June 2027"
            />
          </Field>
          <Field label="Location or venue" optional>
            <input
              className={inputClass}
              style={inputStyle}
              value={form.location}
              onChange={update("location")}
              placeholder="e.g. Brugge"
            />
          </Field>

          <div className="md:col-span-2">
            <Field label="Message" error={errors.message}>
              <textarea
                rows={6}
                className="mt-3 block w-full resize-y rounded-2xl border bg-white/70 px-4 py-3.5 text-base leading-relaxed outline-none transition placeholder:text-[var(--mute)] focus:border-[var(--acc)] focus:bg-white md:text-sm"
                style={inputStyle}
                value={form.message}
                onChange={update("message")}
                placeholder="Tell us about your plans: the occasion, who'll be in the photos and what you have in mind."
              />
            </Field>
          </div>

          <Field label="How did you hear about us?" optional>
            <span className="relative block">
              <select
                className={`${inputClass} cursor-pointer appearance-none pr-8`}
                style={inputStyle}
                value={form.heard}
                onChange={update("heard")}
              >
                <option value="">Choose one</option>
                {HEARD.map((h) => (
                  <option key={h}>{h}</option>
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
            <span>
              Yes, keep me posted about mini sessions, offers and news from {SITE.name}. You can
              unsubscribe at any time.
            </span>
          </label>

          {status === "error" && (
            <p
              className="rounded-xl bg-[var(--panel)] px-4 py-3 text-sm md:col-span-2"
              role="alert"
            >
              Sorry, something went wrong while sending. Please try again, or email us directly at{" "}
              <a href={`mailto:${SITE.email}`} className="underline">
                {SITE.email}
              </a>
              .
            </p>
          )}

          <div className="mt-2 flex items-end justify-between gap-6 md:col-span-2">
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="max-w-sm text-[var(--mute)]">
                We use your details to reply to your inquiry. See our{" "}
                <Link to="/privacy" className="underline hover:text-[var(--acc)]">
                  privacy policy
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
              aria-label={sending ? "Sending…" : "Send inquiry"}
              className="grid h-20 w-20 shrink-0 place-items-center rounded-full transition hover:bg-[var(--acc)] hover:text-[var(--accfg)] disabled:cursor-wait disabled:opacity-60 md:h-24 md:w-24"
              style={{ background: "color-mix(in srgb, var(--ink) 7%, transparent)" }}
            >
              {sending ? <span className="text-xs">Sending…</span> : <Send />}
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
