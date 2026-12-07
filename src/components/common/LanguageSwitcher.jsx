import { useEffect, useState } from "react";

const STORAGE_KEY = "maps-lang";

const languages = [
  { code: "en", label: "EN", name: "English", dir: "ltr" },
  { code: "hi", label: "HI", name: "Hindi", dir: "ltr" },
  { code: "ar", label: "AR", name: "Arabic", dir: "rtl" },
  { code: "ja", label: "JA", name: "Japanese", dir: "ltr" },
];

export default function LanguageSwitcher() {
  const [lang, setLang] = useState(() => {
    if (typeof window === "undefined") return "en";
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      return languages.some((language) => language.code === saved) ? saved : "en";
    } catch {
      return "en";
    }
  });

  useEffect(() => {
    const selected = languages.find((language) => language.code === lang) || languages[0];
    document.documentElement.lang = selected.code;
    document.documentElement.dir = selected.dir;
    try {
      window.localStorage.setItem(STORAGE_KEY, selected.code);
    } catch {
      // Storage may be unavailable; language still applies for this session.
    }
  }, [lang]);

  return (
    <label className="lang-switcher">
      <span className="lang-switcher-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
          <circle cx="12" cy="12" r="9" />
          <path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" />
        </svg>
      </span>
      <select
        className="lang-select"
        aria-label="Select language"
        value={lang}
        onChange={(event) => setLang(event.target.value)}
      >
        {languages.map((language) => (
          <option key={language.code} value={language.code}>
            {language.label} - {language.name}
          </option>
        ))}
      </select>
    </label>
  );
}
