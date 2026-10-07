import useDocumentTitle from "../lib/useDocumentTitle";
import StatusPage from "../components/StatusPage";

export default function NotFound() {
  useDocumentTitle("Page not found", { noindex: true });

  return (
    <StatusPage
      code="404"
      title="Out of frame."
      text="The page you're looking for doesn't exist or has moved. Check the address, or pick one of the pages below."
      primary={{ label: "Back to home", href: "/" }}
      secondary={{ label: "Contact us", href: "/contact" }}
    />
  );
}
