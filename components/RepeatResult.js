/* 60 days later: the same five questions, before and now */
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { CAL, COLOR, COURSES } from "../lib/site";
import { roleOf } from "../lib/engine";

export default function RepeatResult({ d, c, onStep }) {
  useEffect(() => { onStep("finished"); }, []);
  const up = c.now - c.before, leader = roleOf(d.role).group === "leader";
  return (
    <div className="screen result repeat">
      <section className="hero"><div className="hero-in">
        <div className="hero-h"><h1 tabIndex={-1} data-focus>{up > 0 ? <>You moved <span className="soft">up by {up}.</span></> : up < 0 ? <>This time it is <span className="soft">{-up} lower.</span></> : <>You are at <span className="soft">the same score.</span></>}</h1>
          <p className="hero-l">{up > 0 ? "These are your own answers, then and now." : "That can happen when you look more closely. One change is enough to begin."}</p></div>
        <div className="then"><p><b>{c.before}</b><span>First time</span></p><p><b>{c.now}</b><span>Today</span></p></div>
      </div></section>
      <section><h2 className="h">Your answers, <span className="soft">then and now</span></h2>
        <ul className="moved">{c.rows.map((x) => <li key={x.id} style={{ "--c": COLOR[x.skill] }}><h3>{x.question}</h3><p>First time: {x.then.text}</p><p className={x.now.points > x.then.points ? "up" : ""}><b>Today: {x.now.text}</b></p></li>)}</ul></section>
      {c.weak && <section className="around"><h2 className="h">Your <span className="soft">next step</span></h2><p>{c.weak.now.next}</p></section>}
      <section className="end"><h2>{leader ? <>Talk through <span className="soft">what moved</span></> : <>Keep <span className="soft">going</span></>}</h2>
        <div>{leader ? <a className="btn w" href={CAL} target="_blank" rel="noopener noreferrer" onClick={() => onStep("booked")}>Book a call<ArrowUpRight size={18} aria-hidden="true" /></a> : <a className="btn w" href={COURSES} target="_blank" rel="noopener noreferrer">See all courses<ArrowUpRight size={18} aria-hidden="true" /></a>}</div></section>
    </div>
  );
}
