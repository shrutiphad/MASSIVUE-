import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { EMAIL, PRIVACY } from "../lib/site";
import { LED } from "../lib/org";
import BackLink from "./BackLink";
import Bloom from "./Bloom";

export default function DetailsScreen({ role, details, onStart, onBack }) {
  const lead = role.journey === "organisation" ? `You'll see where your ${LED[role.key].unit} stands, what could hold it back, and a plan for the first 90 days.` : "You'll see your AI type, what could trip you up, and a four-week plan made for you.";
  const [form, setForm] = useState(details);
  const [errors, setErrors] = useState({});
  const fields = [
    { k: "name", label: "Name", type: "text", auto: "name", bad: (x) => !x && "Please add your name." },
    { k: "email", label: "Email", type: "email", auto: "email", bad: (x) => !EMAIL.test(x) && "Please check this email address." },
  ];
  const submit = (e) => {
    e.preventDefault();
    const clean = { ...form, name: form.name.trim(), email: form.email.trim() };
    const found = Object.fromEntries(fields.map((f) => [f.k, f.bad(clean[f.k])]).filter(([, m]) => m));
    setErrors(found);
    const first = fields.find((f) => found[f.k]);
    if (first) document.getElementById(`f-${first.k}`).focus(); else onStart(clean);
  };
  /* updates build on the latest state: password managers fill both fields at the same moment */
  const type = (k) => (e) => { const v = e.target.value; setForm((f) => ({ ...f, [k]: v })); setErrors((x) => (x[k] ? { ...x, [k]: undefined } : x)); };

  return (
    <div className="screen details">
      <div>
        <BackLink onClick={onBack} />
        <h1 tabIndex={-1} data-focus>Who is this <span className="soft nw">result for?</span></h1>
        <p className="lead">{lead}</p>
        <Bloom className="deco" grow values={{ knowledge: 0.8, daily: 1, checking: 0.55, safe: 0.9, growth: 0.7 }} />
      </div>
      <form className="card" method="post" noValidate onSubmit={submit}>
        {fields.map((f) => (
          <div className="field" key={f.k}>
            <label htmlFor={`f-${f.k}`}>{f.label}</label>
            <input id={`f-${f.k}`} name={f.k} type={f.type} autoComplete={f.auto} maxLength={150} required value={form[f.k]} onChange={type(f.k)}
              aria-invalid={!!errors[f.k]} aria-describedby={errors[f.k] ? `e-${f.k}` : undefined} />
            {errors[f.k] && <p className="err" id={`e-${f.k}`}>{errors[f.k]}</p>}
          </div>
        ))}
        {/* trap for bots: people never see this field */}
        <div className="trap" aria-hidden="true"><label>Leave this empty<input name="mv_note" tabIndex={-1} autoComplete="off" value={form.trap} onChange={type("trap")} /></label></div>
        <button className="btn p">Start the test<ArrowRight size={18} aria-hidden="true" /></button>
        <p className="fine">MASSIVUE may email you about your result and our courses. <a href={PRIVACY} target="_blank" rel="noopener noreferrer">Privacy</a></p>
      </form>
    </div>
  );
}
