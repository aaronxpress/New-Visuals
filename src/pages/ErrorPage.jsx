import { useEffect } from "react";
import { SITE } from "../config/site";
import StatusPage from "../components/StatusPage";

// Shown when something breaks while a page is running (see ErrorBoundary).
export default function ErrorPage() {
  useEffect(() => {
    document.title = `Something went wrong — ${SITE.name}`;
  }, []);

  return (
    <StatusPage
      code="Error"
      title="Something went wrong."
      text={`Sorry, this page didn't load properly. Try again in a moment. If it keeps happening, email us at ${SITE.email}.`}
      primary={{
        label: "Try again",
        href: "#",
        onClick: (e) => {
          e.preventDefault();
          window.location.reload();
        },
      }}
      secondary={{ label: "Back to home", href: "/" }}
    />
  );
}
