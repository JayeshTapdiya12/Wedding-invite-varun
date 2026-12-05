import { useState } from "react";
import { useLang } from "../../i18n/LangContext";
import { weddingData as d } from "../../data/weddingData";

// A sealed envelope that opens on tap, then reveals the invitation pages. Only plays once per visit.
export default function Envelope({ children }) {
  const { t } = useLang();
  const reduce = typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const [stage, setStage] = useState(reduce ? "done" : "closed"); // closed -> opening -> done
  const open = () => { if (stage !== "closed") return; setStage("opening"); setTimeout(() => setStage("done"), 1700); };

  if (stage === "done") return <div className="env-reveal">{children}</div>;
  return (
    <div className={`env ${stage === "opening" ? "is-open" : ""}`}>
      <button type="button" className="env__btn" onClick={open} aria-label={t("Open the invitation")}>
        <span className="env__back" />
        <span className="env__card"><em>{t("You are invited")}</em><b>{d.groom.firstName} &amp; {d.bride.firstName}</b></span>
        <span className="env__front" />
        <span className="env__flap" />
        <span className="env__seal" aria-hidden="true">V&amp;R</span>
      </button>
      <p className="env__hint">{t("Tap to open the invitation")}</p>
    </div>
  );
}
