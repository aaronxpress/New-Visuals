import { Link } from "react-router-dom";
import { CATS } from "../data";
import { PHOTOS } from "../assets";
import { Arrow } from "../icons";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import PhotoCollage from "../components/PhotoCollage";
import Eyebrow from "../components/Eyebrow";
import CtaBand from "../components/CtaBand";
import Reviews from "../components/Reviews";

// Placeholder copy: replace with your own story.
const APPROACH = [
  {
    title: "Natural light",
    text: "We work with the light that's already there, so the images feel soft, warm and true to the moment.",
  },
  {
    title: "Real moments",
    text: "Little direction, lots of attention. We guide when it helps and step back when the moment speaks for itself.",
  },
  {
    title: "Timeless edit",
    text: "Honest colours and a calm, consistent style that will still feel like you in twenty years.",
  },
];

export default function About() {
  useDocumentTitle("About", {
    description:
      "Meet Maya, the photographer behind New Visuals Fotografie: relaxed, stress-free photo shoots with a warm approach and an eye for detail.",
  });

  return (
    <>
      <PageHero
        eyebrow="About"
        title="About us."
        intro="Photographer Maya and New Visuals Fotografie: relaxed shoots and honest, timeless photos for weddings, families and brands."
        image={PHOTOS[1]}
      />

      <section className="swiss pb-20 pt-20 md:pb-28 md:pt-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-y-8 px-6 md:grid-cols-12 md:px-10">
          <p className="text-[13px] uppercase tracking-[.18em] md:col-span-3">[ Our story ]</p>
          <div className="md:col-span-7">
            <p className="text-[clamp(1.75rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight">
              Hi, I'm Maya, founder of New Visuals Fotografie.
            </p>
            <div className="mt-10 grid gap-6 text-sm leading-relaxed text-[var(--mute)] md:grid-cols-2 md:gap-10">
              <p>
                My goal when we work together? To put you completely at ease and turn your shoot
                into a fun, relaxed moment without any stress. A photo shoot doesn't have to feel
                awkward at all.
              </p>
              <p>
                I guide you with a warm approach and an eye for detail, creating an atmosphere where
                you can be completely yourself. That way every shoot becomes a beautiful,
                unforgettable experience.
              </p>
            </div>
          </div>
        </div>
      </section>

      <PhotoCollage />

      <section className="swiss pb-20 pt-20 md:pb-28 md:pt-32">
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <Eyebrow>Our approach</Eyebrow>
          <ol className="mt-8 grid gap-10 md:grid-cols-3 md:gap-8">
            {APPROACH.map((item, i) => (
              <li key={item.title} className="border-t pt-6" style={{ borderColor: "var(--line)" }}>
                <span className="text-[11px] text-[var(--mute)]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                  {item.title}
                </h3>
                <p className="mt-4 max-w-sm text-sm leading-relaxed text-[var(--mute)]">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="swiss pb-20 md:pb-28" style={{ background: "var(--panel)" }}>
        <div className="mx-auto max-w-[1500px] px-6 pt-16 md:px-10 md:pt-24">
          <Eyebrow>What we do</Eyebrow>
          <ul className="mt-8 border-b" style={{ borderColor: "var(--line)" }}>
            {CATS.map((c) => (
              <li key={c.id} className="border-t" style={{ borderColor: "var(--line)" }}>
                <Link
                  to={`/${c.id}`}
                  className="group grid items-baseline gap-3 py-6 transition hover:text-[var(--acc)] md:grid-cols-12 md:py-8"
                >
                  <span className="text-[clamp(2.4rem,5vw,4.5rem)] font-medium leading-none tracking-[-0.045em] md:col-span-5">
                    {c.t}.
                  </span>
                  <span className="text-sm leading-relaxed text-[var(--mute)] md:col-span-5">
                    {c.text}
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
