import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { SITE } from "../config/site";

const DEFAULT_DESCRIPTION =
  "New Visuals Fotografie: relaxed, natural photography for weddings, families, newborns and brands in Belgium, by photographer Maya.";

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
  let el = document.head.querySelector(`meta[${by}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(by, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
}

// Sets the tab title, search-result description, canonical URL and social-sharing tags for a
// page, e.g. useDocumentTitle("About", { description: "…" }). The home page passes no title.
// Use { noindex: true } for pages that shouldn't appear in Google (404, confirmations).
export default function useDocumentTitle(title, { description, noindex = false } = {}) {
  const { pathname } = useLocation();

  useEffect(() => {
    const fullTitle = title
      ? `${title} — ${SITE.name} Fotografie`
      : `${SITE.name} Fotografie — ${SITE.tagline}`;
    const desc = description || DEFAULT_DESCRIPTION;
    const url = `${SITE.url}${pathname === "/" ? "/" : pathname}`;

    document.title = fullTitle;
    setMeta("description", desc);
    setMeta("robots", noindex ? "noindex, follow" : "index, follow");
    setMeta("og:title", fullTitle, "property");
    setMeta("og:description", desc, "property");
    setMeta("og:url", url, "property");
    setTag(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement("link"), { rel: "canonical" }),
      "href",
      url,
    );
  }, [title, description, noindex, pathname]);
}
