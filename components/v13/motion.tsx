"use client";
import { useEffect, useRef, useState, type ReactNode, type CSSProperties } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

export const ease = [0.22, 1, 0.36, 1] as const;

/* True only once JS runs and the visitor has not asked for reduced motion.
   Until then everything renders fully visible, so content never depends on JS. */
export function useArmed(): boolean {
  const reduce = useReducedMotion();
  const [armed, setArmed] = useState(false);
  useEffect(() => { setArmed(!reduce); }, [reduce]);
  return armed;
}

export function useMedia(query: string): boolean {
  const [hit, setHit] = useState(false);
  useEffect(() => {
    const m = window.matchMedia(query);
    const f = () => setHit(m.matches);
    f(); m.addEventListener("change", f);
    return () => m.removeEventListener("change", f);
  }, [query]);
  return hit;
}

/* One quiet entrance: rise 16px and fade, once. Visible without JS. */
export function Rise({ children, delay = 0, className, style, as = "div" }:
  { children: ReactNode; delay?: number; className?: string; style?: CSSProperties; as?: "div" | "li" | "header" }) {
  const ref = useRef<HTMLElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -12% 0px" });
  const armed = useArmed();
  const M = motion[as] as typeof motion.div;
  const state = !armed || seen ? "show" : "hide";
  return (
    <M ref={ref as never} className={className} style={style} initial={false} animate={state}
      variants={{ hide: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease, delay } } }}>
      {children}
    </M>
  );
}

/* Count up once in view. Server and no-JS render show the final value. */
export function CountUp({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const armed = useArmed();
  const m = value.match(/^([\d,]+)(.*)$/);
  const target = m ? parseInt(m[1].replace(/,/g, ""), 10) : null;
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    if (!armed || target === null) return;
    if (!seen) { setN(0); return; }
    let raf = 0, t0: number | undefined;
    const run = (t: number) => {
      t0 ??= t;
      const p = Math.min(1, (t - t0) / 1300);
      setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(run);
    };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [armed, seen, target]);
  const text = n === null || !m ? value : n.toLocaleString("en-US") + m[2];
  return <span ref={ref}><span className="sr">{value}</span><span aria-hidden="true">{text}</span></span>;
}
