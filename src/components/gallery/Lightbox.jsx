import { useEffect, useRef } from "react";
import { ArrowLeft, Arrow, X } from "../../icons";
import { useT } from "../../lib/i18n";

// Full-screen photo viewer: arrow keys / swipe to browse, Esc or the cross to close.
export default function Lightbox({ images, index, onChange, onClose }) {
  const t = useT();
  const touchX = useRef(null);
  const count = images.length;
  const go = (step) => onChange((index + step + count) % count);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    window.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  });

  const onTouchEnd = (e) => {
    if (touchX.current === null) return;
    const dx = e.changedTouches[0].clientX - touchX.current;
    if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1);
    touchX.current = null;
  };

  const image = images[index];
  const control =
    "grid h-12 w-12 place-items-center rounded-full text-white/80 transition hover:bg-white/10 hover:text-white";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t({ en: "Photo viewer", nl: "Fotoweergave" })}
      className="swiss fixed inset-0 z-[60] flex flex-col bg-[#0d0b0a]/95 text-white backdrop-blur-sm"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={onTouchEnd}
      style={{
        paddingTop: "env(safe-area-inset-top, 0px)",
        paddingBottom: "env(safe-area-inset-bottom, 0px)",
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 text-[11px] md:px-8">
        <span className="tabular-nums text-white/60">
          {String(index + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
        </span>
        <button
          onClick={onClose}
          aria-label={t({ en: "Close", nl: "Sluiten" })}
          className={control}
        >
          <X />
        </button>
      </div>

      <div
        className="relative flex min-h-0 flex-1 items-center justify-center px-4 md:px-24"
        onClick={onClose}
      >
        <img
          key={image.src}
          src={image.src}
          alt={image.alt}
          onClick={(e) => e.stopPropagation()}
          className="up max-h-full max-w-full object-contain"
          style={{ animationDuration: ".4s" }}
        />
        <button
          onClick={(e) => {
            e.stopPropagation();
            go(-1);
          }}
          aria-label={t({ en: "Previous photo", nl: "Vorige foto" })}
          className={`${control} absolute left-4 top-1/2 hidden -translate-y-1/2 md:grid`}
        >
          <ArrowLeft />
        </button>
        <button
          onClick={(e) => {
            e.stopPropagation();
            go(1);
          }}
          aria-label={t({ en: "Next photo", nl: "Volgende foto" })}
          className={`${control} absolute right-4 top-1/2 hidden -translate-y-1/2 md:grid`}
        >
          <Arrow />
        </button>
      </div>

      <p className="px-4 py-4 text-center text-xs text-white/50 md:px-8">{image.alt}</p>
    </div>
  );
}
