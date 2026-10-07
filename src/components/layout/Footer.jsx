import { Link } from "react-router-dom";
import { Fb, Insta, Mail } from "../../icons";
import { SmallLogo } from "../Logo";
import { SITE } from "../../config/site";
import { useConsent } from "../../lib/consent";

const EXPLORE = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Weddings", to: "/weddings" },
  { label: "Family", to: "/family" },
  { label: "Business", to: "/business" },
  { label: "Contact", to: "/contact" },
];

const LEGAL = [
  { label: "Privacy policy", to: "/privacy" },
  { label: "Cookie policy", to: "/cookies" },
  { label: "Terms of use", to: "/terms" },
  { label: "Legal notice", to: "/legal-notice" },
];

const link = "inline-flex items-center gap-2 transition hover:text-[#e0a0a0]";
const heading = "mb-4 text-[11px] text-white/45";

export default function Footer() {
  const { openSettings } = useConsent();

  return (
    <footer className="swiss bg-[#130f0d] text-[#F2ECE2]">
      <div
        className="mx-auto max-w-[1500px] px-6 pt-16 md:px-10 md:pt-20"
        style={{ paddingBottom: "calc(2rem + env(safe-area-inset-bottom, 0px))" }}
      >
        <div className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-12 md:gap-12">
          <div className="col-span-2 md:col-span-4">
            <Link to="/" aria-label="New Visuals, home" className="inline-block">
              <SmallLogo className="h-14 w-auto md:h-[4.5rem]" />
            </Link>
            <p className="mt-5 max-w-xs text-sm text-white/60">
              {SITE.tagline} for weddings, families and brands.
            </p>
          </div>

          <div className="text-sm md:col-span-2">
            <p className={heading}>Explore</p>
            <ul className="space-y-3">
              {EXPLORE.map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className={link}>
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="text-sm md:col-span-3">
            <p className={heading}>Contact</p>
            <ul className="space-y-3">
              <li>
                <a href={`mailto:${SITE.email}`} className={`${link} break-all`}>
                  <Mail />
                  {SITE.email}
                </a>
              </li>
              <li>
                <a href={SITE.phoneHref} className={link}>
                  {SITE.phone}
                </a>
              </li>
            </ul>
          </div>

          <div className="text-sm md:col-span-3">
            <p className={heading}>Follow</p>
            <ul className="space-y-3">
              <li>
                <a href={SITE.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                  <Insta />
                  Instagram
                </a>
              </li>
              <li>
                <a href={SITE.facebook} target="_blank" rel="noopener noreferrer" className={link}>
                  <Fb />
                  Facebook
                </a>
              </li>
              <li className="pt-2">
                <a
                  href={SITE.reviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs text-white/55 underline-offset-4 transition hover:text-white hover:underline"
                >
                  Leave a Google review
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-xs text-white/55 md:mt-16">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {LEGAL.map(({ label, to }) => (
              <li key={label}>
                <Link to={to} className="transition hover:text-white">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <button onClick={openSettings} className="transition hover:text-white">
                Cookie settings
              </button>
            </li>
          </ul>
          <div className="mt-6 flex flex-col justify-between gap-3 sm:flex-row">
            <span>
              © {new Date().getFullYear()} {SITE.name}. All rights reserved. VAT {SITE.vatNumber}
            </span>
            <span>
              <a
                href="https://www.xpress.gg/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Xpress
              </a>
              {" – "}
              <a
                href="https://wiebevandevelde.be/"
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                Wiebe V
              </a>
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
