import { motion } from "framer-motion";
import { weddingData as d } from "../../data/weddingData";
import { extrasData } from "../../data/extrasData";
import { useLang } from "../../i18n/LangContext";
import "./CoupleReveal.css";

const EASE = [0.22, 1, 0.36, 1];

function Portrait({ src, alt, caption, side }) {
  const { t } = useLang();
  const from = side === "l" ? -60 : 60;
  return (
    <motion.figure className={`cr__fig cr__fig--${side}`} initial={{ opacity: 0, x: from, rotate: side === "l" ? -8 : 8 }} whileInView={{ opacity: 1, x: 0, rotate: side === "l" ? -3 : 3 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.9, ease: EASE }}>
      <div className="cr__photo">
        <img src={src} alt={alt} loading="lazy" decoding="async" onError={(e) => { e.currentTarget.style.display = "none"; }} />
      </div>
      <figcaption>{t(caption)}</figcaption>
    </motion.figure>
  );
}

// The two portraits slide together once when they come into view, then the names appear. (Plays once; no scroll-linked animation.)
export default function CoupleReveal() {
  const c = extrasData.couple;
  const { t, lang } = useLang();
  const groom = lang === "hi" && d.groom.hindiName ? d.groom.hindiName : d.groom.firstName;
  const bride = lang === "hi" && d.bride.hindiName ? d.bride.hindiName : d.bride.firstName;

  return (
    <section id="couple" className="cr is-static" aria-labelledby="cr-title">
      <div className="cr__stage">
        <p className="eyebrow cr__eyebrow">{t(c.eyebrow)}</p>
        <div className="cr__row">
          <Portrait side="l" src={c.groomPhoto} alt={lang === "hi" ? `${d.groom.hindiName} ${t(d.groom.lastName)}` : d.groom.fullName} caption={c.groomCaption} />
          <Portrait side="r" src={c.bridePhoto} alt={lang === "hi" ? `${d.bride.hindiName} ${t(d.bride.lastName)}` : d.bride.fullName} caption={c.brideCaption} />
        </div>
        <motion.div className="cr__text" initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.8, delay: 0.35, ease: EASE }}>
          <h2 id="cr-title" className="cr__names">{groom} <span>&amp;</span> {bride}</h2>
          <p className="lead">{t(c.line)}</p>
        </motion.div>
      </div>
    </section>
  );
}
