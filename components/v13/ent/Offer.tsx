"use client";
import { Rise, CountUp } from "../motion";
import { STATS } from "../../../lib/home";
import { OFFERS } from "../../../lib/enterprise";

/* The four figures across the top (they count up), a fine line, then how we train teams in three cards. */
export default function Offer() {
  return (
    <section className="ent-offer" aria-labelledby="ent-offer-h">
      <div className="wrap">
        <dl className="ent-nums">
          {STATS.map((s, i) => (
            <Rise key={s.label} className="ent-num" delay={0.07 * i}>
              <dt>{s.label}</dt>
              <dd><CountUp value={s.value} /></dd>
            </Rise>
          ))}
        </dl>
        <hr className="ent-rule" />
        <Rise as="header"><h2 id="ent-offer-h">How we train your teams</h2></Rise>
        <ul className="ent-three">
          {OFFERS.map((t, i) => (
            <Rise as="li" key={t} className="ent-three-c" delay={0.08 * i}><h3>{t}</h3></Rise>
          ))}
        </ul>
      </div>
    </section>
  );
}
