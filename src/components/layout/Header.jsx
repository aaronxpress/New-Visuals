import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { Menu, X } from "../../icons";
import { Logo } from "../Logo";

const NAV = [
  { label: "Home", to: "/" },
  { label: "About", to: "/about" },
  { label: "Portfolio", to: "/#portfolio" },
  { label: "Contact", to: "/contact" },
];

export default function Header() {
  const { pathname, hash } = useLocation();
  const isHome = pathname === "/";
  const [open, setOpen] = useState(false);
  const [pastHero, setPastHero] = useState(false);

  // On the home page the bar slides in once the hero video is scrolled past; elsewhere it's always shown.
  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname, hash]);

  const show = !isHome || pastHero || open;
  const isActive = (to) => (to === "/" ? isHome && !hash : `${pathname}${hash}` === to);

  return (
    <header
      className="fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md"
      style={{
        background: "color-mix(in srgb, var(--bg) 82%, transparent)",
        borderColor: "var(--line)",
        paddingTop: "env(safe-area-inset-top, 0px)",
        transform: show ? "none" : "translateY(-110%)",
        transition: "transform .5s ease",
        pointerEvents: show ? "auto" : "none",
      }}
      aria-hidden={!show}
    >
      <div className="mx-auto flex h-[72px] max-w-[1300px] items-center justify-between px-6 md:px-10">
        <Link to="/" aria-label="New Visuals, home">
          <Logo className="h-9 w-auto" />
        </Link>

        <nav className="hidden gap-9 text-sm md:flex" aria-label="Main">
          {NAV.map(({ label, to }) => (
            <NavLink
              key={label}
              to={to}
              className="transition hover:text-[var(--acc)]"
              style={{ opacity: isActive(to) ? 1 : 0.7 }}
              aria-current={isActive(to) ? "page" : undefined}
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to="/contact"
            className="hidden rounded-full bg-[var(--acc)] px-6 py-2.5 text-sm text-[var(--accfg)] transition hover:opacity-90 sm:inline-block"
          >
            Inquire
          </Link>
          <button
            className="-mr-3 p-3 md:hidden"
            onClick={() => setOpen(!open)}
            aria-label="Menu"
            aria-expanded={open}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          className="flex flex-col gap-4 border-t px-6 py-6 md:hidden"
          style={{ background: "var(--bg)", borderColor: "var(--line)" }}
          aria-label="Mobile"
        >
          {NAV.map(({ label, to }) => (
            <Link key={label} to={to} className="serif text-4xl">
              {label}
            </Link>
          ))}
          <Link to="/contact" className="serif text-4xl text-[var(--acc)]">
            Inquire
          </Link>
        </nav>
      )}
    </header>
  );
}
