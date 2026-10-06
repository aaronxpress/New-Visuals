import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Send, Tick } from "../icons";
import { CATS } from "../data";
import { SITE } from "../config/site";

const EMPTY = { first: "", last: "", email: "", date: "", service: "Weddings", message: "" };

// text-base on phones: iOS zooms into inputs smaller than 16px.
const inputClass =
  "w-full rounded-none border-b bg-transparent py-3 text-base outline-none transition placeholder:text-[var(--mute)] focus:border-[var(--acc)] md:text-sm";
const inputStyle = { borderColor: "color-mix(in srgb, var(--ink) 40%, transparent)" };

function Field({ label, error, children }) {
  return (
    <label className="block">
      <span className="text-xs">{label}</span>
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

// The inquiry card used on the home page and the contact page.
// TODO before launch: send the form somewhere (Formspree, EmailJS or your own API) in handleSubmit.
export default function ContactForm({ service }) {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (service) setForm((f) => ({ ...f, service }));
  }, [service]);

  const update = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length === 0) setSent(true);
  };

  const reset = () => {
    setSent(false);
    setForm(EMPTY);
  };

  return (
    <div
      className="swiss rounded-3xl px-5 py-7 shadow-2xl md:p-14"
      style={{ background: "var(--tint)", color: "var(--ink)" }}
    >
      <div
        className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-xl tracking-tight md:gap-x-8 md:text-2xl"
        role="tablist"
        aria-label="Service"
      >
        {CATS.map((c) => {
          const active = form.service === c.t;
          return (
            <button
              key={c.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setForm({ ...form, service: c.t })}
              className="py-1 transition-opacity hover:opacity-100"
              style={{ opacity: active ? 1 : 0.3 }}
            >
              {c.t}
            </button>
          );
        })}
      </div>

      {sent ? (
        <div className="mt-12 py-10 text-center">
          <span className="mx-auto grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] text-[var(--accfg)]">
            <Tick />
          </span>
          <h3 className="mt-5 text-3xl font-medium tracking-tight">Thank you, {form.first}.</h3>
          <p className="mt-2 text-sm text-[var(--mute)]">We'll write to {form.email} very soon.</p>
          <button onClick={reset} className="mt-6 text-sm underline hover:text-[var(--acc)]">
            Send another
          </button>
        </div>
      ) : (
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-10 grid gap-x-14 gap-y-7 md:mt-14 md:grid-cols-2"
        >
          <div className="space-y-6">
            <Field label="First name" error={errors.first}>
              <input
                className={inputClass}
                style={inputStyle}
                value={form.first}
                onChange={update("first")}
                autoComplete="given-name"
              />
            </Field>
            <Field label="Last name">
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
            <Field label="Date or period">
              <input
                className={inputClass}
                style={inputStyle}
                value={form.date}
                onChange={update("date")}
                placeholder="e.g. June 2027"
              />
            </Field>
          </div>

          <Field label="Message" error={errors.message}>
            <textarea
              rows={9}
              className={`${inputClass} h-40 resize-none md:h-auto`}
              style={inputStyle}
              value={form.message}
              onChange={update("message")}
            />
          </Field>

          <div className="mt-2 flex items-end justify-between gap-6 md:col-span-2">
            <div className="space-y-3 text-xs leading-relaxed">
              <p className="max-w-sm text-[var(--mute)]">
                We use your details only to reply to your inquiry. See our{" "}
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
              aria-label="Send inquiry"
              className="grid h-20 w-20 shrink-0 place-items-center rounded-full transition hover:bg-[var(--acc)] hover:text-[var(--accfg)] md:h-24 md:w-24"
              style={{ background: "color-mix(in srgb, var(--ink) 7%, transparent)" }}
            >
              <Send />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
