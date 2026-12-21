"use client";
import { motion, useReducedMotion } from "framer-motion";
import { IBook, ITool, ICheck, IBadge, IArrow } from "./Icons";

const STEPS = [
  { t: "Short course", s: "One skill, about 80 min", c: "var(--blue)", I: IBook },
  { t: "Real project", s: "From your own work", c: "var(--coral)", I: ITool },
  { t: "Reviewed", s: "By our consultants", c: "var(--violet)", I: ICheck },
  { t: "Verified badge", s: "Public link, on LinkedIn", c: "var(--amber)", I: IBadge },
];
const ease = [0.22, 1, 0.36, 1];

export default function Flow() {
  const reduce = useReducedMotion();
  const v = (i) => ({
    initial: reduce ? false : { opacity: 0, y: 18, scale: 0.96 },
    whileInView: { opacity: 1, y: 0, scale: 1 },
    viewport: { once: true, margin: "0px 0px -5% 0px" },
    transition: { duration: 0.6, ease, delay: 0.25 + i * 0.28 },
  });
  return (
    <div className="flow" aria-label="How a course becomes a certification">
      <div className="fsteps">
        {STEPS.map(({ t, s, c, I }, i) => (
          <motion.div className="fs" key={t} {...v(i)}>
            <span className="no">{i + 1}</span>
            <span className="fi" style={{ background: c }}><I /></span>
            <b>{t}</b><small>{s}</small>
            <span className="arr" aria-hidden><IArrow /></span>
          </motion.div>
        ))}
      </div>
      <motion.div className="fcert" {...v(4)}>
        <span className="bdg" aria-hidden><i><IBadge /></i><i><IBadge /></i><i><IBadge /></i></span>
        <span className="eq">=</span>
        <span className="crt"><ICheck />Certification</span>
        <small>Stack 2 to 4 badges in one pathway.</small>
      </motion.div>
    </div>
  );
}
