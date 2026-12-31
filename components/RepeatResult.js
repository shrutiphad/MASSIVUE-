/* 60 days later: the same five questions, before and now */
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { CAL, COURSES, tone } from "../lib/site";
import { roleOf } from "../lib/engine";

export default function RepeatResult({ d, c, onStep }) {
  useEffect(() => { onStep("finished"); }, []);
  const up = c.now - c.before, leader = roleOf(d.role).group === "leader";
  return (
    <div className="screen result repeat">
      <section className="hero"><div className="hero-in">
        <div className="hero-h"><h1 tabIndex={-1} data-focus>{up > 0 ? <>You moved up by {up}.</> : up < 0 ? <>This time it is {-up} lower.</> : <>You are at the same score.</>}</h1>
          <p className="hero-l">{up > 0 ? "These are your own answers, then and now." : "That can happen when you look more closely. One change is enough to begin."}</p></div>
        <div className="then"><p><b>{c.before}</b><span>First time</span></p><p><b>{c.now}</b><span>Today</span></p></div>
      </div></section>
      <section><h2 className="h">Your answers, then and now</h2>
        <ul className="moved">{c.rows.map((x) => <li key={x.id} style={tone(x.skill)}><h3>{x.question}</h3><p>First time: {x.then.text}</p><p className={x.now.points > x.then.points ? "up" : ""}><b>Today: {x.now.text}</b></p></li>)}</ul></section>
      {c.weak && <section className="around"><div className="big"><h2>Your next step</h2><p>{c.weak.now.next}</p></div></section>}
      <section className="end"><h2>{leader ? <>Talk through what moved</> : <>Keep going</>}</h2>
        <div className="acts">{leader ? <a className="btn w" href={CAL} target="_blank" rel="noopener noreferrer" onClick={() => onStep("booked")}>Book a call<ArrowUpRight size={18} aria-hidden="true" /></a> : <a className="btn w" href={COURSES} target="_blank" rel="noopener noreferrer">See all courses<ArrowUpRight size={18} aria-hidden="true" /></a>}</div></section>
    </div>
  );
}
