import { PHOTOS, PHOTO_ALTS } from "../assets";

// Relative heights of the five photos in the desktop strip.
const HEIGHTS = [1.2, 1.5, 0.85, 1.15, 1.4];

export default function PhotoCollage({ className = "" }) {
  return (
    <div className={className}>
      {/* Phones: staggered two-column grid */}
      <div className="grid grid-cols-2 items-start gap-3 px-6 md:hidden">
        {[
          [0, 2, 4],
          [1, 3],
        ].map((column, c) => (
          <div key={c} className={c ? "space-y-3 pt-14" : "space-y-3"}>
            {column.map((k) => (
              <img
                key={k}
                src={PHOTOS[k]}
                alt={PHOTO_ALTS[k]}
                loading="lazy"
                className="h-auto w-full"
              />
            ))}
          </div>
        ))}
      </div>

      {/* Tablet and up: one strip that bleeds off both edges */}
      <div
        className="hidden items-start justify-center gap-5 overflow-hidden md:flex"
        style={{ "--u": "clamp(190px, 24vw, 620px)" }}
      >
        {PHOTOS.map((src, k) => (
          <img
            key={k}
            src={src}
            alt={PHOTO_ALTS[k]}
            loading="lazy"
            className="w-auto shrink-0"
            style={{ height: `calc(var(--u) * ${HEIGHTS[k]})` }}
          />
        ))}
      </div>
    </div>
  );
}
