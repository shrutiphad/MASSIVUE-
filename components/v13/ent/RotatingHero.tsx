"use client";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { TEAMS } from "../../../lib/enterprise";

/* Line 1 says what we do. Line 2 is smaller and ends in a rolling team word:
   each word has its own accent colour and a thin underline that draws in as it lands.
   The slot eases to each word's width, so there is never a gap. With reduced motion
   the word simply swaps. Screen readers get the full sentence once. */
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
    const t = setInterval(() => setI((v) => (v + 1) % TEAMS.length), 2600);
    return () => { clearInterval(t); ro.disconnect(); };
  }, []);

  const { word, color } = TEAMS[i];
  return (
    <h1>
      <span className="sr">Get your teams working better and faster with AI. Role-based AI training for sales, finance, HR, operations and leadership.</span>
      <span aria-hidden="true">
        <span className="l1">Get your teams working better and faster with AI.</span>{" "}
        <span className="ent-l2 rot-line">
          Role-based AI training for{" "}
          {widths ? (
            <span className="rot2" style={{ width: widths[i] }}>
              <AnimatePresence initial={false}>
                <motion.span key={word} className="rot2-w rot2-it" style={{ color }}
                  initial={reduce ? { opacity: 1 } : { y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { y: "-100%", opacity: 0 }}
                  transition={reduce ? { duration: 0 } : { duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
                  {word}.
                </motion.span>
              </AnimatePresence>
            </span>
          ) : (
            <span className="rot2-it" style={{ color: TEAMS[0].color }}>{TEAMS[0].word}.</span>
          )}
          <span className="rot2-meas">
            {TEAMS.map((t, k) => <span key={t.word} className="rot2-it" ref={(el) => { meas.current[k] = el; }}>{t.word}.</span>)}
          </span>
        </span>
      </span>
    </h1>
  );
}
