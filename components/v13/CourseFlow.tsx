"use client";
import { useRef, useState } from "react";
import { motion, useScroll, useTransform, useMotionValueEvent, type MotionValue } from "framer-motion";
import { BadgeCheck } from "lucide-react";
import { STEPS } from "../../lib/home";
import { useArmed, useMedia } from "./motion";

/* Desktop: the section is tall and its inner frame is sticky (pure CSS), so the page
   scrolls natively while each step arrives in turn. Mobile: a vertical list whose rail
   fills as it passes. Without JS, or with reduced motion, the whole flow is shown. */
const DESK = "(min-width: 960px) and (prefers-reduced-motion: no-preference)";
const T_DESK = [0, 0.24, 0.48, 0.72];      // section progress at which each step lands
const T_MOB = [0, 1 / 3, 2 / 3, 1];         // list progress at which each step lands
const WIN = 0.13;                            // how long a step takes to rise in

/* Scroll-linked keyframes must stay inside 0..1; the first step is simply there from the start */
function useStep(p: MotionValue<number>, t: number) {
  /* keyframes span the full 0..1 so a landed step holds its place for the rest of the scroll */
  const first = t <= 0;
  const a = Math.max(0.0001, t - WIN), b = Math.min(0.9999, Math.max(a + 0.0001, t));
  const range = first ? [0, 1] : [0, a, b, 1];
  return {
    opacity: useTransform(p, range, first ? [1, 1] : [0, 0, 1, 1]),
    y: useTransform(p, range, first ? [0, 0] : [28, 28, 0, 0]),
  };
}

export default function CourseFlow() {
  const sec = useRef<HTMLElement | null>(null);
  const list = useRef<HTMLOListElement | null>(null);
  const armed = useArmed();
  const desk = useMedia(DESK);
  const T = desk ? T_DESK : T_MOB;

  const { scrollYProgress: secP } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const { scrollYProgress: listP } = useScroll({ target: list, offset: ["start 78%", "end 58%"] });

  const deskSteps = [useStep(secP, T_DESK[0]), useStep(secP, T_DESK[1]), useStep(secP, T_DESK[2]), useStep(secP, T_DESK[3])];
  const mobSteps = [useStep(listP, T_MOB[0]), useStep(listP, T_MOB[1]), useStep(listP, T_MOB[2]), useStep(listP, T_MOB[3])];
  const railX = useTransform(secP, [0, T_DESK[3], 1], [0, 1, 1]);
  const railY = useTransform(listP, [0, 1], [0, 1]);

  const [active, setActive] = useState(0);
  const track = (v: number) => {
    let a = 0;
    T.forEach((t, i) => { if (v >= t - 0.02) a = i; });
    setActive(a);
  };
  useMotionValueEvent(secP, "change", (v) => desk && track(v));
  useMotionValueEvent(listP, "change", (v) => !desk && track(v));

  const live = armed;                       // animate only when JS runs and motion is allowed
  const current = live ? active : STEPS.length - 1;
  const steps = desk ? deskSteps : mobSteps;

  return (
    <section className="v13-flow" ref={sec} aria-labelledby="v13-flow-h">
      <div className="v13-flow-pin"><div className="wrap">
        <h2 id="v13-flow-h">From one course <span className="soft">to a certification.</span></h2>

        <div className="v13-track">
        <span className="v13-rail" aria-hidden="true">
          <motion.i className="x" style={{ scaleX: live ? railX : 1 }} />
          <motion.i className="y" style={{ scaleY: live ? railY : 1 }} />
        </span>
        <ol className="v13-steps" ref={list}>
          {STEPS.map(({ title, line, detail, Icon }, i) => {
            const state = i < current ? "done" : i === current ? "on" : "next";
            return (
              <motion.li key={title} className="v13-step" data-state={state}
                style={live ? { opacity: steps[i].opacity, y: steps[i].y } : undefined}
                aria-current={live && i === current ? "step" : undefined}>
                <span className="v13-node" aria-hidden="true">
                  <Icon size={22} strokeWidth={1.75} />
                </span>
                <div className="v13-step-body">
                  <span className="v13-step-n" aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p className="v13-step-line">{line}</p>
                  <p className="v13-step-detail">{detail}</p>
                  {i === STEPS.length - 1 && (
                    <span className="v13-stack" aria-hidden="true">
                      <i><BadgeCheck size={14} strokeWidth={2} /></i>
                      <i><BadgeCheck size={14} strokeWidth={2} /></i>
                      <i><BadgeCheck size={14} strokeWidth={2} /></i>
                    </span>
                  )}
                </div>
              </motion.li>
            );
          })}
        </ol>
        </div>
      </div></div>
    </section>
  );
}
