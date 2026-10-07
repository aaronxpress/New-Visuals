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

// The same pages exist twice: Dutch at "/about", English at "/en/about".
const pages = (prefix) => [
  <Route key={`${prefix}home`} index element={<Home />} />,
  <Route key={`${prefix}about`} path="about" element={<About />} />,
  ...["weddings", "family", "business"].map((id) => (
    <Route key={`${prefix}${id}`} path={id} element={<Gallery key={id} category={id} />} />
  )),
  <Route key={`${prefix}contact`} path="contact" element={<Contact />} />,
  <Route key={`${prefix}privacy`} path="privacy" element={<Privacy />} />,
  <Route key={`${prefix}cookies`} path="cookies" element={<Cookies />} />,
  <Route key={`${prefix}terms`} path="terms" element={<Terms />} />,
  <Route key={`${prefix}legal`} path="legal-notice" element={<LegalNotice />} />,
  <Route key={`${prefix}nl`} path="newsletter-confirmed" element={<NewsletterConfirmed />} />,
  <Route key={`${prefix}404`} path="*" element={<NotFound />} />,
];

export default function App() {
  return (
    <Routes>
      <Route path="/en" element={<Layout lang="en" />}>
        {pages("en-")}
      </Route>
      <Route path="/" element={<Layout lang="nl" />}>
        {pages("nl-")}
      </Route>
    </Routes>
  );
}
