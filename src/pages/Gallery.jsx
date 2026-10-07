import { CATS, catById } from "../data";
import { gallery, isSampleGallery } from "../assets";
import { Arrow, Plus } from "../icons";
import { Link, useT } from "../lib/i18n";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import Eyebrow from "../components/Eyebrow";
import CtaBand from "../components/CtaBand";
import Pricing from "../components/gallery/Pricing";

// Search-friendly page names ("Wedding photography in Belgium").
const SEO_NAME = {
  weddings: { en: "Wedding photography", nl: "Huwelijksfotograaf" },
  family: { en: "Family photography", nl: "Gezinsfotograaf" },
  business: { en: "Business photography", nl: "Bedrijfsfotograaf" },
};

// One template for /weddings, /family and /business. Photos come from
// src/assets/galleries/<category>/ (see src/assets/index.js).
export default function Gallery({ category }) {
  const t = useT();
  const cat = catById(category);
  const name = t(cat.t);
  const images = gallery(category);
  const others = CATS.filter((c) => c.id !== category);
  const seo = SEO_NAME[category];
  useDocumentTitle(
    { en: `${seo.en} in Belgium`, nl: `${seo.nl} in België` },
    {
      description: {
        en: `${seo.en} by Maya of New Visuals Fotografie. ${cat.text.en}`,
        nl: `${seo.nl} Maya van New Visuals Fotografie. ${cat.text.nl}`,
      },
    },
  );

  return (
    <>
      <PageHero eyebrow="Portfolio" title={`${name}.`} intro={t(cat.text)} image={images[0].src} />

      <section className="swiss pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-y-8 px-6 md:grid-cols-12 md:px-10">
          <p data-reveal className="text-[13px] uppercase tracking-[.18em] md:col-span-3">
            [ {name} ]
          </p>
          <div data-reveal className="md:col-span-7" style={{ "--reveal-delay": "100ms" }}>
            <p className="text-[clamp(1.75rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight">
              {t(cat.headline)}
            </p>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-[var(--mute)]">
              {t(cat.intro)}
            </p>
          </div>
          <div className="hidden justify-end text-[var(--mute)] md:col-span-2 md:flex">
            <Plus />
          </div>
        </div>
      </section>

      <section
        className="swiss pb-24 md:pb-32"
        aria-label={`${name} ${t({ en: "photos", nl: "foto's" })}`}
      >
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <div
            className="mb-8 flex items-center justify-between border-t pt-4 text-[11px] text-[var(--mute)]"
            style={{ borderColor: "var(--line)" }}
          >
            <span>{t({ en: "Selected work", nl: "Geselecteerd werk" })}</span>
            <span className="tabular-nums">
              {String(images.length).padStart(2, "0")} {t({ en: "photos", nl: "foto's" })}
            </span>
          </div>
          {isSampleGallery(category) && import.meta.env.DEV && (
            <p className="mb-8 rounded-xl bg-[var(--panel)] px-4 py-3 text-xs">
              Showing sample photos. Add images to <code>src/assets/galleries/{category}/</code> to
              fill this page. (This note only shows on localhost.)
            </p>
          )}
          <GalleryGrid images={images} />
        </div>
      </section>

      <Pricing category={category} />

      <section
        className="swiss border-t pb-20 pt-14 md:pb-28 md:pt-20"
        style={{ borderColor: "var(--line)" }}
      >
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <Eyebrow>{t({ en: "More work", nl: "Meer werk" })}</Eyebrow>
          <ul className="mt-6 border-b" style={{ borderColor: "var(--line)" }}>
            {others.map((c, i) => (
              <li
                key={c.id}
                data-reveal
                className="border-t"
                style={{ borderColor: "var(--line)", "--reveal-delay": `${i * 110}ms` }}
              >
                <Link
                  to={`/${c.id}`}
                  className="group flex items-center justify-between gap-6 py-2 transition-colors hover:text-[var(--acc)]"
                >
                  <span className="text-[clamp(2.8rem,8vw,7rem)] font-medium leading-[.98] tracking-[-0.045em]">
                    {t(c.t)}.
                  </span>
                  <span className="flex items-center gap-6">
                    <img
                      src={gallery(c.id)[0].src}
                      alt=""
                      className="aspect-[4/5] h-16 rounded-sm object-cover md:h-28"
                    />
                    <span className="hidden transition group-hover:translate-x-1 md:block">
                      <Arrow />
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        title={
          category === "weddings"
            ? { en: "Planning your wedding?", nl: "Plannen jullie een huwelijk?" }
            : { en: "Let's plan your shoot.", nl: "Laten we je shoot plannen." }
        }
        button={{ en: `Inquire about ${cat.t.en.toLowerCase()}`, nl: "Vraag je shoot aan" }}
        to={`/contact?service=${cat.id}`}
      />
    </>
  );
}
