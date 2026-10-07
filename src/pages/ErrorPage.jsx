import { useEffect } from "react";
import { SITE } from "../config/site";
import { useLang } from "../lib/i18n";
import StatusPage from "../components/StatusPage";

// Shown when something breaks while a page is running (see ErrorBoundary).
export default function ErrorPage() {
  const lang = useLang();

  useEffect(() => {
    document.title = `${lang === "nl" ? "Er ging iets mis" : "Something went wrong"} — ${SITE.name}`;
  }, [lang]);

  return (
    <StatusPage
      code={lang === "nl" ? "Fout" : "Error"}
      title={{ en: "Something went wrong.", nl: "Er ging iets mis." }}
      text={{
        en: `Sorry, this page didn't load properly. Try again in a moment. If it keeps happening, email us at ${SITE.email}.`,
        nl: `Sorry, deze pagina laadde niet goed. Probeer het zo meteen opnieuw. Blijft het gebeuren, mail ons dan op ${SITE.email}.`,
      }}
      primary={{
        label: { en: "Try again", nl: "Opnieuw proberen" },
        href: "#",
        onClick: (e) => {
          e.preventDefault();
          window.location.reload();
        },
      }}
      secondary={{ label: { en: "Back to home", nl: "Terug naar home" }, href: "/" }}
    />
  );
}
