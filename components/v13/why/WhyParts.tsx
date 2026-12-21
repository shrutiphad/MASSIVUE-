"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useInView, useMotionValueEvent, useScroll, useTransform } from "framer-motion";
import { Briefcase, Layers, GraduationCap, Trophy, BadgeCheck } from "lucide-react";
import { Rise, CountUp, useArmed } from "../motion";

/* /why-massivue building blocks. Everything renders fully visible without JS or with reduced motion;
   motion is only added once useArmed() is true. */

/* 2 · Numbers on the team photo under a navy veil; photo settles from a slight zoom */
export function WhyNums({ items }: { items: { value: string; label: string }[] }) {
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.05, 1]);
  return (
    <section className="why-nums" ref={ref} aria-label="MASSIVUE in numbers">
      <motion.img className="why-photo" src="/img/v13-team.jpg" alt="" aria-hidden="true" style={armed ? { scale } : undefined} />
      <span className="why-veil" aria-hidden="true" />
      <div className="wrap">
        <dl className="ent-nums why-dl">
          {items.map((s, i) => (
            <Rise key={s.label} className="ent-num" delay={0.07 * i}>
              <dt>{s.label}</dt>
              <dd>{/^[\d,]+\D*$/.test(s.value) ? <CountUp value={s.value} /> : s.value}</dd>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  );
}

/* 3 · Consulting → Frameworks → Academy: the line fills as you scroll, each step rises as the line reaches it */
const FLOW = [
  { title: "Consulting", line: "Our consultants run AI and ESG work with banks, insurers, energy firms and manufacturers.", Icon: Briefcase },
  { title: "Frameworks", line: "What works becomes our own methods: Protum™ for AI, SustainAgility™ for sustainability.", Icon: Layers },
  { title: "Academy", line: "Those methods become short, practical courses, taught by the people who use them.", Icon: GraduationCap },
];
export function WhyFlow({ heading }: { heading: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 85%"] });
  const fill = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const [on, setOn] = useState(0);
  useMotionValueEvent(fill, "change", (v) => setOn(v >= 0.98 ? 3 : v >= 0.48 ? 2 : v > 0.01 ? 1 : 0));
  useEffect(() => { setOn(fill.get() >= 0.98 ? 3 : fill.get() >= 0.48 ? 2 : fill.get() > 0.01 ? 1 : 0); }, [fill]);
  return (
    <section className={`why-flow${armed ? " is-armed" : ""}`} ref={ref} aria-labelledby="why-flow-h">
      <div className="wrap">
        <Rise as="header"><h2 id="why-flow-h">{heading}</h2></Rise>
        <div className="why-track">
          <span className="why-rail" aria-hidden="true">
            <motion.i className="x" style={armed ? { scaleX: fill } : undefined} />
            <motion.i className="y" style={armed ? { scaleY: fill } : undefined} />
          </span>
          <ol className="why-steps">
            {FLOW.map(({ title, line, Icon }, i) => (
              <li key={title} className={`why-step${!armed || i < on ? " is-on" : ""}`}>
                <span className="why-node" aria-hidden="true" />
                <div className="why-step-card">
                  <span className="why-step-i" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                  <h3>{title}</h3>
                  <p>{line}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

/* 4 · Award tiles: rise in, then a gold shine sweeps each tile once */
export function AwardTiles({ items }: { items: { title: string; body: string; kind: "award" | "check" }[] }) {
  const ref = useRef<HTMLUListElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const armed = useArmed();
  return (
    <ul ref={ref} className={`why-awards${armed && seen ? " is-in" : ""}`}>
      {items.map((a, i) => (
        <Rise as="li" key={a.title} delay={0.08 * i} className="why-award" style={{ ["--k" as string]: i }}>
          <span className="why-award-i" data-kind={a.kind} aria-hidden="true">
            {a.kind === "award" ? <Trophy size={22} strokeWidth={1.8} /> : <BadgeCheck size={22} strokeWidth={1.8} />}
          </span>
          <h3>{a.title}</h3>
          <p>{a.body}</p>
        </Rise>
      ))}
    </ul>
  );
}

/* 5 · Results: grid on laptop; on phones a swipe row with dots that follow the scroll */
export function ResultsRow({ items }: { items: { tag: string; tone: string; n: string; line: string }[] }) {
  const row = useRef<HTMLUListElement | null>(null);
  const [cur, setCur] = useState(0);
  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const f = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + 12;
      setCur(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener("scroll", f, { passive: true });
    return () => el.removeEventListener("scroll", f);
  }, [items.length]);
  return (
    <>
      <ul className="why-results" ref={row}>
        {items.map((r, i) => (
          <Rise as="li" key={r.tag + r.n} delay={0.06 * i} className="why-result">
            <span className="why-pill" data-tone={r.tone}>{r.tag}</span>
            <b className="why-fig"><CountUp value={r.n} /></b>
            <p>{r.line}</p>
          </Rise>
        ))}
      </ul>
      <div className="why-dots" aria-hidden="true">
        {items.map((r, i) => <i key={r.tag + r.n} className={i === cur ? "on" : ""} />)}
      </div>
    </>
  );
}
