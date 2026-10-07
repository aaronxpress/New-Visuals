import { createContext, forwardRef, useCallback, useContext } from "react";
import { Link as RouterLink, NavLink as RouterNavLink } from "react-router-dom";

// Two languages: Dutch is the main version at "/", English lives under "/en".
// Texts are written inline as { en: "…", nl: "…" } and picked with useT().
export const DEFAULT_LANG = "nl";
export const LANGS = ["nl", "en"];

const LangContext = createContext(DEFAULT_LANG);
export const LangProvider = LangContext.Provider;
export const useLang = () => useContext(LangContext);

// Returns the text for the current language from a { en, nl } object; plain values pass through.
export const pick = (value, lang) =>
  value && typeof value === "object" && !Array.isArray(value) && ("en" in value || "nl" in value)
    ? (value[lang] ?? value.en)
    : value;

export function useT() {
  const lang = useLang();
  return useCallback((value) => pick(value, lang), [lang]);
}

// "/about" → "/en/about" on the English site. External links, mail/tel links and anchors are untouched.
export function localize(to, lang) {
  if (typeof to !== "string" || lang === DEFAULT_LANG || !to.startsWith("/")) return to;
  if (to === "/") return "/en";
  if (to.startsWith("/#") || to.startsWith("/?")) return `/en${to.slice(1)}`;
  return `/en${to}`;
}

// "/en/about" → "/about"
export const stripLang = (pathname) => pathname.replace(/^\/en(?=\/|$)/, "") || "/";

// Same as react-router's Link/NavLink, but keeps visitors in their language.
export const Link = forwardRef(function Link({ to, ...props }, ref) {
  return <RouterLink ref={ref} to={localize(to, useLang())} {...props} />;
});

export const NavLink = forwardRef(function NavLink({ to, ...props }, ref) {
  return <RouterNavLink ref={ref} to={localize(to, useLang())} {...props} />;
});
