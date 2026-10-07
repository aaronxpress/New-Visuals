import { useState } from "react";
import { useT } from "../../lib/i18n";
import Lightbox from "./Lightbox";

// Editorial collage: a repeating rhythm of large, small and offset frames on a 12-column grid.
// Phones get a simpler rhythm of one full-width photo followed by a staggered pair.
const DESKTOP = [
  "md:col-span-7 md:aspect-[4/3]",
  "md:col-span-4 md:col-start-9 md:mt-40 md:aspect-[4/5]",
  "md:col-span-4 md:col-start-2 md:-mt-10 md:aspect-[3/4]",
  "md:col-span-6 md:col-start-7 md:mt-24 md:aspect-[4/3]",
  "md:col-span-10 md:col-start-2 md:aspect-[16/9]",
  "md:col-span-5 md:aspect-[4/5]",
  "md:col-span-5 md:col-start-8 md:mt-32 md:aspect-[4/5]",
];
const MOBILE = [
  "col-span-2 aspect-[4/5]",
  "col-span-1 aspect-[3/4]",
  "col-span-1 mt-10 aspect-[3/4]",
];

export default function GalleryGrid({ images }) {
  const t = useT();
  const [open, setOpen] = useState(null);
  const shown = images.map((image) => ({ ...image, alt: t(image.alt) }));

  return (
    <>
      <ul className="grid grid-cols-2 gap-3 md:grid-cols-12 md:gap-x-8 md:gap-y-16">
        {shown.map((image, i) => (
          <li
            key={`${image.src}-${i}`}
            data-reveal
            className={`${MOBILE[i % MOBILE.length]} ${DESKTOP[i % DESKTOP.length]}`}
            style={{ "--reveal-delay": `${(i % 2) * 120}ms` }}
          >
            <button
              onClick={() => setOpen(i)}
              className="group block h-full w-full overflow-hidden"
              aria-label={`${t({ en: "Open photo", nl: "Open foto" })} ${i + 1}: ${image.alt}`}
            >
              <img
                src={image.src}
                alt={image.alt}
                loading={i < 2 ? "eager" : "lazy"}
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
            </button>
          </li>
        ))}
      </ul>

      {open !== null && (
        <Lightbox images={shown} index={open} onChange={setOpen} onClose={() => setOpen(null)} />
      )}
    </>
  );
}
