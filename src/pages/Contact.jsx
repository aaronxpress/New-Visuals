import { useSearchParams } from "react-router-dom";
import { CATS } from "../data";
import { CONTACT_BG } from "../assets";
import { SITE } from "../config/site";
import { Fb, Insta, Plus } from "../icons";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import ContactForm from "../components/ContactForm";
import BookingCalendar from "../components/BookingCalendar";
import Eyebrow from "../components/Eyebrow";

// Placeholder questions: replace with the ones clients actually ask.
const FAQ = [
  {
    q: "How far in advance should we book?",
    a: "For weddings we recommend 9 to 12 months ahead, especially for summer dates. Family and business shoots can often be planned within a few weeks.",
  },
  {
    q: "Do you travel?",
    a: "Yes. We work throughout Belgium and travel abroad on request. Travel costs are included in your quote.",
  },
  {
    q: "When do we receive our photos?",
    a: "You'll get a few sneak peeks within a week, and the full gallery within 4 to 8 weeks depending on the season.",
  },
];

export default function Contact() {
  useDocumentTitle("Contact", {
    description:
      "Get in touch with New Visuals Fotografie for your wedding, family, newborn or business shoot, or book a themed mini session online.",
  });
  const [params] = useSearchParams();
  const service = CATS.find((c) => c.id === params.get("service"))?.t;
  const pkg = params.get("package");
  const message = pkg ? `Hi! I'm interested in the ${pkg} package.` : undefined;

  const details = [
    { label: "Email", value: SITE.email, href: `mailto:${SITE.email}` },
    { label: "Phone", value: SITE.phone, href: SITE.phoneHref },
    { label: "Based in", value: SITE.region },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's talk."
        intro="Tell us about your plans and we'll get back to you within two working days."
        image={CONTACT_BG}
      />

      <section className="swiss py-20 md:py-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-14 px-6 md:grid-cols-12 md:px-10">
          <div className="md:col-span-4">
            <Eyebrow>Get in touch</Eyebrow>
            <dl className="mt-8 space-y-6">
              {details.map(({ label, value, href }) => (
                <div key={label} className="border-t pt-4" style={{ borderColor: "var(--line)" }}>
                  <dt className="text-[11px] text-[var(--mute)]">{label}</dt>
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
                <dt className="text-[11px] text-[var(--mute)]">Follow</dt>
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

          <div className="-mx-2 md:col-span-8 md:mx-0">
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
          <div className="md:col-span-4">
            <Eyebrow>Questions</Eyebrow>
            <h2 className="mt-4 text-[clamp(2.2rem,4.5vw,4rem)] font-medium leading-[.98] tracking-[-0.045em]">
              Good to know.
            </h2>
          </div>
          <div className="border-b md:col-span-8" style={{ borderColor: "var(--line)" }}>
            {FAQ.map(({ q, a }) => (
              <details key={q} className="group border-t" style={{ borderColor: "var(--line)" }}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl tracking-tight md:text-2xl [&::-webkit-details-marker]:hidden">
                  {q}
                  <Plus size={24} className="shrink-0 transition group-open:rotate-45" />
                </summary>
                <p className="max-w-2xl pb-6 text-sm leading-relaxed text-[var(--mute)]">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
