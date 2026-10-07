import { Link } from "react-router-dom";
import { CATS, catById } from "../data";
import { gallery, isSampleGallery } from "../assets";
import { Arrow, Plus } from "../icons";
import useDocumentTitle from "../lib/useDocumentTitle";
import PageHero from "../components/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import Eyebrow from "../components/Eyebrow";
import CtaBand from "../components/CtaBand";
import Pricing from "../components/gallery/Pricing";

// Search-friendly page names ("Wedding photography in Belgium").
const SEO_NAME = {
  weddings: "Wedding photography",
  family: "Family photography",
  business: "Business photography",
};

// One template for /weddings, /family and /business. Photos come from
// src/assets/galleries/<category>/ (see src/assets/index.js).
export default function Gallery({ category }) {
  const cat = catById(category);
  const images = gallery(category);
  const others = CATS.filter((c) => c.id !== category);
  useDocumentTitle(`${SEO_NAME[category]} in Belgium`, {
    description: `${SEO_NAME[category]} by Maya of New Visuals Fotografie. ${cat.text}`,
  });

  return (
    <>
      <PageHero eyebrow="Portfolio" title={`${cat.t}.`} intro={cat.text} image={images[0].src} />

      <section className="swiss pb-16 pt-20 md:pb-24 md:pt-28">
        <div className="mx-auto grid max-w-[1500px] items-start gap-y-8 px-6 md:grid-cols-12 md:px-10">
          <p className="text-[13px] uppercase tracking-[.18em] md:col-span-3">[ {cat.t} ]</p>
          <div className="md:col-span-7">
            <p className="text-[clamp(1.75rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight">
              {cat.headline}
            </p>
            <p className="mt-8 max-w-xl text-sm leading-relaxed text-[var(--mute)]">{cat.intro}</p>
          </div>
          <div className="hidden justify-end text-[var(--mute)] md:col-span-2 md:flex">
            <Plus />
          </div>
        </div>
      </section>

      <section className="swiss pb-24 md:pb-32" aria-label={`${cat.t} photos`}>
        <div className="mx-auto max-w-[1500px] px-6 md:px-10">
          <div
            className="mb-8 flex items-center justify-between border-t pt-4 text-[11px] text-[var(--mute)]"
            style={{ borderColor: "var(--line)" }}
          >
            <span>Selected work</span>
            <span className="tabular-nums">{String(images.length).padStart(2, "0")} photos</span>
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
          <Eyebrow>More work</Eyebrow>
          <ul className="mt-6 border-b" style={{ borderColor: "var(--line)" }}>
            {others.map((c) => (
              <li key={c.id} className="border-t" style={{ borderColor: "var(--line)" }}>
                <Link
                  to={`/${c.id}`}
                  className="group flex items-center justify-between gap-6 py-2 transition-colors hover:text-[var(--acc)]"
                >
                  <span className="text-[clamp(2.8rem,8vw,7rem)] font-medium leading-[.98] tracking-[-0.045em]">
                    {c.t}.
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
        title={category === "weddings" ? "Planning your wedding?" : "Let's plan your shoot."}
        button={`Inquire about ${cat.t.toLowerCase()}`}
        to={`/contact?service=${cat.id}`}
      />
    </>
  );
}
