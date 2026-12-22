"use client";
import { Fragment, useRef, useState } from "react";
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from "framer-motion";
import { useArmed, useMedia } from "./motion";
import { GAPS } from "../../lib/gaps";

/* Each word enters just after the one before it */
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return <>{text.split(" ").map((w, i) => <Fragment key={i}>{i > 0 && " "}<span className="gap-w" style={{ ["--w" as string]: from + i }}>{w}</span></Fragment>)}</>;
}

/* Three statements, one at a time, while the section is pinned: the gap, why now, why us.
   The line underneath tells the same story: its gap widens, MASSIVUE Academy closes it.
   Statements change on scroll position but play on their own clock, so a stop always shows a finished one.
   No JS, reduced motion or a very short screen: the three statements simply stand under each other. */
export default function GapSection({ set }: { set: "ent" | "uni" }) {
  const g = GAPS[set];
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const tall = useMedia("(min-height: 480px)");
  const live = armed && tall;
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(v < 0.32 ? 0 : v < 0.66 ? 1 : 2));
  const p = useSpring(scrollYProgress, { stiffness: 90, damping: 24, restDelta: 0.0005 });
  const left = useTransform(p, [0, 0.2], ["-7%", "-36%"]);
  const right = useTransform(p, [0, 0.2], ["7%", "36%"]);
  const fill = useTransform(p, [0.34, 0.58], [0, 1]);
  return (
    <section ref={ref} className={`gap-sec${live ? " is-live" : ""}`} data-step={live ? step : undefined} aria-label="The gap, and how we close it">
      <div className="gap-pin"><span className="gap-wash" aria-hidden="true" /><div className="wrap">
        <div className="gap-say">
          {g.beats.map(({ say, turn }, i) => (
            <div key={say} className={`gap-beat${i === step ? " is-on" : i < step ? " is-past" : ""}`}>
              <h2><span><Words text={say} /></span> <span className="gap-turn"><Words text={turn} from={say.split(" ").length} /></span></h2>
            </div>
          ))}
        </div>
        <div className="gap-line" aria-hidden="true">
          <span className={`gap-mid${step > 0 ? " is-on" : ""}`}>MASSIVUE Academy</span>
          <div className="gap-track">
            <motion.span className="gap-fill" style={{ scaleX: fill }} />
            <motion.span className="gap-half l" style={{ x: left }} />
            <motion.span className="gap-half r" style={{ x: right }} />
          </div>
          <div className="gap-ends"><span>{g.from}</span><span>{g.to}</span></div>
        </div>
      </div></div>
    </section>
  );
}
