/* The result. Every line about the person comes from an answer they gave (lib/engine.js) */
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Download, RotateCcw, Share2 } from "lucide-react";
import { CAL, COLOR, COURSES } from "../lib/site";
import { FORMATS, LABEL } from "../lib/engine";
import { download, message, share } from "../lib/send";
import Bloom, { petal } from "./Bloom";

const rise = { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: "0px 0px -8% 0px" }, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } };
export const Petal = ({ area }) => <svg className="mini" viewBox="-44 -103 88 106" aria-hidden="true"><path d={petal(100)} fill={COLOR[area]} /></svg>;

function Tell({ q, fix }) {
  return (
    <div className={`tell${fix ? " fix" : ""}`} style={{ "--c": COLOR[q.skill] }}>
      <Petal area={q.skill} /><h2>{q.head}</h2>
      <p className="ask">{q.question}</p><p className="said">You said: “{q.said}”</p><p>{!fix && q.praise ? q.praise : q.why}</p>
      {(fix || q.points < 10) && <div className="good"><b>What good looks like</b><p>{q.good}</p></div>}
    </div>
  );
}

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
  const values = (k) => Object.fromEntries(r.skills.map((s) => [s.key, Math.max(0.14, s[k])]));
  const steps = [["This week", r.week], ["This month", r.month], ["In 60 days", "Answer the questions again and see what moved. Your report has the link."]].filter((s) => s[1]);

  return (
    <div className="screen result">
      <section className={`hero${r.leader ? " lead-r" : ""}`} aria-labelledby="r-h"><div className="hero-in">
        <div className="hero-h"><h1 id="r-h" tabIndex={-1} data-focus>{r.title}</h1><p className="hero-l">{r.line}</p></div>
        {r.leader ? (
          <div className="gap">
            <div><Bloom grow values={values("v")} /><p><b>{r.main}</b><span>You<em>{r.level.name}</em></span></p></div>
            <div><Bloom grow values={values("t")} /><p><b className={r.known ? "" : "q"}>{r.known ? r.team : "?"}</b><span>Your {r.unit},<em className="see">{r.known ? "as you see it" : "not known yet"}</em></span></p></div>
          </div>
        ) : (
          <div className="one-s"><Bloom grow names values={values("v")} label={r.skills.map((s) => `${s.name}: ${LABEL[s.you]}`).join(", ")} /><p><b>{r.main}</b><span>out of 100<em>{r.level.name}</em></span></p></div>
        )}
        <div className="hero-c"><Report />{r.leader ? <Call kind="g" /> : <ShareB />}</div>
      </div></section>

      <motion.section className={`two${r.well && r.fix ? "" : " single"}`} {...rise}>
        {r.well && <Tell q={r.well} />}
        {r.fix ? <Tell q={r.fix} fix /> : <div className="tell"><h2>Where to go next</h2><p>Teach one person how you do it.</p></div>}
      </motion.section>

      <motion.section className={`around${r.possible ? " pair" : ""}`} {...rise}>
        <div><h2 className="h">The people <span className="soft">around you</span></h2><p>{r.around}</p></div>
        {r.possible && <div><h2 className="h">What becomes <span className="soft">possible</span></h2><p>{r.possible}</p></div>}
      </motion.section>

      <motion.section id="plan" {...rise}>
        <h2 className="h">Your <span className="soft">next steps</span></h2>
        <ol className={`steps n${steps.length}`}>{steps.map(([when, what]) => <li key={when}><h3>{when}</h3><p>{what}</p></li>)}</ol>
      </motion.section>

      <motion.section {...rise}>
        <h2 className="h">Your <span className="soft">five skills</span></h2>
        <ul className={`bars${r.leader ? " duo" : ""}`}>
          {r.leader && <li className="bars-h" aria-hidden="true"><span /><span>You</span><span>Your {r.unit}</span></li>}
          {r.skills.map((s) => (
            <li key={s.key} style={{ "--c": COLOR[s.key] }}>
              <b>{s.name}</b>
              <div><small className="only-mob">{r.leader ? "You" : ""}</small><i style={{ "--v": Math.max(0.05, s.v) }} /><em>{LABEL[s.you]}</em></div>
              {r.leader && <div><small className="only-mob">Your {r.unit}</small><i style={{ "--v": Math.max(0.05, s.t) }} /><em>{LABEL[s.team]}</em></div>}
            </li>
          ))}
        </ul>
      </motion.section>

      <motion.section className="end" {...rise}>
        {r.leader ? <>
          <h2>How we <span className="soft">can help</span></h2><p>{FORMATS}</p>
          <div><Call /><ShareB /></div>
          <p className="under">We&apos;ll talk about your result. No preparation needed.</p>
        </> : <>
          <h2>{r.course ? <>A course <span className="soft">for this</span></> : <>Keep <span className="soft">learning</span></>}</h2>
          <p>{r.course ? <><b>{r.course.name}.</b> {r.course.why} {r.course.minutes} minutes, at your own pace.</> : "32 short courses, at your own pace. Choose one that fits your work."}</p>
          <div><a className="btn w" href={r.course?.url ?? COURSES} target="_blank" rel="noopener noreferrer">{r.course ? "See the course" : "See all courses"}<ArrowUpRight size={18} aria-hidden="true" /></a><ShareB /></div>
        </>}
      </motion.section>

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
