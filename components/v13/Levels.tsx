"use client";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useMotionValue, useMotionValueEvent, useScroll, useSpring, useTransform, type MotionValue } from "framer-motion";
import { TrendingUp, BookOpen } from "lucide-react";
import { useArmed, useMedia } from "./motion";
import { LEVELS, type Level } from "../../lib/home";

/* The four pathway stages as floating cards that rise to the right, joined by a dotted trail.
   The section pins while you scroll; a walking figure carries a briefcase up the trail,
   and each card appears as the figure reaches it. Scroll back and it walks back down.
   Without JS, with reduced motion or on very short screens, all four cards simply show. */
const SPRING = { stiffness: 38, damping: 18, mass: 1, restDelta: 0.0005 };   // soft: the walker lags gently behind the scroll
const ARRIVE = [0.02, 0.34, 0.63, 0.92];       // progress at which the figure stands on each node
const PIN = "(min-width: 960px) and (min-height: 640px), (max-width: 959px) and (min-height: 600px)";
type Pt = { x: number; y: number };

const easeIO = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function useSeg(p: MotionValue<number>, a: number, b: number, from: number, to: number) {
  const x = Math.max(0.0001, a), y = Math.min(0.9999, Math.max(x + 0.0001, b));
  return useTransform(p, [0, x, y, 1], [from, from, to, to]);
}
function useCard(p: MotionValue<number>, i: number) {
  const a = i === 0 ? 0 : ARRIVE[i] - 0.15, b = i === 0 ? 0 : ARRIVE[i] - 0.03;
  const show = useSeg(p, a, b, i === 0 ? 1 : 0, 1);
  return {
    opacity: show,
    y: useTransform(show, [0, 1], [34, 0]),
    scale: useTransform(show, [0, 1], [0.95, 1]),
    filter: useTransform(show, (v) => `blur(${(1 - v) * 8}px)`),
  };
}

type Props = { heading?: ReactNode; sub?: ReactNode; levels?: Level[]; after?: ReactNode; className?: string };

