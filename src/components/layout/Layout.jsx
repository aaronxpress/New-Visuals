import { Outlet, useLocation } from "react-router-dom";
import Header from "./Header";
import Footer from "./Footer";
import CookieBanner from "./CookieBanner";
import ScrollManager from "./ScrollManager";
import ErrorBoundary from "../ErrorBoundary";
import ErrorPage from "../../pages/ErrorPage";

export default function Layout() {
  const { pathname } = useLocation();

  return (
    <>
      <ScrollManager />
      <Header />
      <main>
        <ErrorBoundary key={pathname} fallback={<ErrorPage />}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
      <CookieBanner />
    </>
  );
}
