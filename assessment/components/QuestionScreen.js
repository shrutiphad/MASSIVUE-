import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import Bloom from "./Bloom";
import { AREAS } from "../lib/engine";

export default function QuestionScreen({ n, all, question, who, filled, picked, onAnswer, onNext, onBack }) {
  const area = AREAS.find((a) => a.key === question.area).name;
  const last = n === all - 1, done = picked !== undefined;
  /* a tap on an answer moves on by itself; with the keyboard, and on the last question, the button does it */
  const tap = useRef(false), timer = useRef(0);
  useEffect(() => () => clearTimeout(timer.current), [question.id]);
  const choose = (e) => {
    if (e.target.tagName !== "INPUT" || !tap.current) return;
    tap.current = false;
    if (last) return;
    clearTimeout(timer.current);
    timer.current = setTimeout(onNextRef.current, 420);
  };
  const onNextRef = useRef(onNext); onNextRef.current = onNext;
  return (
    <form className="screen quiz" onSubmit={(e) => { e.preventDefault(); if (done) onNext(); }}>
      <div className="quiz-top"><Bloom values={filled} /><span>{area}</span><span>{n + 1} of {all}</span></div>
      <div className="track" aria-hidden="true"><i style={{ width: `${((n + 1) / all) * 100}%` }} /></div>
      <p className="who">Questions for: <b>{who}</b></p>
      <motion.div key={question.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <fieldset className="card">
          <legend><h1 tabIndex={-1} data-focus>{question.q}</h1></legend>
          {question.a.map((a) => (
            <label className="answer" key={a.i} onPointerDown={() => { tap.current = true; }} onKeyDown={() => { tap.current = false; }} onClick={choose}>
              <input type="radio" name={question.id} value={a.i} checked={picked === a.i} onChange={() => onAnswer(question.id, a.s, a.i)} />
              <span>{a.t}</span>
            </label>
          ))}
        </fieldset>
      </motion.div>
      <div className="bar">
        <button type="button" className="btn o" onClick={onBack}>Back</button>
        {(done || last) && <button type="submit" className="btn p" disabled={!done}>{last ? "See my result" : "Next"}</button>}
      </div>
    </form>
  );
}