export default function Levels({
  heading = <>AI learning that fits your work, <span className="soft">wherever you are in your career.</span></>,
  sub = null, levels = LEVELS, after = null, className = "" }: Props) {
  const sec = useRef<HTMLElement | null>(null);
  const stage = useRef<HTMLDivElement | null>(null);
  const cards = useRef<(HTMLLIElement | null)[]>([]);
  const armed = useArmed();
  const pin = useMedia(PIN);
  const desk = useMedia("(min-width: 960px)");
  const live = armed && pin;

  const { scrollYProgress } = useScroll({ target: sec, offset: ["start start", "end end"] });
  const p = useSpring(scrollYProgress, SPRING);
  const anim = [useCard(p, 0), useCard(p, 1), useCard(p, 2), useCard(p, 3)];

  const [nodes, setNodes] = useState<Pt[]>([]);
  const [size, setSize] = useState({ w: 0, h: 0 });
  const [reached, setReached] = useState(1);
  const pts = useRef<Pt[]>([]);
  const cum = useRef<number[]>([0, 0, 0, 0]);

  /* figure: position, walked share of the trail, and limbs */
  const fx = useMotionValue(0), fy = useMotionValue(0), walked = useMotionValue(0);
  const legA = useMotionValue(0), bob = useMotionValue(0);
  const l1x = useTransform(legA, (a) => 14 + Math.sin(a) * 13), l1y = useTransform(legA, (a) => 24 + Math.cos(a) * 13);
  const l2x = useTransform(legA, (a) => 14 - Math.sin(a) * 13), l2y = useTransform(legA, (a) => 24 + Math.cos(a) * 13);
  const armx = useTransform(legA, (a) => 15 - Math.sin(a) * 9), army = useTransform(legA, (a) => 14 + Math.cos(a) * 9);

  const place = useCallback((v: number) => {
    const P = pts.current;
    if (P.length < 4) return;
    let pos = P[0], dist = 0, walking = false;
    for (let k = 1; k < 4; k++) {
      const a = ARRIVE[k - 1] + 0.05, b = ARRIVE[k];
      if (v < a) { pos = P[k - 1]; dist = cum.current[k - 1]; break; }
      if (v < b) {
        const t = easeIO((v - a) / (b - a));
        pos = { x: P[k - 1].x + (P[k].x - P[k - 1].x) * t, y: P[k - 1].y + (P[k].y - P[k - 1].y) * t };
        dist = cum.current[k - 1] + (cum.current[k] - cum.current[k - 1]) * t;
        walking = t > 0.02 && t < 0.98;
        break;
      }
      pos = P[k]; dist = cum.current[k];
    }
    const phase = dist / 15;                            // longer, calmer strides
    fx.set(pos.x); fy.set(pos.y);
    walked.set(cum.current[3] ? dist / cum.current[3] : 0);
    legA.set(walking ? Math.sin(phase) * 0.42 : 0);
    bob.set(walking ? -Math.abs(Math.sin(phase)) * 1.2 : 0);
    setReached(ARRIVE.filter((x) => v >= x - 0.03).length || 1);
  }, [fx, fy, walked, legA, bob]);

  /* offsets ignore transforms, so the trail sits where each card lands */
  const measure = useCallback(() => {
    const st = stage.current;
    if (!st) return;
    const P = cards.current.map((el) => desk
      ? { x: el!.offsetLeft + 30, y: el!.offsetTop - 26 }
      : { x: el!.offsetLeft - 20, y: el!.offsetTop + 34 });
    let s = 0;
    cum.current = P.map((q, i) => (i === 0 ? 0 : (s += Math.hypot(q.x - P[i - 1].x, q.y - P[i - 1].y))));
    pts.current = P;
    setNodes(P);
    setSize({ w: st.offsetWidth, h: st.offsetHeight });
    place(p.get());
  }, [desk, p, place]);

  useEffect(() => {
    if (!live) return;
    measure();
    const ro = new ResizeObserver(measure);
    if (stage.current) ro.observe(stage.current);
    return () => ro.disconnect();
  }, [live, measure]);
  useMotionValueEvent(p, "change", (v) => { if (live) place(v); });

  const d = nodes.map((q, i) => `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`).join(" ");
  const ready = live && nodes.length === 4;

  return (
    <section ref={sec} className={`v13-climb${live ? " is-live" : ""}${className ? " " + className : ""}`} aria-labelledby="v13-climb-h">
      {live && !desk && <div className="v13-cstops" aria-hidden="true"><i /><i /><i /><i /></div>}
      <div className="v13-climb-pin"><div className="wrap v13-climb-inner">
        <h2 id="v13-climb-h">{heading}</h2>
        {sub && <p className="v13-climb-sub">{sub}</p>}
        <div className="v13-climb-stage" ref={stage}>
          {ready && (
            <svg className="v13-trail" width={size.w} height={size.h} aria-hidden="true">
              <path d={d} className="v13-trail-dots" />
              <motion.path d={d} className="v13-trail-done" style={{ pathLength: walked }} />
            </svg>
          )}
          {ready && nodes.map((q, i) => (
            <span key={i} aria-hidden="true" className={`v13-tnode${i < reached ? " is-on" : ""}`} style={{ left: q.x, top: q.y }}>{i + 1}</span>
          ))}
          <ol className="v13-climb-cards">
            {levels.map((l, i) => (
              <motion.li key={l.name} ref={(el) => { cards.current[i] = el; }}
                className={`v13-lcard${live && i === reached - 1 ? " is-here" : ""}`}
                style={{ ["--i" as string]: i, ...(live ? anim[i] : {}) }}>
                <h3>{!ready && <span className="v13-lcard-dot" aria-hidden="true">{l.n}</span>}{l.name}{l.year && <span className="v13-lcard-yr"><span className="v13-lcard-sep"> · </span>{l.year}</span>}</h3>
                <p>{l.does}</p>
                {l.course && (
                  <a className="v13-lcard-course" href={l.course.url} target="_blank" rel="noopener">
                    <BookOpen size={16} strokeWidth={1.9} aria-hidden="true" /><span>{l.course.name}</span>
                  </a>
                )}
              </motion.li>
            ))}
          </ol>
          {ready && (
            <motion.div className={`v13-walker${reached >= 4 ? " is-top" : ""}`} aria-hidden="true" style={{ x: fx, y: fy }}>
              <span className="v13-walker-shadow" />
              <motion.svg viewBox="0 0 30 40" className="v13-walker-fig" style={{ y: bob }}>
                <motion.line x1="14" y1="24" x2={l2x} y2={l2y} className="leg back" />
                <motion.line x1="15" y1="14" x2={armx} y2={army} className="arm back" />
                <line x1="15" y1="12" x2="14" y2="24" className="torso" />
                <motion.line x1="14" y1="24" x2={l1x} y2={l1y} className="leg" />
                <line x1="15" y1="14" x2="20" y2="21" className="arm" />
                <rect x="17.5" y="20.5" width="9" height="7" rx="1.6" className="case" />
                <circle cx="15.5" cy="6" r="4.4" className="head" />
              </motion.svg>
              <span className="v13-walker-up"><TrendingUp size={13} strokeWidth={2.6} /></span>
            </motion.div>
          )}
        </div>
        {after && <div className="v13-climb-after">{after}</div>}
      </div></div>
    </section>
  );
}
