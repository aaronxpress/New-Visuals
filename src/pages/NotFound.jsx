import useDocumentTitle from "../lib/useDocumentTitle";
import StatusPage from "../components/StatusPage";

export default function NotFound() {
  useDocumentTitle({ en: "Page not found", nl: "Pagina niet gevonden" }, { noindex: true });

  return (
    <StatusPage
      code="404"
      title={{ en: "Out of frame.", nl: "Buiten beeld." }}
      text={{
        en: "The page you're looking for doesn't exist or has moved. Check the address, or pick one of the pages below.",
        nl: "De pagina die je zoekt bestaat niet of is verhuisd. Controleer het adres, of kies een van de pagina's hieronder.",
      }}
      primary={{ label: { en: "Back to home", nl: "Terug naar home" }, href: "/" }}
      secondary={{ label: { en: "Contact us", nl: "Contacteer ons" }, href: "/contact" }}
    />
  );
}
