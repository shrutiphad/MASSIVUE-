"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TEAMS } from "../../../lib/enterprise";

/* Same two-line hero as the main page. The last word of the italic line is the team:
   one word at a time, the old one slides up and out as the new one slides in.
   Its slot eases to each word's width, so there is never a gap. Screen readers get the full line once. */
export default function RotatingHero() {
  const [i, setI] = useState(0);
  const [widths, setWidths] = useState<number[] | null>(null);
  const meas = useRef<(HTMLSpanElement | null)[]>([]);
  const reduce = useReducedMotion();

  useEffect(() => {
    const read = () => setWidths(meas.current.map((el) => (el ? el.getBoundingClientRect().width : 0)));
    read();
    document.fonts?.ready.then(read);
    const ro = new ResizeObserver(read);
    meas.current.forEach((el) => el && ro.observe(el));
    const t = setInterval(() => setI((v) => (v + 1) % TEAMS.length), 2400);
    return () => { clearInterval(t); ro.disconnect(); };
  }, []);

  const word = TEAMS[i];
  return (
    <h1>
      <span className="sr">Your teams have AI tools. Make them work better and faster across sales, finance, HR and operations.</span>
      <span aria-hidden="true">
        <span className="l1">Your teams have AI tools.</span>{" "}
        <span className="ent-l2 rot-line">
          Make them work better and faster across{" "}
          {widths ? (
            <span className="rot2" style={{ width: widths[i] }}>
              <AnimatePresence initial={false}>
                <motion.span key={word} className="rot2-w rot2-it"
                  initial={reduce ? { opacity: 0 } : { y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={reduce ? { opacity: 0 } : { y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  {word}.
                </motion.span>
              </AnimatePresence>
            </span>
          ) : (
            <span className="rot2-it">{TEAMS[0]}.</span>
          )}
          <span className="rot2-meas">
            {TEAMS.map((w, k) => <span key={w} className="rot2-it" ref={(el) => { meas.current[k] = el; }}>{w}.</span>)}
          </span>
        </span>
      </span>
    </h1>
  );
}
