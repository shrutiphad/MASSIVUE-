"use client";
import { Rise, CountUp } from "./motion";
import { STATS } from "../../lib/home";

/* Editorial stats: a setup statement on the left, four large figures on the right */
export default function Stats() {
  return (
    <section className="v13-stats" aria-labelledby="v13-stats-h"><div className="wrap">
      <Rise className="v13-stats-copy">
        <h2 id="v13-stats-h">We teach what our consultants do inside companies.</h2>
        <p>Every course comes from MASSIVUE&rsquo;s AI and sustainability client work, shaped into frameworks by Protum&trade;, then taught by the Academy.</p>
      </Rise>
      <dl className="v13-figs">
        {STATS.map((s, i) => (
          <Rise key={s.label} className="v13-fig" delay={0.06 * i}>
            <dt>{s.label}</dt>
            <dd><CountUp value={s.value} /></dd>
          </Rise>
        ))}
      </dl>
    </div></section>
  );
}
