import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { stripLang } from "./i18n";

// First-visit language choice: visitors whose browser isn't set to Dutch are sent from a Dutch
// page to the same page in English. A choice made with the NL | EN switch is remembered and
// always wins. Search engines are left alone so Google keeps indexing the Dutch pages.
const KEY = "nv-lang";
const BOT =
  /bot|crawl|spider|slurp|google|bing|yandex|duckduck|baidu|facebookexternalhit|lighthouse|headless/i;

export const rememberLanguage = (lang) => {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage blocked: the switch still works, it just isn't remembered.
  }
};

function savedLanguage() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

const browserPrefersDutch = () =>
  (navigator.languages?.length ? navigator.languages : [navigator.language || ""]).some((l) =>
    l.toLowerCase().startsWith("nl"),
  );

export default function useLanguageRedirect(lang) {
  const navigate = useNavigate();
  const { pathname, search, hash } = useLocation();

  useEffect(() => {
    if (lang !== "nl" || BOT.test(navigator.userAgent)) return;
    const saved = savedLanguage();
    if (saved === "nl" || (!saved && browserPrefersDutch())) return;
    const path = stripLang(pathname);
    navigate(`${path === "/" ? "/en" : `/en${path}`}${search}${hash}`, { replace: true });
    // Only on arrival: later navigation inside the site follows the visitor's clicks.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
