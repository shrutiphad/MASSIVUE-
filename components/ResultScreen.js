/* The result. Every line about the person comes from an answer they gave (lib/engine.js) */
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, ChevronDown, Download, RotateCcw, Share2 } from "lucide-react";
import { CAL, COURSES, tone } from "../lib/site";
import { LABEL, LEVELS } from "../lib/engine";
import { download, message, share } from "../lib/send";
import Bloom, { Petal } from "./Bloom";
import { bloom } from "./ScoreScreen";

const FORMAT_LIST = ["Masterclass", "Boot camp", "Capability sprint", "Short courses", "Advisory"];

/* Two speech bubbles: what they said, and what good looks like. Italic is kept for their own words */
function Tell({ q, fix }) {
  return (
    <div className={`tell${fix ? " fix" : ""}`} style={tone(q.skill)}>
      <Petal skill={q.skill} className="edge" />
      <h2>{q.head}</h2>
      <p className="ask">{q.question}</p>
      <div className="talk">
        <blockquote className="bubble mine"><b>You said</b><p>{q.said}</p></blockquote>
        {(fix || q.points < 10) && <div className="bubble best"><b>What good looks like</b><p>{q.good}</p></div>}
      </div>
      <p className="why">{!fix && q.praise ? q.praise : q.why}</p>
    </div>
  );
}
/* where they are on the four levels */
const Levels = ({ level }) => { const at = LEVELS.findIndex((l) => l.name === level.name); return <ol className="levels" aria-label={`Your level: ${level.name}, ${at + 1} of 4`}>{LEVELS.map((l, i) => <li key={l.name} className={i === at ? "at" : i < at ? "past" : ""}>{l.name.replace("AI ", "")}</li>)}</ol>; };

