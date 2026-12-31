/* Result for people who lead others. It talks about their team, company or institution. No personal plan, no single courses to buy. */
import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Check, ChevronDown, Link2, Printer, RotateCcw } from "lucide-react";
import { BASE, CAL } from "../lib/site";
import { COLOR, WORD, getProfile } from "../lib/profile";
import { STAGES, getOrg } from "../lib/org";
import data from "../lib/content.json";
import Bloom from "./Bloom";
import { Areas, Meter, Petal, Said, rise } from "./ResultParts";

export default function OrgResult({ result: r, role, name, questions, answers, picked, onAgain }) {
  const p = getProfile({ result: r, role, questions, answers, picked });      // their strongest area and their own answers
  const o = getOrg({ result: r, role, level: data.levels.findIndex((l) => l.key === r.level.key), best: p.best.key });
  const [note, setNote] = useState("");
  const first = name.trim().split(/\s+/)[0].slice(0, 18);
  const say = (t) => { setNote(t); setTimeout(() => setNote(""), 3500); };
  const copy = async () => { const url = window.location.origin + BASE; try { await navigator.clipboard.writeText(url); say("Test link copied"); } catch { say(url); } };

  return (
    <div className="screen result org">
      <section className="hero" aria-labelledby="r-h"><div className="hero-in">
        <h1 id="r-h" tabIndex={-1} data-focus>{first}, your {o.unit} is <span className="soft">{o.stage.soft}</span></h1>
        <Bloom className="hero-b" names grow values={Object.fromEntries(r.areas.map((a) => [a.key, Math.max(0.12, a.score / a.max)]))} label={r.areas.map((a) => `${a.name}: ${WORD[a.band]}`).join(", ")} />
        <div className="hero-t">
          <p className="hero-l">{o.stage.line}</p>
          <Meter total={r.total} level={r.level} name={o.stageName} names={STAGES} />
          <div className="hero-c">
            <a className="btn w" href={CAL} target="_blank" rel="noopener noreferrer">Book a call<ArrowRight size={18} aria-hidden="true" /></a>
            <a className="btn g" href="#plan">See the plan<ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div></section>

      <motion.section className="two" {...rise}>
        <div className="tell good" style={{ "--c": COLOR[p.best.key] }}><Petal area={p.best.key} /><h2>{o.good.title}</h2><p>{o.good.text}</p><Said said={p.strength.said} /></div>
        <div className="tell risk" style={{ "--c": COLOR[o.lowest.key] }}><Petal area={o.lowest.key} /><h2>{o.gap.title}</h2><p>{o.gap.text}</p><Said said={p.risk.said} /></div>
      </motion.section>

      <motion.section {...rise}>
        <h2 className="h">AI across <span className="soft">your {o.unit}</span></h2>
        <Areas areas={o.areas} first={o.lowest.key} tip="First move" />
      </motion.section>

      <motion.section id="plan" {...rise}>
        <h2 className="h">Your first <span className="soft">90 days</span></h2>
        <ol className="plan">
          {o.plan.map((s) => (
            <li key={s.when}><span className="dot"><Petal area={s.area} /></span><p className="wk">{s.when}</p><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </ol>
      </motion.section>

      <motion.section {...rise}>
        <h2 className="h">Who learns <span className="soft">what</span></h2>
        <p className="sub">An example plan. You choose who joins, how many and in what order.</p>
        <ul className={`who-what n${o.groups.length}`}>
          {o.groups.map((g) => (
            <li key={g.who}>
              <h3>{g.who}</h3><p className="fmt">{g.how}</p><p>{g.what}</p>
              {g.fits && <p className="tag"><Check size={16} strokeWidth={3} aria-hidden="true" />Works on your weakest area: {o.lowest.name}</p>}
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section className="end" {...rise}>
        <h2>This is <span className="soft">your view.</span> What would they say?</h2>
        <p>Send the test to your {o.people} and compare the answers. Or bring this result to a call, and we&apos;ll plan the training with you.</p>
        <div><a className="btn w" href={CAL} target="_blank" rel="noopener noreferrer">Book a call<ArrowRight size={18} aria-hidden="true" /></a><button type="button" className="btn g" onClick={copy}><Link2 size={18} aria-hidden="true" />Copy the test link</button></div>
      </motion.section>

      <details className="how">
        <summary>How we scored this<ChevronDown size={20} aria-hidden="true" /></summary>
        <p>You answered 10 questions, two for each area. They ask what is in place in your {o.unit} today, and how you would decide in situations that people in your role really face.</p>
        <p>The strongest answer to a question earns 10 points, a good one earns 5, and a weak one earns 1 or 0. Your 10 answers add up to a score out of 100.</p>
        <p>One person&apos;s answers can&apos;t measure a whole {o.unit}. Read this as a starting point, and ask your {o.people} to take the test for the full picture.</p>
      </details>
      <div className="small">
        <button type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />Save as PDF</button>
        <button type="button" onClick={onAgain}><RotateCcw size={18} aria-hidden="true" />Take the test again</button>
      </div>
      <p className={`toast${note ? " on" : ""}`} role="status">{note}</p>
    </div>
  );
}
