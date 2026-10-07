import { Route, Routes } from "react-router-dom";
import Layout from "./components/layout/Layout";
import Home from "./pages/Home";
import About from "./pages/About";
import Contact from "./pages/Contact";
import Gallery from "./pages/Gallery";
import Privacy from "./pages/legal/Privacy";
import Cookies from "./pages/legal/Cookies";
import Terms from "./pages/legal/Terms";
import LegalNotice from "./pages/legal/LegalNotice";
import NewsletterConfirmed from "./pages/NewsletterConfirmed";
import NotFound from "./pages/NotFound";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="weddings" element={<Gallery key="weddings" category="weddings" />} />
        <Route path="family" element={<Gallery key="family" category="family" />} />
        <Route path="business" element={<Gallery key="business" category="business" />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy" element={<Privacy />} />
        <Route path="cookies" element={<Cookies />} />
        <Route path="terms" element={<Terms />} />
        <Route path="legal-notice" element={<LegalNotice />} />
        <Route path="newsletter-confirmed" element={<NewsletterConfirmed />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
