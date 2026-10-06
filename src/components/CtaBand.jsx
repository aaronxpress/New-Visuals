import { Link } from "react-router-dom";
import { Arrow } from "../icons";
import Eyebrow from "./Eyebrow";

// Closing call to action used at the bottom of inner pages.
export default function CtaBand({
  title = "Let's tell your story.",
  button = "Start an inquiry",
  to = "/contact",
}) {
  return (
    <section className="swiss border-t py-20 md:py-28" style={{ borderColor: "var(--line)" }}>
      <div className="mx-auto flex max-w-[1500px] flex-col gap-10 px-6 md:flex-row md:items-end md:justify-between md:px-10">
        <div>
          <Eyebrow>Next step</Eyebrow>
          <h2 className="mt-4 text-[clamp(2.4rem,6vw,5.5rem)] font-medium leading-[.98] tracking-[-0.045em]">
            {title}
          </h2>
        </div>
        <Link
          to={to}
          className="group inline-flex shrink-0 items-center gap-2 self-start rounded-full bg-[var(--acc)] px-7 py-4 text-sm text-[var(--accfg)] transition hover:opacity-90 md:self-auto"
        >
          {button}
          <span className="transition group-hover:translate-x-1">
            <Arrow />
          </span>
        </Link>
      </div>
    </section>
  );
}
