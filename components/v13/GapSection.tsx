"use client";
import { Fragment, useRef, useState, type CSSProperties } from "react";
import { useMotionValueEvent, useScroll, useSpring } from "framer-motion";
import { useArmed, useMedia } from "./motion";
import GapThreads from "./GapThreads";
import { GAPS } from "../../lib/gaps";

/* Fixed "random" offsets, so server and browser agree: where a word flies in from in statement 1 */
const rnd = (n: number) => { const s = Math.sin(n * 91.7 + 3.1) * 43758.5453; return s - Math.floor(s); };
function Words({ text, from = 0 }: { text: string; from?: number }) {
  return <>{text.split(" ").map((w, i) => {
    const n = from + i;
    const v = { "--w": n, "--x": `${Math.round(rnd(n) * 180 - 90)}px`, "--y": `${Math.round(rnd(n + 40) * 170 - 70)}px`, "--r": `${Math.round(rnd(n + 80) * 44 - 22)}deg` } as CSSProperties;
    return <Fragment key={i}>{i > 0 && " "}<span className="gap-w" style={v}>{w}</span></Fragment>;
  })}</>;
}

/* Three statements while the section is pinned: the gap, why now, why us.
   Behind them a field of threads says the same thing: tangled, pulled into order, running as one stream on navy.
   Statements change on scroll position but play on their own clock, so a stop always shows a finished one.
   No JS, reduced motion or a very short screen: the three statements simply stand under each other. */
export default function GapSection({ set }: { set: "ent" | "uni" }) {
  const g = GAPS[set];
  const ref = useRef<HTMLElement | null>(null);
  const knot = useRef<HTMLSpanElement | null>(null);
  const armed = useArmed();
  const tall = useMedia("(min-height: 480px)");
  const live = armed && tall;
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setStep(v < 0.3 ? 0 : v < 0.64 ? 1 : 2));
  const p = useSpring(scrollYProgress, { stiffness: 80, damping: 24, restDelta: 0.0005 });
  return (
    <section ref={ref} className={`gap-sec${live ? " is-live" : ""}`} data-set={set} data-step={live ? step : undefined} aria-label="The gap, and how we close it">
      <div className="gap-pin">
        {live && <>
          <span className="gap-wash" aria-hidden="true" />
          <GapThreads progress={p} step={step} knot={knot} reach={g.reach} />
          <span className="gap-knot" ref={knot} aria-hidden="true"><i>MASSIVUE Academy</i></span>
          <span className="gap-end l" aria-hidden="true">{g.from}</span>
          <span className="gap-end r" aria-hidden="true">{g.to}</span>
        </>}
        <div className="wrap gap-say">
          {g.beats.map(({ say, turn }, i) => (
            <div key={say} className={`gap-beat b${i}${i === step ? " is-on" : i < step ? " is-past" : ""}`}>
              <h2><span><Words text={say} /></span> <span className="gap-turn"><Words text={turn} from={say.split(" ").length} /></span></h2>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
