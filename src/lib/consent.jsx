import { createContext, useCallback, useContext, useMemo, useState } from "react";

// Cookie consent, stored on the visitor's device. Choices expire after six months so visitors are
// asked again, and bumping VERSION re-asks everyone (e.g. after adding analytics).
// To load an analytics or marketing script later, check useConsent().consent?.analytics first.
// "external" covers embedded third-party content such as the Calendly booking calendar.
const KEY = "nv-consent";
const VERSION = 2;
const MAX_AGE = 1000 * 60 * 60 * 24 * 182;

const ConsentContext = createContext(null);

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    if (!saved || saved.version !== VERSION) return null;
    if (Date.now() - new Date(saved.date).getTime() > MAX_AGE) return null;
    return saved;
  } catch {
    return null;
  }
}

export function ConsentProvider({ children }) {
  const [consent, setConsent] = useState(load);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const save = useCallback((choices) => {
    const value = {
      necessary: true,
      analytics: Boolean(choices.analytics),
      marketing: Boolean(choices.marketing),
      external: Boolean(choices.external),
      version: VERSION,
      date: new Date().toISOString(),
    };
    try {
      localStorage.setItem(KEY, JSON.stringify(value));
    } catch {
      // Storage blocked: the choice still applies for this visit.
    }
    setConsent(value);
    setSettingsOpen(false);
  }, []);

  const value = useMemo(
    () => ({
      consent,
      decided: consent !== null,
      save,
      settingsOpen,
      openSettings: () => setSettingsOpen(true),
      closeSettings: () => setSettingsOpen(false),
    }),
    [consent, save, settingsOpen],
  );

  return <ConsentContext.Provider value={value}>{children}</ConsentContext.Provider>;
}

export const useConsent = () => useContext(ConsentContext);
