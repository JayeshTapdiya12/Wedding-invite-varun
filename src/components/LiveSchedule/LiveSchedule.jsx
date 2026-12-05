import { useEffect, useState } from "react";
import { Radio } from "lucide-react";
import { useLang } from "../../i18n/LangContext";
import "./LiveSchedule.css";

// "Happening now / up next" on the wedding days. Add ?now=2026-12-14T17:45 to the address to test it.
function nowMs() {
  try {
    const q = new URLSearchParams(window.location.search).get("now");
    if (q) { const v = new Date(q.includes("+") || q.endsWith("Z") ? q : `${q}+05:30`).getTime(); if (!isNaN(v)) return v; }
  } catch { /* ignore */ }
  return Date.now();
}

export default function LiveSchedule({ events }) {
  const { t, lang } = useLang();
  const [now, setNow] = useState(nowMs);
  useEffect(() => { const id = setInterval(() => setNow(nowMs()), 30000); return () => clearInterval(id); }, []);

  const timed = events.filter((e) => e.startISO).map((e) => ({ e, s: new Date(e.startISO).getTime(), f: new Date(e.startISO).getTime() + e.durationMin * 60000 })).sort((a, b) => a.s - b.s);
  if (!timed.length) return null;
  const live = timed.filter((x) => now >= x.s && now < x.f);
  const next = timed.find((x) => x.s > now);
  if (!live.length && !(next && next.s - now < 18 * 3600000)) return null; // only on the wedding days

  const name = (e) => (lang === "hi" ? e.hindi : e.title);
  const mins = next ? Math.max(1, Math.round((next.s - now) / 60000)) : 0;
  const when = mins >= 60 ? `${Math.floor(mins / 60)} ${t("hr")} ${mins % 60} ${t("min")}` : `${mins} ${t("min")}`;

  return (
    <div className="live" role="status" aria-live="polite">
      {live.map(({ e }) => (
        <p key={e.id} className="live__now"><Radio size={18} strokeWidth={1.8} aria-hidden="true" /><span className="live__tag">{t("Happening now")}</span> <strong>{name(e)}</strong></p>
      ))}
      {next && <p className="live__next"><span className="live__tag">{t("Up next")}</span> <strong>{name(next.e)}</strong> · {t(next.e.time)} · {t("in")} {when}</p>}
    </div>
  );
}
