"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { IBook, ITool, IBadge, ICheck } from "./Icons";

const STEPS = [
  { t: "Short course", s: "Pick one skill. Learn it in about 80 minutes, at your own pace.", c: "#2F8559", I: IBook },
  { t: "Capstone project", s: "Apply what you learned to a real task from your own work.", c: "#1F6FA8", I: ITool },
  { t: "Verified badge", s: "Our team reviews your project. Pass, and you get a badge with a public link for LinkedIn.", c: "#C2811F", I: IBadge },
  { t: "Certification", s: "Stack 2 to 4 badges at one level into a full certification.", c: "#0E2A47", I: ICheck },
];

/* Zigzag flowchart: steps alternate left and right along a centre line that fills as you scroll */
export default function StackStory() {
  const ref = useRef(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const fill = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <section className="zz-sec" id="how"><div className="wrap">
      <motion.h2 className="zz-h" initial={reduce ? false : { opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7 }}>
        From one course <span className="soft">to a certification.</span>
      </motion.h2>
      <div className="zz" ref={ref}>
        <div className="zz-line"><motion.i style={{ scaleY: fill }} /></div>
        {STEPS.map(({ t, s, c, I }, i) => (
          <div className={`zz-row ${i % 2 ? "r" : "l"}`} key={t}>
            <span className="zz-node" style={{ background: c }}><I /></span>
            <motion.div className="zz-card"
              initial={reduce ? false : { opacity: 0, x: i % 2 ? 60 : -60, scale: 0.96 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ type: "spring", stiffness: 120, damping: 18 }}>
              <span className="zz-n" style={{ color: c }}>Step {i + 1}</span>
              <h3>{t}</h3>
              <p>{s}</p>
            </motion.div>
          </div>
        ))}
      </div>
    </div></section>
  );
}
