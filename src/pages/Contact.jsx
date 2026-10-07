import { useSearchParams } from "react-router-dom";
import { CATS } from "../data";
import { CONTACT_BG } from "../assets";
import { SITE } from "../config/site";
import { Fb, Insta, Plus } from "../icons";
import { useT } from "../lib/i18n";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import BookingCalendar from "../components/BookingCalendar";
import Eyebrow from "../components/Eyebrow";

// Placeholder questions: replace with the ones clients actually ask.
const FAQ = [
  {
    q: { en: "How far in advance should we book?", nl: "Hoe lang op voorhand moeten we boeken?" },
    a: {
      en: "For weddings we recommend 9 to 12 months ahead, especially for summer dates. Family and business shoots can often be planned within a few weeks.",
      nl: "Voor een huwelijk raden we 9 tot 12 maanden op voorhand aan, zeker voor zomerdata. Gezins- en zakelijke shoots kunnen vaak binnen enkele weken ingepland worden.",
    },
  },
  {
    q: { en: "Do you travel?", nl: "Verplaatsen jullie je ook?" },
    a: {
      en: "Yes. We work throughout Belgium and travel abroad on request. Travel costs are included in your quote.",
      nl: "Ja. We werken in heel België en reizen op aanvraag ook naar het buitenland. Verplaatsingskosten staan in je offerte.",
    },
  },
  {
    q: { en: "When do we receive our photos?", nl: "Wanneer krijgen we onze foto's?" },
    a: {
      en: "You'll get a few sneak peeks within a week, and the full gallery within 4 to 8 weeks depending on the season.",
      nl: "Binnen een week krijg je al enkele sneak peeks, en de volledige galerij binnen 4 tot 8 weken, afhankelijk van het seizoen.",
    },
  },
];

export default function Contact() {
  const t = useT();
  useDocumentTitle("Contact", {
    description: {
      en: "Get in touch with New Visuals Fotografie for your wedding, family, newborn or business shoot, or book a themed mini session online.",
      nl: "Neem contact op met New Visuals Fotografie voor je huwelijk, gezinsshoot, newbornshoot of zakelijke shoot, of boek online een thematische minishoot.",
    },
  });
  const [params] = useSearchParams();
  const service = { weddings: "Weddings", family: "Family", business: "Business" }[
    params.get("service")
  ];
  const pkg = params.get("package");
  const message = pkg
    ? t({
        en: `Hi! I'm interested in the ${pkg} package.`,
        nl: `Hallo! Ik heb interesse in het pakket ${pkg}.`,
      })
    : undefined;

  const details = [
    { label: { en: "Email", nl: "E-mail" }, value: SITE.email, href: `mailto:${SITE.email}` },
    { label: { en: "Phone", nl: "Telefoon" }, value: SITE.phone, href: SITE.phoneHref },
    { label: { en: "Based in", nl: "Gevestigd in" }, value: t({ en: "Belgium", nl: "België" }) },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={t({ en: "Let's talk.", nl: "Laten we praten." })}
        intro={t({
          en: "Tell us about your plans and we'll get back to you within two working days.",
          nl: "Vertel ons over je plannen en we nemen binnen twee werkdagen contact met je op.",
        })}
        image={CONTACT_BG}
      />

      <section className="swiss py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-14 px-6 md:grid-cols-12 md:px-10">
          <div data-reveal className="md:col-span-4">
            <Eyebrow>{t({ en: "Get in touch", nl: "Contacteer ons" })}</Eyebrow>
            <dl className="mt-8 space-y-6">
              {details.map(({ label, value, href }) => (
                <div
                  key={label.en}
                  className="border-t pt-4"
                  style={{ borderColor: "var(--line)" }}
                >
                  <dt className="text-[11px] text-[var(--mute)]">{t(label)}</dt>
                  <dd className="mt-1 break-words text-lg">
                    {href ? (
                      <a href={href} className="transition hover:text-[var(--acc)]">
                        {value}
                      </a>
                    ) : (
                      value
                    )}
                  </dd>
                </div>
              ))}
              <div className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
                <dt className="text-[11px] text-[var(--mute)]">
                  {t({ en: "Follow", nl: "Volg ons" })}
                </dt>
                <dd className="mt-2 flex gap-5">
                  <a
                    href={SITE.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-[var(--acc)]"
                  >
                    <Insta /> Instagram
                  </a>
                  <a
                    href={SITE.facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 transition hover:text-[var(--acc)]"
                  >
                    <Fb /> Facebook
                  </a>
                </dd>
              </div>
            </dl>
          </div>

          <div
            data-reveal
            className="-mx-2 md:col-span-8 md:mx-0"
            style={{ "--reveal-delay": "120ms" }}
          >
            <ContactForm service={service} message={message} />
          </div>
        </div>
      </section>

      <BookingCalendar />

      <section
        className="swiss border-t pb-24 pt-16 md:pb-32 md:pt-24"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="mx-auto grid max-w-[1500px] gap-10 px-6 md:grid-cols-12 md:px-10">
          <div data-reveal className="md:col-span-4">
            <Eyebrow>{t({ en: "Questions", nl: "Vragen" })}</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[.98] tracking-[-0.045em]">
              {t({ en: "Good to know.", nl: "Goed om te weten." })}
            </h2>
          </div>
          <div className="border-b md:col-span-8" style={{ borderColor: "var(--line)" }}>
            {FAQ.map(({ q, a }, i) => (
              <details
                key={q.en}
                data-reveal
                className="group border-t"
                style={{ borderColor: "var(--line)", "--reveal-delay": `${i * 100}ms` }}
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl tracking-tight md:text-2xl [&::-webkit-details-marker]:hidden">
                  {t(q)}
                  <Plus size={24} className="shrink-0 transition group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[var(--mute)]">{t(a)}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
