import React from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";

// Fonts are self-hosted so no visitor data is sent to Google (GDPR).
import "@fontsource/inter-tight/400.css";
import "@fontsource/inter-tight/500.css";
import "./index.css";

import App from "./App";
import { ConsentProvider } from "./lib/consent";
import ErrorBoundary from "./components/ErrorBoundary";
import ErrorPage from "./pages/ErrorPage";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <BrowserRouter>
      <ErrorBoundary fallback={<ErrorPage />}>
        <ConsentProvider>
          <App />
        </ConsentProvider>
      </ErrorBoundary>
    </BrowserRouter>
  </React.StrictMode>,
);
