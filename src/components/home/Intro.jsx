import { Link } from "react-router-dom";
import { Arrow, Plus } from "../../icons";
import PhotoCollage from "../PhotoCollage";

export default function Intro() {
  return (
    <section id="intro" className="swiss overflow-hidden pb-24 pt-20 md:pb-32 md:pt-28">
      <div className="mx-auto grid max-w-[1500px] items-start gap-y-8 px-6 md:grid-cols-12 md:px-10">
        <p className="text-[13px] uppercase tracking-[.18em] md:col-span-3">[ About us ]</p>
        <div className="md:col-span-7">
          <p className="text-[clamp(1.75rem,3.4vw,3.1rem)] font-normal leading-[1.12] tracking-tight">
            We craft each frame with care, blending natural light and real emotion to capture
            honest, timeless stories that feel like you.
          </p>
          <Link
            to="/about"
            className="group mt-10 inline-flex items-center gap-2 text-[13px] uppercase tracking-[.18em] transition hover:text-[var(--acc)]"
          >
            More about us
            <span className="transition group-hover:translate-x-1">
              <Arrow />
            </span>
          </Link>
        </div>
        <div className="hidden justify-end text-[var(--mute)] md:col-span-2 md:flex">
          <Plus />
        </div>
      </div>
      <PhotoCollage className="mt-12 md:mt-24" />
    </section>
  );
}
