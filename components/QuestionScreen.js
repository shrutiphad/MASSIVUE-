import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Check } from "lucide-react";
import Bloom from "./Bloom";
import { tone } from "../lib/site";

/* one line that carries the story, on the first question of each stage */
const STORY = { 3: "Now, what goes into the tool?", 5: "Time to do the work.", 7: "The work looks finished. Is it right?", 9: "It went well. What happens next?" };

export default function QuestionScreen({ role, n, all, q, order, picked, filled, short, form, onAnswer, onNext, onBack }) {
  const last = n === all - 1, done = picked !== undefined, answers = order.map((i) => q.answers[i]);
  /* a tap on an answer moves on by itself; with the keyboard, and on the last question, the button does it */
  const tap = useRef(false), timer = useRef(0), nextRef = useRef(onNext); nextRef.current = onNext;
  useEffect(() => () => clearTimeout(timer.current), [q.id]);
  const choose = (e) => {
    if (e.target.tagName !== "INPUT" || !tap.current) return;
    tap.current = false; if (last) return;
    clearTimeout(timer.current); timer.current = setTimeout(() => nextRef.current(), 420);
  };
  /* number keys choose an answer, Enter goes on */
  useEffect(() => {
    const key = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const i = "12345".slice(0, order.length).indexOf(e.key);
      if (e.key.length === 1 && i >= 0) { const el = document.getElementById(`a-${i}`); el?.focus(); onAnswer(q.id, order[i]); }
      else if (e.key === "Enter" && !e.repeat && done && !["BUTTON", "A", "INPUT"].includes(document.activeElement?.tagName)) { e.preventDefault(); nextRef.current(); }
    };
    window.addEventListener("keydown", key); return () => window.removeEventListener("keydown", key);
  });
  const lead = short ? (n ? null : "Five short questions about what you do today.") : n ? STORY[q.number] : q.scene;
  return (
    <form className="screen quiz" style={tone(q.skill)} onSubmit={(e) => { e.preventDefault(); if (done) onNext(); }}>
      <div className="wash" aria-hidden="true" />
      <div className="quiz-top">
        <Bloom values={filled} className="only-mob" />
        <span className="stage">{q.stage}</span><span className="count">{n + 1} of {all}</span>
        <div className="track" aria-hidden="true">{[...Array(all)].map((_, i) => <i key={i} className={i <= n ? "on" : ""} />)}</div>
      </div>
      <motion.div className="qa" key={q.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>
        <div className="ask-q">
          {n === 0 && role.group === "leader" && !short && <p className="tip">Some questions are about you. Some are about your team. If you don&apos;t know, say so. That is useful too.</p>}
          {lead && <p className="story">{lead}</p>}
          <h1 id="q-h" tabIndex={-1} data-focus>{q.question}</h1>
        </div>
        <div className="answers" role="radiogroup" aria-labelledby="q-h">
          {answers.map((a, i) => (
            <label className="answer" key={a.i} onPointerDown={() => { tap.current = true; }} onKeyDown={() => { tap.current = false; }} onClick={choose}>
              <input type="radio" id={`a-${i}`} name={q.id} value={a.i} checked={picked === a.i} onChange={() => onAnswer(q.id, a.i)} />
              <span className="key" aria-hidden="true">{picked === a.i ? <Check size={18} strokeWidth={3} /> : <em>{i + 1}</em>}</span><span>{a.text}</span>
            </label>
          ))}
        </div>
      </motion.div>
      <Bloom values={filled} className="grow-b only-desk" />
      <div className="bar">
        <button type="button" className="btn o" onClick={onBack}>Back</button>
        {(done || last) && <button type="submit" className="btn p" disabled={!done}>{last ? (form ? "See my score" : "See my result") : "Next"}</button>}
      </div>
    </form>
  );
}
