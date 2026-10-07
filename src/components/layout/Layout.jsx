import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import ScrollManager from "./ScrollManager";
import ErrorBoundary from "../ErrorBoundary";
import ErrorPage from "../../pages/ErrorPage";
import { LangProvider } from "../../lib/i18n";
import useReveal from "../../lib/useReveal";
import useLanguageRedirect from "../../lib/useLanguageRedirect";

export default function Layout({ lang }) {
  const { pathname } = useLocation();
  useReveal();
  useLanguageRedirect(lang);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <LangProvider value={lang}>
      <ScrollManager />
      <Header />
      <main key={pathname} className="page-in">
        <ErrorBoundary fallback={<ErrorPage />}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <CookieBanner />
    </LangProvider>
  );
}
