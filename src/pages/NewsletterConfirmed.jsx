import { Link } from "react-router-dom";
import { Arrow, Tick } from "../icons";
import useDocumentTitle from "../lib/useDocumentTitle";
import Eyebrow from "../components/Eyebrow";

// Where Brevo sends people after they click "confirm" in the double opt-in email.
export default function NewsletterConfirmed() {
  useDocumentTitle("Subscription confirmed", { noindex: true });

  return (
    <section className="swiss flex min-h-[80svh] items-center pb-24 pt-36">
      <div className="mx-auto w-full max-w-[1500px] px-6 md:px-10">
        <span className="grid h-10 w-10 place-items-center rounded-full bg-[var(--acc)] text-[var(--accfg)]">
          <Tick />
        </span>
        <Eyebrow className="mt-8">Newsletter</Eyebrow>
        <h1 className="mt-4 text-[clamp(3.2rem,9vw,8rem)] font-medium leading-[.95] tracking-[-0.045em]">
          You're on the list.
        </h1>
        <p className="mt-6 max-w-md text-[var(--mute)]">
          Thanks for confirming. We'll let you know about new mini sessions, offers and news. You
          can unsubscribe at any time via the link in every email.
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
