import { Link } from "react-router-dom";
import { Arrow } from "../icons";
import useDocumentTitle from "../lib/useDocumentTitle";
import Eyebrow from "../components/Eyebrow";

export default function NotFound() {
  useDocumentTitle("Page not found");

  return (
    <section className="swiss flex min-h-[80svh] items-center pb-24 pt-36">
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <Eyebrow>404</Eyebrow>
        <h1 className="mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]">
          Out of frame.
        </h1>
        <p className="mt-6 max-w-md text-[var(--mute)]">
          The page you're looking for doesn't exist or has moved.
        </p>
        <Link
          to="/"
          className="group mt-10 inline-flex items-center gap-2 rounded-full border border-[var(--ink)] px-6 py-3 text-sm transition hover:border-[var(--acc)] hover:bg-[var(--acc)] hover:text-[var(--accfg)]"
        >
          Back to home
          <span className="transition group-hover:translate-x-1">
            <Arrow />
          </span>
        </Link>
      </div>
    </section>
  );
}
