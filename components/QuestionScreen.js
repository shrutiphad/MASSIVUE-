import { motion } from "framer-motion";
import { AREAS } from "../lib/engine";

export default function QuestionScreen({ n, all, question, picked, onAnswer, onNext, onBack }) {
  const area = AREAS.find((a) => a.key === question.area).name;
  const last = n === all - 1, done = picked !== undefined;
  return (
    <form className="screen quiz" onSubmit={(e) => { e.preventDefault(); if (done) onNext(); }}>
      <div className="quiz-top"><span>{area}</span><span>{n + 1} of {all}</span></div>
      <div className="track" aria-hidden="true"><i style={{ width: `${((n + 1) / all) * 100}%` }} /></div>
      <motion.div key={question.id} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.25 }}>
        <fieldset className="card">
          <legend><h1 tabIndex={-1} data-focus>{question.q}</h1></legend>
          {question.a.map((a) => (
            <label className="answer" key={a.i}>
              <input type="radio" name={question.id} value={a.i} checked={picked === a.i} onChange={() => onAnswer(question.id, a.s, a.i)} />
              <span>{a.t}</span>
            </label>
          ))}
        </fieldset>
      </motion.div>
      <div className="bar">
        <button type="button" className="btn o" onClick={onBack}>Back</button>
        <button type="submit" className="btn p" disabled={!done}>{last ? "See my result" : "Next"}</button>
      </div>
    </form>
  );
}
