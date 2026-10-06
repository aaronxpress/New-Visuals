import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// New page: start at the top. Link with a hash (e.g. "/#portfolio"): scroll to that section.
export default function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (!hash) {
      window.scrollTo({ top: 0, behavior: "instant" });
      return;
    }
    const timer = setTimeout(() => {
      document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" });
    }, 60);
    return () => clearTimeout(timer);
  }, [pathname, hash]);

  return null;
}
