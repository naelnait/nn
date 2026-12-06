// Language selection: French or English. Chosen from ?lang=, then the saved choice, then the
// browser language (French browsers get French, everything else English). Switching reloads the
// page so every module (3D labels included) is rebuilt in the new language.
const pick = () => {
  try {
    const q = new URLSearchParams(location.search).get("lang");
    if (q === "fr" || q === "en") return q;
  } catch {}
  try {
    const s = localStorage.getItem("a350-lang");
    if (s === "fr" || s === "en") return s;
  } catch {}
  return /^fr\b/i.test(navigator.language || "") ? "fr" : "en";
};

export const LANG = pick();
document.documentElement.lang = LANG;

// t("texte", "text"): the string for the current language.
export const t = (fr, en) => (LANG === "fr" ? fr : en);

// Pick the language-specific value of an object { fr, en } or return a plain value unchanged.
export const tr = (v) => (v && typeof v === "object" && "fr" in v ? v[LANG] : v);

export function setLang(lang) {
  try {
    localStorage.setItem("a350-lang", lang);
  } catch {}
  const u = new URL(location.href);
  u.searchParams.set("lang", lang);
  location.replace(u.toString());
}
