"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, useMotionValueEvent, type MotionValue } from "framer-motion";
import { BadgeCheck, Award, Check } from "lucide-react";
import { STEPS as HOME_STEPS } from "../../lib/home";
import { ENT_STEPS } from "../../lib/enterprise";
import { UNI_STEPS } from "../../lib/university";
import { useArmed, useMedia } from "./motion";

/* Desktop: the section is tall and its inner frame is sticky (pure CSS), so the page
   scrolls natively while each step arrives in turn. Phone: the section fills the screen and
   holds still; one swipe moves the highlight one card on (snap stops, see .v13-stops in v13.css).
   Very short phones: a plain list whose line fills as it passes. Scroll progress runs through a soft spring so everything glides.
   Without JS, or with reduced motion, the whole flow is shown at once. */
const DESK = "(min-width: 960px) and (prefers-reduced-motion: no-preference)";
const PHONE_PIN = "(max-width: 959px) and (min-height: 540px)";
const T_DESK = [0, 0.24, 0.48, 0.72];      // section progress at which each step lands
const T_MOB = [0, 1 / 3, 2 / 3, 1];         // list progress at which each step lands
const WIN = 0.16;                            // how long a step takes to arrive
const SPRING = { stiffness: 90, damping: 26, mass: 0.6, restDelta: 0.0005 };

/* Each step rises, sharpens and grows to full size, then holds */
function useStep(p: MotionValue<number>, t: number) {
  const first = t <= 0;
  const a = Math.max(0.0001, t - WIN), b = Math.min(0.9999, Math.max(a + 0.0001, t));
  const range = first ? [0, 1] : [0, a, b, 1];
  const k = (from: number, to: number) => (first ? [to, to] : [from, from, to, to]);
  return {
    opacity: useTransform(p, range, k(0, 1)),
    y: useTransform(p, range, k(40, 0)),
    scale: useTransform(p, range, k(0.94, 1)),
    filter: useTransform(p, range, first ? ["blur(0px)", "blur(0px)"] : ["blur(10px)", "blur(10px)", "blur(0px)", "blur(0px)"]),
  };
}

type Props = { set?: "home" | "ent" | "uni"; heading?: ReactNode; id?: string; stack?: boolean; after?: ReactNode };

