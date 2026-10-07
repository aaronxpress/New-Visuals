import { useEffect, useRef, useState } from "react";
import { REVIEWS } from "../reviews";
import { SITE } from "../config/site";
import { Arrow, ArrowLeft } from "../icons";
import { useLang, useT } from "../lib/i18n";
import Eyebrow from "./Eyebrow";

function GoogleMark({ size = 14 }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.5 12.3c0-.8-.1-1.6-.2-2.3H12v4.5h6.5a5.6 5.6 0 0 1-2.4 3.6v3h3.9c2.3-2.1 3.5-5.2 3.5-8.8z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.2 0 6-1.1 8-2.9l-3.9-3c-1.1.7-2.5 1.2-4.1 1.2-3.1 0-5.8-2.1-6.7-5H1.3v3.1A12 12 0 0 0 12 24z"
      />
      <path fill="#FBBC05" d="M5.3 14.3a7.2 7.2 0 0 1 0-4.6V6.6h-4a12 12 0 0 0 0 10.8l4-3.1z" />
      <path
        fill="#EA4335"
        d="M12 4.8c1.8 0 3.3.6 4.6 1.8l3.4-3.4A12 12 0 0 0 1.3 6.6l4 3.1c.9-2.9 3.6-4.9 6.7-4.9z"
      />
    </svg>
  );
}

const Stars = ({ rating }) => (
  <span className="text-[13px] tracking-[.15em] text-[var(--acc)]" aria-label={`${rating} / 5`}>
    {"★".repeat(Math.round(rating))}
    <span className="opacity-25">{"★".repeat(5 - Math.round(rating))}</span>
  </span>
);

function ReviewCard({ review }) {
  const t = useT();
  const [open, setOpen] = useState(false);
  const long = review.text.length > 220;

  return (
    <figure className="flex h-full flex-col border-t pt-5" style={{ borderColor: "var(--line)" }}>
      {review.rating && <Stars rating={review.rating} />}
      <blockquote
        className={`mt-2 text-[15px] leading-relaxed ${!open && long ? "line-clamp-5" : ""}`}
      >
        “{review.text}”
      </blockquote>
      {long && (
        <button
          onClick={() => setOpen(!open)}
          className="mt-2 self-start text-xs text-[var(--mute)] underline underline-offset-4 hover:text-[var(--acc)]"
        >
          {open
            ? t({ en: "Show less", nl: "Minder tonen" })
            : t({ en: "Read more", nl: "Lees meer" })}
        </button>
      )}
      <figcaption className="mt-auto flex items-end justify-between gap-3 pt-6">
        <span>
          <span className="block text-sm">{review.name}</span>
          {(review.shoot || review.when) && (
            <span className="text-[11px] text-[var(--mute)]">{review.when || t(review.shoot)}</span>
          )}
        </span>
        {review.google && (
          <a
            href={review.link || SITE.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t({ en: "Review on Google", nl: "Review op Google" })}
            className="mb-0.5 opacity-80 transition hover:opacity-100"
          >
            <GoogleMark />
          </a>
        )}
      </figcaption>
    </figure>
  );
}

// Compact row of review cards, scrollable sideways, with a subtle Google review link.
// Google reviews (api/reviews.js) are fetched live and shown first; the reviews from
// src/reviews.js follow, without duplicates.
export default function Reviews() {
  const t = useT();
  const lang = useLang();
  const track = useRef(null);
  const [google, setGoogle] = useState({ reviews: [] });

  useEffect(() => {
    let cancelled = false;
    fetch(`/api/reviews?lang=${lang}`)
      .then((r) => (r.ok ? r.json() : { reviews: [] }))
      .then((data) => !cancelled && setGoogle(data))
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [lang]);

  const googleNames = new Set(google.reviews.map((r) => r.name.toLowerCase()));
  const reviews = [
    ...google.reviews.map((r) => ({ ...r, google: true })),
    ...REVIEWS.filter((r) => !googleNames.has(r.name.toLowerCase())),
  ];

  const scroll = (dir) =>
    track.current?.scrollBy({ left: dir * track.current.clientWidth * 0.9, behavior: "smooth" });

  const control =
    "grid h-10 w-10 place-items-center rounded-full border transition hover:border-[var(--acc)] hover:text-[var(--acc)]";

  return (
    <section
      className="swiss border-t py-16 md:py-20"
      style={{ borderColor: "var(--line)" }}
      aria-label={t({ en: "Client reviews", nl: "Reviews van klanten" })}
    >
      <div className="mx-auto max-w-[1500px] px-6 md:px-10">
        <div data-reveal className="flex flex-wrap items-end justify-between gap-6">
          <div>
            <Eyebrow>Reviews</Eyebrow>
            <h2 className="mt-3 text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-none tracking-[-0.045em]">
              {t({ en: "Kind words.", nl: "Lieve woorden." })}
            </h2>
            {google.rating && (
              <a
                href={google.url || SITE.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-2 text-xs text-[var(--mute)] transition hover:text-[var(--acc)]"
              >
                <GoogleMark />
                <span className="text-[var(--ink)]">{google.rating.toFixed(1)}</span>
                <Stars rating={google.rating} />
                <span>
                  · {google.count} {t({ en: "Google reviews", nl: "Google-reviews" })}
                </span>
              </a>
            )}
          </div>
          <div className="flex items-center gap-3">
            <a
              href={SITE.reviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mr-2 inline-flex items-center gap-2 text-xs text-[var(--mute)] transition hover:text-[var(--acc)]"
            >
              <GoogleMark />
              {t({ en: "Leave a Google review", nl: "Laat een Google-review achter" })}
            </a>
            <button
              onClick={() => scroll(-1)}
              aria-label={t({ en: "Previous reviews", nl: "Vorige reviews" })}
              className={control}
              style={{ borderColor: "var(--line)" }}
            >
              <ArrowLeft />
            </button>
            <button
              onClick={() => scroll(1)}
              aria-label={t({ en: "More reviews", nl: "Meer reviews" })}
              className={control}
              style={{ borderColor: "var(--line)" }}
            >
              <Arrow />
            </button>
          </div>
        </div>

        <ul
          ref={track}
          className="-mx-6 mt-10 flex snap-x snap-mandatory scroll-pl-6 gap-6 overflow-x-auto scroll-smooth px-6 pb-2 md:mx-0 md:scroll-pl-0 md:gap-8 md:px-0"
          style={{ scrollbarWidth: "none" }}
        >
          {reviews.map((review, i) => (
            <li
              key={`${review.google ? "g" : "s"}-${review.name}`}
              data-reveal
              className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[calc((100%-4rem)/3)]"
              style={{ "--reveal-delay": `${Math.min(i, 3) * 110}ms` }}
            >
              <ReviewCard review={review} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
