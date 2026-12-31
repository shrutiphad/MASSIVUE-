import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, ArrowUpRight, Award, Check, ChevronDown, Link2, Printer, RotateCcw, Share2 } from "lucide-react";
import data from "../lib/content.json";
import { BASE, CAL, COURSES } from "../lib/site";
import { COLOR, SHORT, WORD, getProfile } from "../lib/profile";
import { shareResult } from "../lib/share";
import Bloom, { petal } from "./Bloom";

const Petal = ({ area }) => <svg className="mini" viewBox="-44 -103 88 106" aria-hidden="true"><path d={petal(100)} fill={COLOR[area]} /></svg>;
const rise = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };

/* Course picture: one large petal in the course's colour, the other four faint behind it. Turned a little differently for every course */
function Art({ slug, area }) {
  const n = [...slug].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 997, 7), keys = Object.keys(COLOR);
  return (
    <svg className="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g transform={`translate(128 ${158 + (n % 14)}) rotate(${22 + (n % 18) - keys.indexOf(area) * 72}) scale(1.55)`}>
        {keys.map((k, i) => <path key={k} d={petal(100)} transform={`rotate(${i * 72})`} fill={k === area ? COLOR[k] : "#fff"} fillOpacity={k === area ? 1 : 0.09} />)}
        <circle r="4" fill="#fff" />
      </g>
    </svg>
  );
}

function Said({ said }) {
  return said && <figure className="said"><figcaption>{said.q}</figcaption><blockquote>You said: “{said.a}”</blockquote>{said.why && <p><b>{said.best ? "Why that works:" : "Why it matters:"}</b> {said.why}</p>}</figure>;
}

