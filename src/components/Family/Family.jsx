import { families, familiesHeading, welcomeLists } from "../../data/invitationData";
import { useLang } from "../../i18n/LangContext";
import SectionHeading from "../common/SectionHeading";
import Reveal from "../common/Reveal";
import { GoldDivider } from "../common/Ornaments";
import "./Family.css";

// Both families and the "with warm regards" lists from the card.
export default function Family({ withHeading = true }) {
  const { t, lang } = useLang();
  return (
    <section id="family" className="section family" aria-labelledby="family-title">
      <div className="container">
        {withHeading ? <SectionHeading eyebrow={familiesHeading.eyebrow} title={familiesHeading.heading} lead={familiesHeading.lead} headingId="family-title" /> : <h2 className="sr-only" id="family-title">{t(familiesHeading.heading)}</h2>}

        <div className="fam__pair">
          {families.map((f, i) => (
            <Reveal key={f.side} className="fam" delay={i * 0.15} y={44} duration={1.1}>
              <p className="eyebrow">{t(f.side)}</p>
              <h3 className="fam__name">{lang === "hi" ? f.hindi : f.name}</h3>
              <GoldDivider className="fam__rule" />
              {f.lines.map((l) => <p key={l}>{t(l)}</p>)}
            </Reveal>
          ))}
        </div>

        {["groom", "bride"].map((side, si) => (
          <div key={side} className="fam__group">
            <p className="eyebrow fam__group-label">{t(families[si].side)}</p>
            <ul className="fam__lists">
              {welcomeLists.filter((w) => w.side === side).map((w, i) => (
                <Reveal as="li" key={w.title} className="wl" delay={(i % 3) * 0.1} y={30}>
                  <h3 lang={lang}>{lang === "hi" ? w.title : w.english}</h3>
                  <ul lang={lang}>{(lang === "hi" ? w.names : w.namesEn).map((n) => <li key={n}>{n}</li>)}</ul>
                </Reveal>
              ))}
            </ul>
          </div>
        ))}

      </div>
    </section>
  );
}
