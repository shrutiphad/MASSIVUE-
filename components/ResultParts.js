/* Pieces both result pages use: the personal one and the one for organisations */
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { motion } from "framer-motion";
import data from "../lib/content.json";
import { COLOR, WORD } from "../lib/profile";
import { petal } from "./Bloom";

export const Petal = ({ area }) => <svg className="mini" viewBox="-44 -103 88 106" aria-hidden="true"><path d={petal(100)} fill={COLOR[area]} /></svg>;
export const rise = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

export function Said({ said }) {
  return said && <figure className="said"><figcaption>{said.q}</figcaption><blockquote>You said: “{said.a}”</blockquote>{said.why && <p><b>{said.best ? "Why that works:" : "Why it matters:"}</b> {said.why}</p>}</figure>;
}

/* The five areas: a list with a panel on laptop, a fold-out list on phone */
export function Areas({ areas, first, tip }) {
  const [open, setOpen] = useState(first);
  const shown = areas.find((a) => a.key === open) ?? areas.find((a) => a.key === first);
  return (
    <>
        <div className="skills only-desk">
          <ul>
            {areas.map((a) => (
              <li key={a.key}><button type="button" aria-pressed={shown.key === a.key} onClick={() => setOpen(a.key)}>
                <span>{a.name}</span><em>{WORD[a.band]}</em><i style={{ "--v": Math.max(0.12, a.score / a.max), "--c": COLOR[a.key] }} />
              </button></li>
            ))}
          </ul>
          <div className="skill" aria-live="polite" style={{ "--c": COLOR[shown.key] }}>
            <motion.div key={shown.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <h3>{shown.name}</h3><p>{shown.meaning}</p><div className="try"><b>{tip}</b><p>{shown.next}</p></div>
            </motion.div>
          </div>
        </div>
        <ul className="fold only-mob">
          {areas.map((a) => {
            const on = open === a.key;
            return (
              <li key={a.key}>
                <h3><button type="button" aria-expanded={on} aria-controls={`p-${a.key}`} onClick={() => setOpen(on ? null : a.key)}><span>{a.name}</span><em>{WORD[a.band]}</em><ChevronDown size={20} aria-hidden="true" /><i style={{ "--v": Math.max(0.12, a.score / a.max), "--c": COLOR[a.key] }} /></button></h3>
                <div id={`p-${a.key}`} hidden={!on}><p>{a.meaning}</p><div className="try" style={{ "--c": COLOR[a.key] }}><b>{tip}</b><p>{a.next}</p></div></div>
              </li>
            );
          })}
        </ul>
    </>
  );
}

/* Score out of 100 with the four levels under it */
export function Meter({ total, level, name, names }) {
  const li = data.levels.findIndex((l) => l.key === level.key);
  const where = ((li + (total - level.min + 0.5) / (level.max - level.min + 1)) / data.levels.length) * 100;
  return (
    <div className="meterbox">
      <p className="hundred"><b>{total}</b><span>out of 100<strong>{name}</strong></span></p>
      <div className="scale" role="img" aria-label={`${name}, level ${li + 1} of ${names.length}`}>
        <div className="scale-bar">{names.map((l, i) => <i key={l} className={i <= li ? "on" : ""} />)}<b style={{ left: `${where}%` }} /></div>
        <div className="scale-n">{names.map((l, i) => <span key={l} className={i === li ? "on" : ""}>{l}</span>)}</div>
      </div>
    </div>
  );
}
