/* The real score first, then name and email for the reasons behind it. Only for visitors without a private link */
import { useEffect, useState } from "react";
import { animate, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { EMAIL, FORM, PRIVACY } from "../lib/site";
import BackLink from "./BackLink";
import Bloom from "./Bloom";

function Count({ to }) {
  const still = useReducedMotion(), [n, setN] = useState(still ? to : 0);
  useEffect(() => { if (still) { setN(to); return; } const a = animate(0, to, { duration: 1.1, ease: [0.16, 1, 0.3, 1], onUpdate: (x) => setN(Math.round(x)) }); return () => a.stop(); }, [to, still]);
  return <b aria-label={String(to)}>{n}</b>;
}
export const bloom = (r, k) => Object.fromEntries(r.skills.map((s) => [s.key, Math.max(0.14, s[k])]));

export default function ScoreScreen({ result: r, person, onDone, onBack }) {
  const [form, setForm] = useState(person), [errors, setErrors] = useState({});
  const fields = [
    { k: "name", label: "First name", type: "text", auto: "given-name", bad: (x) => !x && "Please add your first name." },
    { k: "email", label: "Work or college email", type: "email", auto: "email", bad: (x) => !EMAIL.test(x) && "Please check this email address." },
  ];
  const submit = (e) => {
    e.preventDefault();
    const clean = { ...form, name: form.name.trim(), email: form.email.trim() };
    const found = Object.fromEntries(fields.map((f) => [f.k, f.bad(clean[f.k])]).filter(([, m]) => m));
    setErrors(found);
    const first = fields.find((f) => found[f.k]);
    if (first) document.getElementById(`f-${first.k}`).focus(); else onDone(clean);
  };
  /* updates build on the latest state: password managers fill both fields at the same moment */
  const type = (k) => (e) => { const v = e.target.type === "checkbox" ? e.target.checked : e.target.value; setForm((f) => ({ ...f, [k]: v })); setErrors((x) => (x[k] ? { ...x, [k]: undefined } : x)); };
  return (
    <div className="screen score">
      <div className="score-l">
        {r ? <>
          <h1 tabIndex={-1} data-focus aria-label={`You scored ${r.main} out of 100. That's ${r.level.name}.`}>You scored {r.main}. That&apos;s {r.level.name}.</h1>
          <div className={`nums${r.leader ? " duo" : ""}`}>
            <div><Bloom grow values={bloom(r, "v")} /><p><Count to={r.main} /><span>{r.leader ? "You" : "out of 100"}</span></p></div>
            {r.leader && <div><Bloom grow values={bloom(r, "t")} /><p>{r.known ? <Count to={r.team} /> : <b>?</b>}<span>Your {r.unit}, {r.known ? "as you see it" : "not known yet"}</span></p></div>}
          </div>
          <p className="lead">Your full result shows your best answer, the one to fix first and your next three steps.</p>
        </> : <h1 tabIndex={-1} data-focus>Who is this result for?</h1>}
      </div>
      <form method="post" noValidate onSubmit={submit}>
        {fields.map((f) => (
          <div className="field" key={f.k}>
            <label htmlFor={`f-${f.k}`}>{f.label}</label>
            <input id={`f-${f.k}`} name={f.k} type={f.type} autoComplete={f.auto} maxLength={f.k === "name" ? 60 : 150} required value={form[f.k]} onChange={type(f.k)} aria-invalid={!!errors[f.k]} aria-describedby={errors[f.k] ? `e-${f.k}` : undefined} />
            {errors[f.k] && <p className="err" id={`e-${f.k}`}>{errors[f.k]}</p>}
          </div>
        ))}
        <label className="tick"><input type="checkbox" checked={form.news} onChange={type("news")} /><span>Send me course news and offers too</span></label>
        {/* trap for bots: people never see this field */}
        <div className="trap" aria-hidden="true"><label>Leave this empty<input name="mv_note" tabIndex={-1} autoComplete="off" value={form.trap} onChange={type("trap")} /></label></div>
        <button className="btn p">{FORM === "after" ? "Show my full result" : "Start the test"}<ArrowRight size={18} aria-hidden="true" /></button>
        <BackLink onClick={onBack} />
        <p className="fine">We may send you a few emails about your result. You can stop them at any time. <a href={PRIVACY} target="_blank" rel="noopener noreferrer">Privacy</a></p>
      </form>
    </div>
  );
}
