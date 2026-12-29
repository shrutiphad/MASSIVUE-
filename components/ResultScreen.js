import { useState } from "react";
import { ArrowRight, ArrowUpRight, ChevronDown, Printer, RotateCcw } from "lucide-react";
import data from "../lib/content.json";
import { CAL, COURSES } from "../lib/site";
import Radar from "./Radar";

const Score = ({ a }) => <span className="score">{a.score}/{a.max}</span>;
const short = (name) => name.replace("AI ", "");

export default function ResultScreen({ result: r, onAgain }) {
  const [open, setOpen] = useState(r.lowest.key);
  const li = data.levels.findIndex((l) => l.key === r.level.key);
  const where = ((li + (r.total - r.level.min + 0.5) / (r.level.max - r.level.min + 1)) / data.levels.length) * 100;
  const organisation = r.journey === "organisation";

  return (
    <div className="screen result">
      <h1 tabIndex={-1} data-focus>Your AI fluency result</h1>

      <section className="level">
        <div className="level-t"><h2>{r.level.name}</h2><p className="total"><b>{r.total}</b>/{r.max}</p></div>
        <p>{r.level.text}</p>
        <div className="scale" role="img" aria-label={`${r.level.name}, level ${li + 1} of ${data.levels.length}`}>
          <div className="scale-bar">{data.levels.map((l, i) => <i key={l.key} className={i === li ? "on" : ""} />)}<b style={{ left: `${where}%` }} /></div>
          <div className="scale-n">{data.levels.map((l, i) => <span key={l.key} className={i === li ? "on" : ""}>{short(l.name)}</span>)}</div>
        </div>
      </section>

      <section>
        <h2>Score by area</h2>
        <div className="card areas">
          <Radar areas={r.areas} />
          <ul className="bars">
            {r.areas.map((a) => (
              <li key={a.key}><span>{a.name}</span><Score a={a} /><div className="meter" aria-hidden="true"><i className={a.band} style={{ width: `${(a.score / a.max) * 100}%` }} /></div></li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <h2>{r.strongAll ? "Your next step" : "Fix this first"}</h2>
        <div className="first">
          <div><h3>{r.lowest.name} <Score a={r.lowest} /></h3><p>{r.lowest.meaning}</p></div>
          <div className="todo"><h3>One thing to do this week</h3><p>{r.lowest.next}</p></div>
        </div>
      </section>

      <section>
        <h2>All five areas</h2>
        <ul className="card rows only-desk">
          {r.areas.map((a) => (
            <li key={a.key}><h3>{a.name} <Score a={a} /></h3><p>{a.meaning}</p><p><b>Try this:</b> {a.next}</p></li>
          ))}
        </ul>
        <ul className="card fold only-mob">
          {r.areas.map((a) => {
            const on = open === a.key;
            return (
              <li key={a.key}>
                <h3><button type="button" aria-expanded={on} aria-controls={`p-${a.key}`} onClick={() => setOpen(on ? null : a.key)}><span>{a.name}</span><Score a={a} /><ChevronDown size={20} aria-hidden="true" /></button></h3>
                <div id={`p-${a.key}`} hidden={!on}><p>{a.meaning}</p><p><b>Try this:</b> {a.next}</p></div>
              </li>
            );
          })}
        </ul>
      </section>

      {r.review.length > 0 && (
        <section>
          <h2>Answers worth another look</h2>
          <ul className="review">
            {r.review.map((q) => <li className="card" key={q.id}><h3>{q.q}</h3><p><b>A stronger answer:</b> {q.best}</p></li>)}
          </ul>
        </section>
      )}

      <section>
        <h2>Courses for you</h2>
        <ul className="courses">
          {r.courses.map((c) => (
            <li key={c.slug}>
              <a className="card course" href={c.url} target="_blank" rel="noopener noreferrer">
                <h3>{c.name}</h3>
                <p className="why">{c.why} · {c.minutes} minutes</p>
                <p>{c.text}</p>
                <span className="view">View course<ArrowUpRight size={17} aria-hidden="true" /></span>
              </a>
            </li>
          ))}
        </ul>
        <p className="cert">Certification to aim for: <b>{r.certification}</b></p>
      </section>

      <section className={`cta${organisation ? " org" : ""}`}>
        {organisation ? (
          <>
            <h2>Want to know how your team would score?</h2>
            <div>
              <a className="btn p" href={`${CAL}fluency-test`} target="_blank" rel="noopener noreferrer">Book a call<ArrowRight size={18} aria-hidden="true" /></a>
              <a className="textlink" href={COURSES}>See all 32 courses</a>
            </div>
          </>
        ) : <a className="btn p" href={COURSES}>See all 32 courses<ArrowRight size={18} aria-hidden="true" /></a>}
      </section>

      <div className="small">
        <button type="button" onClick={() => window.print()}><Printer size={18} aria-hidden="true" />Save as PDF</button>
        <button type="button" onClick={onAgain}><RotateCcw size={18} aria-hidden="true" />Take the test again</button>
      </div>
    </div>
  );
}
