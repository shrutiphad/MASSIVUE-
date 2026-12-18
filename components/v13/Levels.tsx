"use client";
import { Rise } from "./motion";
import { LEVELS } from "../../lib/home";

/* A light four-step ladder: each level sits one step higher than the last */
export default function Levels() {
  return (
    <section className="v13-levels" aria-labelledby="v13-levels-h"><div className="wrap">
      <Rise as="header" className="v13-levels-head">
        <h2 id="v13-levels-h">Four levels, <span className="soft">from everyday use to leading AI.</span></h2>
      </Rise>
      <ol className="v13-ladder">
        {LEVELS.map((l, i) => (
          <Rise as="li" key={l.name} className="v13-rung" delay={0.08 * i} style={{ ["--i" as string]: i }}>
            <span className="v13-rung-n">Level {l.n}</span>
            <h3>{l.name}</h3>
            <p>{l.does}</p>
            {l.scope && <span className="v13-rung-scope">{l.scope}</span>}
          </Rise>
        ))}
      </ol>
    </div></section>
  );
}
