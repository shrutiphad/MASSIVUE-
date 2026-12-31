import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { asksOf, LISTS, nameOf } from "../lib/engine";
import BackLink from "./BackLink";

const HEAD = { stream: "What do you study?", place: "Where do you work?", industry: "What industry are you in?" };
const LEGEND = { industry: "Industry", field: "Your work" };

export default function WorkScreen({ role, ctx, onStart, onBack }) {
  const asks = asksOf(role.key), two = asks.length > 1;
  const [c, setC] = useState(() => Object.fromEntries(asks.filter((k) => ctx[k]).map((k) => [k, ctx[k]])));
  /* phone, two lists: one at a time. We start at the first one that is still open */
  const [now, setNow] = useState(() => asks.find((k) => !ctx[k]) ?? asks[0]);
  const all = asks.every((k) => c[k]);
  const choose = (k, v) => { const x = { ...c, [k]: v }; setC(x); if (two && k === "industry" && !x.field) setNow("field"); };
  return (
    <form className={`screen work${two ? " two-lists" : ""}`} onSubmit={(e) => { e.preventDefault(); if (all) onStart(c); }}>
      <BackLink onClick={onBack} />
      <h1 tabIndex={-1} data-focus>{two ? "What kind of work do you do?" : HEAD[asks[0]]}</h1>
      <p className="lead">Your questions will be about this.</p>
      <div className="lists">
        {asks.map((k, i) => (
          <fieldset key={k} className={`card${two && now !== k ? " shut" : ""}${i && !c[asks[0]] && !c[k] ? " later" : ""}`}>
            <legend className={two ? "" : "sr"}>{two ? LEGEND[k] : HEAD[k]}</legend>
            {two && now !== k && c[k] && <button type="button" className="chosen" onClick={() => setNow(k)}><b>{nameOf(k, c[k])}</b><span>Change</span></button>}
            <div className="pills">
              {LISTS[k].map((x) => (
                <label key={x.key} className={`pill${c[k] === x.key ? " on" : ""}`}><input type="radio" name={k} value={x.key} checked={c[k] === x.key} onChange={() => choose(k, x.key)} />{x.name}</label>
              ))}
            </div>
          </fieldset>
        ))}
      </div>
      <div className="bar"><button className="btn p" disabled={!all}>Start the test<ArrowRight size={18} aria-hidden="true" /></button></div>
    </form>
  );
}