export default function ResultScreen({ result: r, role, name, questions, answers, picked, onAgain }) {
  const p = getProfile({ result: r, role, questions, answers, picked });
  const [open, setOpen] = useState(r.lowest.key);
  const [note, setNote] = useState("");
  const first = name.trim().split(/\s+/)[0].slice(0, 18);
  const li = data.levels.findIndex((l) => l.key === r.level.key);
  const where = ((li + (r.total - r.level.min + 0.5) / (r.level.max - r.level.min + 1)) / data.levels.length) * 100;
  const organisation = r.journey === "organisation";
  const say = (t) => { setNote(t); setTimeout(() => setNote(""), 3500); };
  const share = async () => { try { if (await shareResult({ first, profile: p, result: r }) === "saved") say("Picture saved to your downloads"); } catch { say("That didn't work. Please try again."); } };
  const copy = async () => { try { await navigator.clipboard.writeText(window.location.origin + BASE); say("Test link copied"); } catch { say(window.location.origin + BASE); } };
  const shown = r.areas.find((a) => a.key === open) ?? r.lowest;
  const [byLevel, byOwn, main] = r.courses;
  const cards = [{ ...main, tag: `Helps most with ${SHORT[r.lowest.key].toLowerCase()}` }, { ...byOwn, tag: byOwn.why }, { ...byLevel, tag: `Fits your level, ${r.level.name}` }];

  const tint = [...new Set([r.lowest.key, p.plan[1].area, p.best.key, ...Object.keys(COLOR)])];   // three different colours

  return (
    <div className="screen result">
      <section className="hero" aria-labelledby="r-h"><div className="hero-in">
        <h1 id="r-h" tabIndex={-1} data-focus>{first}, you&apos;re <span className="soft">{p.type.name}.</span></h1>
        <Bloom className="hero-b" names grow values={Object.fromEntries(r.areas.map((a) => [a.key, Math.max(0.12, a.score / a.max)]))} label={r.areas.map((a) => `${a.name}: ${WORD[a.band]}`).join(", ")} />
        <div className="hero-t">
          <p className="hero-l">{p.type.line} {p.spot}</p>
          <div className="meterbox">
            <p className="hundred"><b>{p.score}</b><span>out of 100<strong>{r.level.name}</strong></span></p>
            <div className="scale" role="img" aria-label={`${r.level.name}, level ${li + 1} of ${data.levels.length}`}>
              <div className="scale-bar">{data.levels.map((l, i) => <i key={l.key} className={i <= li ? "on" : ""} />)}<b style={{ left: `${where}%` }} /></div>
              <div className="scale-n">{data.levels.map((l, i) => <span key={l.key} className={i === li ? "on" : ""}>{l.name.replace("AI ", "")}</span>)}</div>
            </div>
          </div>
          <div className="hero-c">
            <button type="button" className="btn w" onClick={share}><Share2 size={18} aria-hidden="true" />Share my result</button>
            <a className="btn g" href="#plan">See my plan<ArrowDown size={18} aria-hidden="true" /></a>
          </div>
        </div>
      </div></section>

      <motion.section className="two" {...rise}>
        <div className="tell good" style={{ "--c": COLOR[p.strength.area.key] }}><Petal area={p.strength.area.key} /><h2>{p.strength.title}</h2><p>{p.strength.text}</p><Said said={p.strength.said} /></div>
        <div className="tell risk" style={{ "--c": COLOR[p.risk.area.key] }}><Petal area={p.risk.area.key} /><h2>{p.risk.title}</h2><p>{p.risk.text}</p><Said said={p.risk.said} /></div>
      </motion.section>

      <motion.section {...rise}>
        <h2 className="h">Your five AI skills</h2>
        <div className="skills only-desk">
          <ul>
            {r.areas.map((a) => (
              <li key={a.key}><button type="button" aria-pressed={shown.key === a.key} onClick={() => setOpen(a.key)}>
                <span>{a.name}</span><em>{WORD[a.band]}</em><i style={{ "--v": Math.max(0.12, a.score / a.max), "--c": COLOR[a.key] }} />
              </button></li>
            ))}
          </ul>
          <div className="skill" aria-live="polite" style={{ "--c": COLOR[shown.key] }}>
            <motion.div key={shown.key} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3 }}>
              <h3>{shown.name}</h3><p>{shown.meaning}</p><div className="try"><b>Try this</b><p>{shown.next}</p></div>
            </motion.div>
          </div>
        </div>
        <ul className="fold only-mob">
          {r.areas.map((a) => {
            const on = open === a.key;
            return (
              <li key={a.key}>
                <h3><button type="button" aria-expanded={on} aria-controls={`p-${a.key}`} onClick={() => setOpen(on ? null : a.key)}><span>{a.name}</span><em>{WORD[a.band]}</em><ChevronDown size={20} aria-hidden="true" /><i style={{ "--v": Math.max(0.12, a.score / a.max), "--c": COLOR[a.key] }} /></button></h3>
                <div id={`p-${a.key}`} hidden={!on}><p>{a.meaning}</p><div className="try" style={{ "--c": COLOR[a.key] }}><b>Try this</b><p>{a.next}</p></div></div>
              </li>
            );
          })}
        </ul>
      </motion.section>

      <motion.section id="plan" {...rise}>
        <h2 className="h">Your next <span className="soft">four weeks</span></h2>
        <ol className="plan">
          {p.plan.map((s, i) => (
            <li key={i}>
              <span className="dot"><Petal area={s.area} /></span>
              <p className="wk">Week {i + 1}</p><h3>{s.title}</h3>
              {s.course && <a href={s.course.url} target="_blank" rel="noopener noreferrer">{s.course.name}</a>}
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </motion.section>

      <motion.section {...rise}>
        <h2 className="h">Courses that fit <span className="soft">your result</span></h2>
        <ul className="courses">
          {cards.map((c, i) => (
            <li key={c.slug} className={i ? "" : "big"}>
              <a className="course" href={c.url} target="_blank" rel="noopener noreferrer">
                <span className="pic"><Art slug={c.slug} area={tint[i]} />{i === 0 && <span className="flag">Start with this one</span>}</span>
                <span className="txt">
                  <span className="tag"><Check size={16} strokeWidth={3} aria-hidden="true" />{c.tag}</span>
                  <b>{c.name}</b><span className="d">{c.text}</span>
                  <span className="view">View course<ArrowUpRight size={17} aria-hidden="true" /><small>{c.minutes} min</small></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className="cert"><Award size={26} strokeWidth={1.8} aria-hidden="true" /><span>Certification to aim for<b>{r.certification}</b></span></p>
      </motion.section>

      <motion.section className="end" {...rise}>
        {organisation ? (
          <><h2>How would <span className="soft">your team</span> do?</h2><p>Send them this test, then talk to us about training for the gaps you find.</p>
            <div><a className="btn w" href={CAL} target="_blank" rel="noopener noreferrer">Book a call<ArrowRight size={18} aria-hidden="true" /></a><button type="button" className="btn g" onClick={copy}><Link2 size={18} aria-hidden="true" />Copy the test link</button></div></>
        ) : (
          <><h2>Ready to <span className="soft">move up?</span></h2><p>All 32 courses are short. Pick one and start this week, or see how a friend does on this test.</p>
            <div><a className="btn w" href={COURSES}>See all 32 courses<ArrowRight size={18} aria-hidden="true" /></a><button type="button" className="btn g" onClick={copy}><Link2 size={18} aria-hidden="true" />Copy the test link</button></div></>
        )}
      </motion.section>

      <details className="how">
        <summary>How we scored this<ChevronDown size={20} aria-hidden="true" /></summary>
        <p>We asked you 10 questions, two for each skill. Most put you in a situation that people in your role really face. The others asked what you have actually done.</p>
        <p>The strongest answer to a question earns 10 points, a good one earns 5, and a weak one earns 1 or 0. Your 10 answers add up to a score out of 100.</p>
        <p>This is a short check of how you use AI today. It is not an exam or a certificate, and your score will move as your habits do.</p>
      </details>
      <div className="small">
        <button type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />Save as PDF</button>
        <button type="button" onClick={onAgain}><RotateCcw size={18} aria-hidden="true" />Take the test again</button>
      </div>
      <p className={`toast${note ? " on" : ""}`} role="status">{note}</p>
    </div>
  );
}
