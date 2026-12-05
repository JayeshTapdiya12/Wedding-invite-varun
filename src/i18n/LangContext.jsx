import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { hi } from "./hi";
import { linkLanguage } from "../lib/linkParams";

// English / Hindi. `t("English text")` returns the Hindi text if one exists in src/i18n/hi.js,
// otherwise the English text unchanged, so a missing translation never breaks the page.
const KEY = "vr-wedding-lang";
const MONTHS = { January: "जनवरी", February: "फ़रवरी", March: "मार्च", April: "अप्रैल", May: "मई", June: "जून", July: "जुलाई", August: "अगस्त", September: "सितम्बर", October: "अक्टूबर", November: "नवम्बर", December: "दिसम्बर" };
const DAYS = { Sunday: "रविवार", Monday: "सोमवार", Tuesday: "मंगलवार", Wednesday: "बुधवार", Thursday: "गुरुवार", Friday: "शुक्रवार", Saturday: "शनिवार" };
// Times and dates are turned into Hindi by rule, so every "5:30 PM" and "14th December 2026" in the site follows the language.
function ruleHindi(s) {
  let m = s.match(/^(\d{1,2}):(\d{2}) (AM|PM)( onwards)?$/);
  if (m) {
    let h = +m[1] % 12; if (m[3] === "PM") h += 12;
    const part = h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 19 ? "शाम" : "रात";
    return `${part} ${m[1]}:${m[2]} बजे${m[4] ? " से" : ""}`;
  }
  m = s.match(/^(\d{1,2})(?:st|nd|rd|th) ([A-Z][a-z]+)( \d{4})?$/);
  if (m && MONTHS[m[2]]) return `${m[1]} ${MONTHS[m[2]]}${m[3] || ""}`;
  m = s.match(/^([A-Z][a-z]+), (\d{1,2})(?:st|nd|rd|th) ([A-Z][a-z]+) (\d{4})$/);
  if (m && DAYS[m[1]] && MONTHS[m[3]]) return `${DAYS[m[1]]}, ${m[2]} ${MONTHS[m[3]]} ${m[4]}`;
  return null;
}
const Ctx = createContext({ lang: "en", setLang: () => {}, t: (s) => s });

function initialLang() {
  const fromLink = linkLanguage();
  if (fromLink) return fromLink;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved === "hi" || saved === "en") return saved;
  } catch { /* storage can be blocked */ }
  return "en";
}

export function LangProvider({ children }) {
  const [lang, setLangState] = useState(initialLang);

  useEffect(() => {
    document.documentElement.lang = lang === "hi" ? "hi" : "en";
  }, [lang]);

  const setLang = useCallback((l) => {
    setLangState(l);
    try { localStorage.setItem(KEY, l); } catch { /* ignore */ }
  }, []);

  const t = useCallback((s) => (lang === "hi" && typeof s === "string" ? hi[s] || ruleHindi(s) || s : s), [lang]);
  const value = useMemo(() => ({ lang, setLang, t }), [lang, setLang, t]);
  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useLang = () => useContext(Ctx);