export default function CourseFlow({ set = "home", id = "v13-flow-h", stack = true,
  heading = <>From one course <span className="soft">to a certification.</span></>, after = null }: Props) {
  const STEPS = set === "ent" ? ENT_STEPS : set === "uni" ? UNI_STEPS : HOME_STEPS;
  const sec = useRef<HTMLElement | null>(null);
  const list = useRef<HTMLOListElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  /* phone: end the vertical line at the last step's icon */
  useEffect(() => {
    const tr = trackRef.current, ol = list.current;
    if (!tr || !ol) return;
    const fit = () => {
      const last = ol.lastElementChild as HTMLElement | null;
      if (!last) return;
      const top = last.offsetTop + (last.offsetParent === tr ? 0 : ol.offsetTop);
      tr.style.setProperty("--rail-b", `${Math.max(26, tr.offsetHeight - top - 29)}px`);
    };
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(tr);
    return () => ro.disconnect();
  }, []);
  const armed = useArmed();
  const desk = useMedia(DESK);
  const phonePin = useMedia(PHONE_PIN);
  const stepped = armed && phonePin;         // phone: pinned, one card per swipe
  const T = desk ? T_DESK : T_MOB;

  const { scrollYProgress: secRaw } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const { scrollYProgress: listRaw } = useScroll({ target: list, offset: ["start 78%", "end 58%"] });
  /* Phones: compact cards, so all four have arrived by the time the list is fully on screen */
  const { scrollYProgress: listHome } = useScroll({ target: list, offset: ["start 88%", "end 100%"] });
  const secP = useSpring(secRaw, SPRING);
  const listP = useSpring(listHome, SPRING);
  const { scrollYProgress: stepRaw } = useScroll({ target: sec, offset: ["start 69px", "end end"] });
  const stepP = useSpring(stepRaw, SPRING);

  const deskSteps = [useStep(secP, T_DESK[0]), useStep(secP, T_DESK[1]), useStep(secP, T_DESK[2]), useStep(secP, T_DESK[3])];
  const mobSteps = [useStep(listP, T_MOB[0]), useStep(listP, T_MOB[1]), useStep(listP, T_MOB[2]), useStep(listP, T_MOB[3])];

  /* line fill, the travelling light at its tip, and the glow behind the active step */
  const railX = useTransform(secP, [0, T_DESK[3], 1], [0, 1, 1]);
  const railList = useTransform(listP, [0, 1], [0, 1]);
  const railStep = useTransform(stepP, [0, 0.95], [0, 1]);
  const railY = stepped ? railStep : railList;
  const glowX = useTransform(railX, (v) => `${12.5 + v * 75}%`);
  const glowY = useTransform(railY, (v) => `${6 + v * 88}%`);

  const [active, setActive] = useState(0);
  const track = (v: number) => {
    let a = 0;
    T.forEach((t, i) => { if (v >= t - 0.03) a = i; });
    setActive((prev) => (prev === a ? prev : a));
  };
  useMotionValueEvent(secP, "change", (v) => desk && track(v));
  useMotionValueEvent(listP, "change", (v) => !desk && !stepped && track(v));
  /* the highlight changes halfway between two cards, then plays on its own clock */
  useMotionValueEvent(stepRaw, "change", (v) => stepped && setActive(v < 0.16 ? 0 : v < 0.48 ? 1 : v < 0.8 ? 2 : 3));

  const live = armed;                       // animate only when JS runs and motion is allowed
  const current = live ? active : STEPS.length - 1;
  const steps = desk ? deskSteps : mobSteps;

  return (
    <section className={`v13-flow${live ? " is-live" : ""}${stepped ? " is-stepped" : ""}`} data-set={set} ref={sec} aria-labelledby={id}>
      {stepped && <span className="v13-stops" aria-hidden="true"><i /><i /><i /><i /></span>}
      <div className="v13-flow-pin"><div className="wrap">
        <h2 id={id}>{heading}</h2>

        <div className="v13-track" ref={trackRef}>
          {live && (
            <motion.span className="v13-glow" aria-hidden="true"
              style={desk ? { left: glowX, top: "45%" } : { left: "7px", top: glowY }} />
          )}
          <span className="v13-rail" aria-hidden="true">
            <motion.i className="x" style={{ scaleX: live ? railX : 1 }} />
            <motion.i className="y" style={{ scaleY: live ? railY : 1 }} />
          </span>
          <ol className="v13-steps" ref={list}>
            {STEPS.map(({ title, line, Icon }, i) => {
              const state = i < current ? "done" : i === current ? "on" : "next";
              const s = steps[i];
              return (
                <motion.li key={title} className="v13-step" data-state={state}
                  style={stepped ? { opacity: 1, y: 0, scale: 1, filter: "none" } : live ? { opacity: s.opacity, y: s.y, scale: s.scale, filter: s.filter } : undefined}
                  aria-current={live && i === current ? "step" : undefined}>
                  <span className="v13-node" aria-hidden="true" />
                  <div className="v13-step-body">
                    <div className="v13-step-top" aria-hidden="true">
                      <span className="v13-step-i"><Icon size={19} strokeWidth={1.8} /></span>
                      <span className="v13-step-n">0{i + 1}</span>
                    </div>
                    <h3>{title}</h3>
                    <p className="v13-step-line">{line}</p>
                    {stack && i === STEPS.length - 2 && (
                      <span className="v13-one" aria-hidden="true"><BadgeCheck size={18} strokeWidth={2} /></span>
                    )}
                    {stack && i === STEPS.length - 1 && (
                      <span className="v13-merge" aria-hidden="true">
                        <i className="b1"><BadgeCheck size={14} strokeWidth={2} /></i>
                        <i className="b2"><BadgeCheck size={14} strokeWidth={2} /></i>
                        <i className="b3"><BadgeCheck size={14} strokeWidth={2} /></i>
                        <b className="seal"><Award size={20} strokeWidth={1.9} /><em className="tick"><Check size={11} strokeWidth={3.2} /></em></b>
                      </span>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
        {/* phones only: content that belongs to this screen (e.g. the university Browse button) */}
        {after && <div className="v13-flow-after only-mob">{after}</div>}
      </div></div>
    </section>
  );
}
