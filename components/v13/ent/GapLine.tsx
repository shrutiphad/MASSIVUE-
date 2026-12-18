"use client";
import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useArmed } from "../motion";
import { BrowseBtn } from "../../ui";
import { GAP_SETUP, GAP_LINE } from "../../../lib/enterprise";

/* The setup line is there from the start; the answer lights up word by word as you scroll,
   then the catalogue button.
   Without JS or with reduced motion the full line and button simply show. */
const WORDS = GAP_LINE.split(" ");
const END = 0.78;

function Word({ p, i, w }: { p: MotionValue<number>; i: number; w: string }) {
  const a = 0.04 + (i / WORDS.length) * (END - 0.04), b = a + (END - 0.04) / WORDS.length * 1.6;
  const o = useTransform(p, [0, a, Math.min(b, 0.9999), 1], [0.1, 0.1, 1, 1]);
  return <><motion.span style={{ opacity: o }}>{w}</motion.span>{" "}</>;
}

export default function GapLine() {
  const sec = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 26, mass: 0.6, restDelta: 0.0005 });
  const btn = useTransform(p, [0, END, 0.9, 1], [0, 0, 1, 1]);
  const btnY = useTransform(btn, [0, 1], [18, 0]);
  return (
    <section ref={sec} className={`ent-gap${armed ? " is-live" : ""}`} aria-label="The gap we close">
      <div className="ent-gap-pin"><div className="wrap">
        <p className="ent-gap-setup">{GAP_SETUP}</p>
        <p className="ent-gap-line">
          {armed ? WORDS.map((w, i) => <Word key={i} p={p} i={i} w={w} />) : GAP_LINE}
        </p>
        <motion.div className="ent-gap-cta v13-pulse" style={armed ? { opacity: btn, y: btnY } : undefined}>
          <BrowseBtn />
        </motion.div>
      </div></div>
    </section>
  );
}
