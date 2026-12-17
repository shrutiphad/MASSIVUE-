"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { IBook, ITool, IBadge, ICheck } from "./Icons";

const STEPS = [
  { t: "Short course", s: "One skill at a time", c: "#2F8559", I: IBook },
  { t: "Capstone project", s: "Built on your own work", c: "#1F6FA8", I: ITool },
  { t: "Verified badge", s: "Reviewed and shareable", c: "#C2811F", I: IBadge },
  { t: "Certification", s: "Stack 2 to 4 badges", c: "#0E2A47", I: ICheck },
];

export default function StackStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 80%", "end 60%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="story"><div className="wrap" ref={ref}>
      <motion.h2 initial={reduce ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        From one course <span className="soft">to a certification.</span>
      </motion.h2>
      <div className="track">
        <div className="line"><motion.i className="h" style={{ scaleX: fill }} /><motion.i className="v" style={{ scaleY: fill }} /></div>
        {STEPS.map(({ t, s, c, I }, i) => (
          <motion.div className="stp" key={t}
            initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "0px 0px -10% 0px" }} transition={{ duration: 0.6, delay: i * 0.15 }}>
            <span className="sic" style={{ background: c }}><I /></span>
            <span className="sn">0{i + 1}</span>
            <b>{t}</b><small>{s}</small>
          </motion.div>
        ))}
      </div>
    </div></section>
  );
}
