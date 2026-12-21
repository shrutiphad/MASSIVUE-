"use client";
import { Rise, CountUp } from "../motion";
import { STATS } from "../../../lib/site";

/* The four approved figures (from lib/site.js), counting up. Server render shows the real value. */
export default function StatsRow() {
  return (
    <dl className="ent-nums">
      {STATS.map((s, i) => (
        <Rise key={s.label} className="ent-num" delay={0.07 * i}>
          <dt>{s.label}</dt>
          <dd><CountUp value={s.value} /></dd>
        </Rise>
      ))}
    </dl>
  );
}
