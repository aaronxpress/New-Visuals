import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config/site";
import { pick, stripLang, useLang } from "./i18n";

const DEFAULT_DESCRIPTION = {
  en: "New Visuals Fotografie: relaxed, natural photography for weddings, families, newborns and brands in Belgium, by photographer Maya.",
  nl: "New Visuals Fotografie: ontspannen, natuurlijke fotografie voor huwelijken, gezinnen, newborns en bedrijven in België, door fotografe Maya.",
};
const HOME_TITLE = {
  en: "New Visuals Fotografie — Photography & Film Studio",
  nl: "New Visuals Fotografie — Fotograaf voor huwelijk, gezin & bedrijf",
};

// Upserts a <meta> or <link> tag in <head>.
function setTag(selector, create, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = create();
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setMeta(key, value, by = "name") {
  setTag(
    `meta[${by}="${key}"]`,
    () => {
      const el = document.createElement("meta");
      el.setAttribute(by, key);
      return el;
    },
    "content",
    value,
  );
}

function setLink(rel, hreflang, href) {
  const selector = hreflang ? `link[rel="${rel}"][hreflang="${hreflang}"]` : `link[rel="${rel}"]`;
  setTag(
    selector,
    () => {
      const el = document.createElement("link");
      el.rel = rel;
      if (hreflang) el.hreflang = hreflang;
      return el;
    },
    "href",
    href,
  );
}

// Sets the tab title, search-result description, canonical URL, language alternates and
// social-sharing tags. Title and description can be plain text or { en, nl }.
// The home page passes no title. Use { noindex: true } for pages Google shouldn't list.
export default function useDocumentTitle(title, { description, noindex = false } = {}) {
  const lang = useLang();
  const { pathname } = useLocation();

  useEffect(() => {
    const name = pick(title, lang);
    const fullTitle = name ? `${name} — ${SITE.name} Fotografie` : HOME_TITLE[lang];
    const desc = pick(description, lang) || DEFAULT_DESCRIPTION[lang];
    const path = stripLang(pathname);
    const urls = {
      nl: `${SITE.url}${path}`,
      en: `${SITE.url}/en${path === "/" ? "" : path}`,
    };

    document.title = fullTitle;
    setMeta("description", desc);
    setMeta("robots", noindex ? "noindex, follow" : "index, follow");
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:url", urls[lang], "property");
    setMeta("og:locale", lang === "nl" ? "nl_BE" : "en_BE", "property");
    setLink("canonical", null, urls[lang]);
    setLink("alternate", "nl", urls.nl);
    setLink("alternate", "en", urls.en);
    setLink("alternate", "x-default", urls.nl);
  }, [title, description, noindex, pathname, lang]);
}
