// Language chosen by the link: ?lang=hi or ?lang=en
export function linkLanguage() {
  if (typeof window === "undefined") return null;
  const q = new URLSearchParams(window.location.search).get("lang");
  return q === "hi" || q === "en" ? q : null;
}
