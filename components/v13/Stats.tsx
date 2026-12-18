"use client";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Rise, CountUp, useArmed } from "./motion";
import { STATS } from "../../lib/home";

/* Full-bleed photo under a 50% navy layer, one statement, the four v11 figures.
   The photo settles from a slight zoom as the section scrolls into view. */
export default function Stats() {
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);

  return (
    <section className="v13-stats" ref={ref} aria-labelledby="v13-stats-h">
      <motion.img className="v13-stats-bg" src="/img/v13-team.jpg" alt="" aria-hidden="true"
        style={armed ? { scale } : undefined} />
      <span className="v13-stats-veil" aria-hidden="true" />
      <div className="wrap">
        <Rise className="v13-stats-copy">
          <h2 id="v13-stats-h">The Academy is built by MASSIVUE, an <span className="nowrap">award-winning</span> consulting firm.</h2>
        </Rise>
        <dl className="v13-figs">
          {STATS.map((s, i) => (
            <Rise key={s.label} className="v13-fig" delay={0.08 * i}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} /></dd>
            </Rise>
          ))}
        </dl>
      </div>
    </section>
  );
}
