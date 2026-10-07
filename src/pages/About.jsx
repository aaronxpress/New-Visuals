import { CATS } from "../data";
import { PHOTOS } from "../assets";
import { Arrow } from "../icons";
import { Link, useT } from "../lib/i18n";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import PhotoCollage from "../components/PhotoCollage";
import Eyebrow from "../components/Eyebrow";
import CtaBand from "../components/CtaBand";
import Reviews from "../components/Reviews";

const APPROACH = [
  {
    title: { en: "Natural light", nl: "Natuurlijk licht" },
    text: {
      en: "We work with the light that's already there, so the images feel soft, warm and true to the moment.",
      nl: "We werken met het licht dat er al is, zodat de beelden zacht, warm en echt aanvoelen.",
    },
  },
  {
    title: { en: "Real moments", nl: "Echte momenten" },
    text: {
      en: "Little direction, lots of attention. We guide when it helps and step back when the moment speaks for itself.",
      nl: "Weinig regie, veel aandacht. We sturen bij waar het helpt en laten het moment voor zich spreken.",
    },
  },
  {
    title: { en: "Timeless edit", nl: "Tijdloze bewerking" },
    text: {
      en: "Honest colours and a calm, consistent style that will still feel like you in twenty years.",
      nl: "Eerlijke kleuren en een rustige, herkenbare stijl die over twintig jaar nog steeds als jou voelt.",
    },
  },
];

export default function About() {
  const t = useT();
  useDocumentTitle(
    { en: "About", nl: "Over ons" },
    {
      description: {
        en: "Meet Maya, the photographer behind New Visuals Fotografie: relaxed, stress-free photo shoots with a warm approach and an eye for detail.",
        nl: "Maak kennis met Maya, de fotografe achter New Visuals Fotografie: ontspannen fotoshoots zonder stress, met een warme aanpak en oog voor detail.",
      },
    },
  );

  return (
    <>
      <PageHero
        eyebrow={t({ en: "About", nl: "Over ons" })}
        title={t({ en: "About us.", nl: "Over ons." })}
        intro={t({
          en: "Photographer Maya and New Visuals Fotografie: relaxed shoots and honest, timeless photos for weddings, families and brands.",
          nl: "Fotografe Maya en New Visuals Fotografie: ontspannen shoots en eerlijke, tijdloze foto's voor huwelijken, gezinnen en bedrijven.",
        })}
        image={PHOTOS[1]}
      />

      <section className="swiss pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-y-8 px-6 md:grid-cols-12 md:px-10">
          <p data-reveal className="text-[13px] uppercase tracking-[.18em] md:col-span-3">
            [ {t({ en: "Our story", nl: "Ons verhaal" })} ]
          </p>
          <div data-reveal className="md:col-span-7" style={{ "--reveal-delay": "100ms" }}>
            <p className="text-[clamp(1.75rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight">
              {t({
                en: "Hi, I'm Maya, founder of New Visuals Fotografie.",
                nl: "Hoi, ik ben Maya, oprichter van New Visuals Fotografie.",
              })}
            </p>
            <div className="mt-10 grid gap-6 text-sm leading-relaxed text-[var(--mute)] md:grid-cols-2 md:gap-10">
              <p>
                {t({
                  en: "My goal when we work together? To put you completely at ease and turn your shoot into a fun, relaxed moment without any stress. A photo shoot doesn't have to feel awkward at all.",
                  nl: "Mijn doel tijdens onze samenwerking? Jou helemaal op je gemak stellen en er een leuk, ontspannen moment van maken zonder stress. Een fotoshoot hoeft namelijk helemaal niet ongemakkelijk te zijn.",
                })}
              </p>
              <p>
                {t({
                  en: "I guide you with a warm approach and an eye for detail, creating an atmosphere where you can be completely yourself. That way every shoot becomes a beautiful, unforgettable experience.",
                  nl: "Ik begeleid jullie met mijn warme aanpak en met mijn oog voor detail creëer ik een sfeer waarin jij volledig jezelf kunt zijn. Zo wordt elke shoot een mooie en onvergetelijke ervaring.",
                })}
              </p>
            </div>
          </div>
        </div>
      </section>

      <PhotoCollage />

      <section className="swiss pb-20 pt-20 md:pb-28 md:pt-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <Eyebrow>{t({ en: "Our approach", nl: "Onze aanpak" })}</Eyebrow>
          <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {APPROACH.map((item, i) => (
              <li
                key={i}
                data-reveal
                className="border-t pt-6"
                style={{ borderColor: "var(--line)", "--reveal-delay": `${i * 120}ms` }}
              >
                <span className="text-[11px] text-[var(--mute)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                  {t(item.title)}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--mute)]">
                  {t(item.text)}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="swiss pb-20 md:pb-28" style={{ background: "var(--panel)" }}>
        <div className="mx-auto max-w-[1500px] px-6 pt-16 md:px-10 md:pt-24">
          <Eyebrow>{t({ en: "What we do", nl: "Wat we doen" })}</Eyebrow>
          <ul className="mt-8 border-b" style={{ borderColor: "var(--line)" }}>
            {CATS.map((c, i) => (
              <li
                key={c.id}
                data-reveal
                className="border-t"
                style={{ borderColor: "var(--line)", "--reveal-delay": `${i * 110}ms` }}
              >
                <Link
                  to={`/${c.id}`}
                  className="group grid items-baseline gap-3 py-6 transition hover:text-[var(--acc)] md:grid-cols-12 md:py-8"
                >
                  <span className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.045em] md:col-span-5">
                    {t(c.t)}.
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--mute)] md:col-span-5">
                    {t(c.text)}
                  </span>
                  <span className="hidden justify-end transition group-hover:translate-x-1 md:col-span-2 md:flex">
                    <Arrow />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Reviews />

      <CtaBand />
    </>
  );
}
