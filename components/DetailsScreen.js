import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { EMAIL, PRIVACY } from "../lib/site";
import BackLink from "./BackLink";

export default function DetailsScreen({ student, details, onStart, onBack }) {
  const [form, setForm] = useState(details);
  const [errors, setErrors] = useState({});
  const third = student ? "Course and year" : "Designation";
  const fields = [
    { k: "name", label: "Name", type: "text", auto: "name", bad: (x) => !x && "Please add your name." },
    { k: "email", label: "Email", type: "email", auto: "email", bad: (x) => !EMAIL.test(x) && "Please check this email address." },
    { k: "designation", label: third, type: "text", auto: student ? "off" : "organization-title", bad: (x) => !x && `Please add your ${third.toLowerCase()}.` },
  ];
  const submit = (e) => {
    e.preventDefault();
    const clean = { ...form, name: form.name.trim(), email: form.email.trim(), designation: form.designation.trim() };
    const found = Object.fromEntries(fields.map((f) => [f.k, f.bad(clean[f.k])]).filter(([, m]) => m));
    setErrors(found);
    const first = fields.find((f) => found[f.k]);
    if (first) document.getElementById(`f-${first.k}`).focus(); else onStart(clean);
  };
  const type = (k) => (e) => { setForm({ ...form, [k]: e.target.value }); if (errors[k]) setErrors({ ...errors, [k]: undefined }); };

  return (
    <div className="screen details">
      <div>
        <BackLink onClick={onBack} />
        <h1 tabIndex={-1} data-focus>A few details, <span className="nw">then we start</span></h1>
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