export default function ResultScreen({ d, r, role, onStep, onAgain }) {
  const [note, setNote] = useState(""), [pdf, setPdf] = useState("");          // "" · busy · done · failed
  const timer = useRef(0);
  const say = (t) => { setNote(t); clearTimeout(timer.current); timer.current = setTimeout(() => setNote(""), 4000); };
  useEffect(() => () => clearTimeout(timer.current), []);
  const save = async () => { if (pdf === "busy") return; setPdf("busy"); try { await download(d); setPdf("done"); say("Your report is downloaded."); onStep("downloaded"); } catch { setPdf("failed"); say("That didn’t work. Please try again."); } };
  const send = async () => { const x = await share(message(role.key, r.level.name)); if (!x) return; onStep("shared"); if (x !== "shared") say(x === "copied" ? "Link copied. Paste it in a message." : x); };
  const Report = ({ kind = "w" }) => <button type="button" className={`btn ${kind}`} onClick={save} aria-busy={pdf === "busy"}><Download size={18} aria-hidden="true" />{pdf === "busy" ? "Making your report…" : pdf === "done" ? "Download again" : "Download my report"}</button>;
  const ShareB = ({ kind = "g" }) => <button type="button" className={`btn ${kind}`} onClick={send}><Share2 size={18} aria-hidden="true" />{r.leader ? "Send the test to my team" : "Share the test"}</button>;
  const Call = ({ kind = "w" }) => <a className={`btn ${kind}`} href={CAL} target="_blank" rel="noopener noreferrer" onClick={() => onStep("booked")}>Book a call<ArrowUpRight size={18} aria-hidden="true" /></a>;
  const steps = [["This week", r.week], ["This month", r.month], ["In 60 days", "Answer the questions again and see what moved. Your report has the link."]].filter((s) => s[1]);

  const main = r.fix?.skill ?? r.well?.skill ?? "growth";
  return (
    <div className="screen result">
      <section className={`hero${r.leader ? " lead-r" : ""}`} aria-labelledby="r-h"><div className="hero-in">
        <div className="hero-h"><h1 id="r-h" tabIndex={-1} data-focus>{r.title}</h1><p className="hero-l">{r.line}</p></div>
        {r.leader ? (
          <div className="gap">
            <div><Bloom grow values={bloom(r, "v")} /><p><b>{r.main}</b><span>You</span></p></div>
            <div><Bloom grow values={bloom(r, "t")} /><p><b className={r.known ? "" : "q"}>{r.known ? r.team : "?"}</b><span>Your {r.unit}, {r.known ? "as you see it" : "not known yet"}</span></p></div>
          </div>
        ) : (
          <div className="one-s"><Bloom grow names values={bloom(r, "v")} label={r.skills.map((s) => `${s.name}: ${LABEL[s.you]}`).join(", ")} /><p><b>{r.main}</b><span>out of 100</span></p></div>
        )}
        <Levels level={r.level} />
        <div className="hero-c"><Report />{r.leader ? <Call kind="g" /> : <ShareB />}</div>
      </div></section>

      <section className={`two${r.well && r.fix ? "" : " single"}`}>
        {r.well && <Tell q={r.well} />}
        {r.fix ? <Tell q={r.fix} fix /> : <div className="tell" style={tone(main)}><h2>Where to go next</h2><p className="why">Teach one person how you do it.</p></div>}
      </section>

      <section className="around">
        <div className="big"><h2>The people around you</h2><p>{r.around}</p></div>
        {r.possible && <div className="can" style={tone(main)}><h2>What becomes possible</h2><p>{r.possible}</p></div>}
      </section>

      <section id="plan">
        <h2 className="h">Your next steps</h2>
        <ol className={`steps n${steps.length}`}>{steps.map(([when, what], i) => <li key={when}>{i === steps.length - 1 ? <Bloom className="full" values={{ knowledge: 1, safe: 1, daily: 1, checking: 1, growth: 1 }} /> : <Petal skill={i ? r.then?.skill ?? main : main} v={i ? 0.8 : 0.5} />}<h3>{when}</h3><p>{what}</p></li>)}</ol>
      </section>

      <section>
        <h2 className="h">Your five skills</h2>
        <ul className={`five${r.leader ? " duo" : ""}`}>
          {r.skills.map((s) => (
            <li key={s.key} style={tone(s.key)}>
              <div className="stand only-desk"><Petal skill={s.key} v={s.v} ghost />{r.leader && <Petal skill={s.key} v={s.t} ghost soft />}</div>
              <h3>{s.name}</h3>
              <p><span>{r.leader ? "You" : ""}</span><i className="only-mob" style={{ "--v": Math.max(0.05, s.v) }} /><b>{LABEL[s.you]}</b></p>
              {r.leader && <p className="t"><span>Your {r.unit}</span><i className="only-mob" style={{ "--v": Math.max(0.05, s.t) }} /><b>{LABEL[s.team]}</b></p>}
            </li>
          ))}
        </ul>
      </section>

      <section className="end">
        <Bloom className="corner" values={{ knowledge: 1, safe: 1, daily: 1, checking: 1, growth: 1 }} />
        {r.leader ? <>
          <h2>How we can help</h2><p>Teams can learn in any of these ways. You choose what fits.</p>
          <ul className="ways">{FORMAT_LIST.map((f) => <li key={f}>{f}</li>)}</ul>
          <div className="acts"><Call /><ShareB /></div>
          <p className="under">We&apos;ll talk about your result. No preparation needed.</p>
        </> : <>
          <h2>{r.course ? r.course.name : "Keep learning"}</h2>
          <p>{r.course ? `${r.course.why} ${r.course.minutes} minutes, at your own pace.` : "32 short courses, at your own pace. Choose one that fits your work."}</p>
          <div className="acts"><a className="btn w" href={r.course?.url ?? COURSES} target="_blank" rel="noopener noreferrer">{r.course ? "See the course" : "See all courses"}<ArrowUpRight size={18} aria-hidden="true" /></a><ShareB /></div>
        </>}
      </section>

      <details className="how">
        <summary>How we scored this<ChevronDown size={20} aria-hidden="true" /></summary>
        <p>{r.leader ? `Five questions were about you, and five about your ${r.unit}. Each side has its own score out of 100, and your level comes from your own five answers.` : "Five questions asked what you would do, and five asked what you really do. Your ten answers add up to a score out of 100."} Each answer earns 10, 5, 1 or 0 points.{r.leader ? ` “I’m not sure” earns 0, because a habit you can’t see yet can’t count as one. From three of those, we show no score for your ${r.unit}.` : ""}</p>
        <p>{r.leader ? "This is one person’s view. Ask your people to take the test for the full picture." : "It shows how you say you use AI today. It is a starting point, not an exam."}</p>
      </details>
      <div className="small"><button type="button" onClick={onAgain}><RotateCcw size={18} aria-hidden="true" />Take the test again</button></div>
      {!["done"].includes(pdf) && <div className="dock only-mob"><Report kind="p" /></div>}
      <p className={`toast${note ? " on" : ""}`} role="status">{note}</p>
    </div>
  );
}
