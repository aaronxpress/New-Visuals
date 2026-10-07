import { Link as RouterLink, useLocation } from "react-router-dom";
import { stripLang, useLang } from "../../lib/i18n";
import { rememberLanguage } from "../../lib/useLanguageRedirect";

// "NL | EN" toggle: links to the same page in the other language.
export default function LanguageSwitch({ className = "" }) {
  const lang = useLang();
  const { pathname, search, hash } = useLocation();
  const path = stripLang(pathname);
  const href = {
    nl: `${path}${search}${hash}`,
    en: `${path === "/" ? "/en" : `/en${path}`}${search}${hash}`,
  };

  return (
    <div className={`flex items-center gap-1 text-xs ${className}`} aria-label="Language">
      {["nl", "en"].map((code, i) => (
        <span key={code} className="flex items-center gap-1">
          {i > 0 && <span className="opacity-30">|</span>}
          <RouterLink
            to={href[code]}
            onClick={() => rememberLanguage(code)}
            hrefLang={code}
            lang={code}
            aria-current={lang === code ? "true" : undefined}
            className="px-1 py-1 uppercase tracking-[.12em] transition hover:text-[var(--acc)]"
            style={{ opacity: lang === code ? 1 : 0.45, fontWeight: lang === code ? 500 : 400 }}
          >
            {code}
          </RouterLink>
        </span>
      ))}
    </div>
  );
}
