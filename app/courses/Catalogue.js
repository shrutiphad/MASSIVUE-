"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Lock, ChevronDown, X, ArrowUpRight } from "lucide-react";
import MV from "../../lib/courses";
import { FIELDS, STAGES } from "../../lib/paths";
import { CERT, NUM } from "../../lib/site";
import { useGate } from "../../components/ui";

/* Explore courses (v3, 23 Dec). One sentence → a path of four real courses, open to everyone.
   Everything else sits below: search and filter show the best four, the rest is blurred behind one email box.
   Styles: courses.css. Spec: WHY-COURSES-V3-PROMPT.md */
const FREE = 4;
const AREAS = [["all", "All subjects"], [MV.AI, "AI & Digital Transformation"], [MV.SUS, "Sustainability & Green Finance"], [MV.SA, "Standalone"]];
const LEVELS = ["Associate", "Practitioner", "Specialist", "Enterprise Leader", "Standalone"];
const by = (s) => MV.C.find((c) => c.s === s);

/* a phrase in the sentence: looks like text, opens the phone's or laptop's own picker */
function Pick({ label, value, onChange, options }) {
  const cur = options.find((o) => o.k === value);
  return (
    <span className="cs-pick"><span aria-hidden="true">{cur.t}<ChevronDown strokeWidth={2.6} /></span>
      <select aria-label={label} value={value} onChange={(e) => onChange(e.target.value)}>{options.map((o) => <option key={o.k} value={o.k}>{o.t}</option>)}</select>
    </span>
  );
}

export default function Catalogue() {
  const gate = useGate();
  const reduce = useReducedMotion();
  const mail = useRef(null);
  const [field, setField] = useState("hr"), [stage, setStage] = useState("new");
  const [q, setQ] = useState(""), [typed, setTyped] = useState("");
  const [area, setArea] = useState("all"), [level, setLevel] = useState("all");
  const [ready, setReady] = useState(false);          // first paint is still; later choices animate in
  useEffect(() => { setReady(true); const v = new URLSearchParams(window.location.search).get("q"); if (v) { setQ(v); setTyped(v); } }, []);

  const F = FIELDS.find((f) => f.k === field), at = STAGES.find((s) => s.k === stage).at;
  const path = F.p.map(by);

  const { items, note, on } = useMemo(() => {
    const on = !!q.trim() || area !== "all" || level !== "all";
    let list = MV.C.filter((c) => (area === "all" || c.a === area) && (level === "all" || c.l === level)), note = "";
    if (q.trim()) {
      const hits = MV.recommend(q, 99).all.filter((x) => x.s > 0).map((h) => h.c).filter((c) => list.includes(c));
      if (hits.length) { list = hits.concat(list.filter((c) => !hits.includes(c))); note = `Best matches for “${q}” first`; }
      else note = `No close match for “${q}”`;
    }
    return { items: list, note, on };
  }, [q, area, level]);

  /* nothing searched yet: the four on the path are already open, so the list holds the other 28 */
  const rest = !gate.unlocked && !on ? items.filter((c) => !F.p.includes(c.s)) : items;
  const open = gate.unlocked ? rest : on ? rest.slice(0, FREE) : [];
  const shut = gate.unlocked ? [] : rest.slice(open.length);
  const clear = () => { setArea("all"); setLevel("all"); setQ(""); setTyped(""); };

  const Row = (c) => (
    <li key={c.s}><a className="cl-row" href={c.url} target="_blank" rel="noopener">
      <span className="cl-l">{c.l}</span><b>{c.n}</b><p>{c.d}</p><small>{c.m} min</small><i aria-hidden="true"><ArrowUpRight size={20} /></i>
    </a></li>
  );
  const groups = gate.unlocked && !q.trim() ? LEVELS.map((l) => [l, open.filter((c) => c.l === l)]).filter(([, g]) => g.length) : null;

  return (
    <>
      <section className="cs paper" aria-labelledby="cs-h"><div className="wrap">
        <h1 id="cs-h">Find your course <span className="soft">in one sentence.</span></h1>
        <p className="cs-say">{F.lead || "I work in"} <Pick label="Your field" value={field} onChange={setField} options={FIELDS} /> and I&apos;m <Pick label="Your experience with AI" value={stage} onChange={setStage} options={STAGES} />.</p>

        <motion.ol className="cs-path" key={field} aria-label="Your suggested path" style={{ "--at": at }}
          initial={reduce || !ready ? false : "h"} animate="s" variants={{ s: { transition: { staggerChildren: 0.09 } } }}>
          {path.map((c, i) => (
            <motion.li key={c.s} className={i === at ? "now" : i < at ? "past" : "next"} variants={{ h: { opacity: 0, y: 26 }, s: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } } }}>
              <a href={c.url} target="_blank" rel="noopener">
                <span className="cs-tag">{i === at ? "Start here" : i < at ? "Skip if you know this" : c.l}</span>
                <h2>{c.n}</h2>
                <div className="cs-more"><div><p>{c.d}</p>
                  <small>About {c.m} minutes{CERT[c.s] ? `, counts toward ${CERT[c.s]}` : ""}</small></div></div>
                <span className="cs-go">View course <ArrowUpRight size={18} aria-hidden="true" /></span>
              </a>
            </motion.li>
          ))}
        </motion.ol>
      </div></section>

      <section className="cl" aria-labelledby="cl-h"><div className="wrap">
        <header>
          <h2 id="cl-h">{gate.unlocked ? `All ${NUM.courses} courses` : <>Or look for <span className="soft">something specific.</span></>}</h2>
          <form role="search" onSubmit={(e) => { e.preventDefault(); setQ(typed); }}>
            <Search size={20} aria-hidden="true" />
            <label className="sr" htmlFor="cq">Search courses</label>
            <input id="cq" type="search" enterKeyHint="search" value={typed} placeholder="e.g. carbon, project management" onChange={(e) => { setTyped(e.target.value); if (!e.target.value) setQ(""); }} />
            <button type="submit">Search</button>
          </form>
          <div className="cl-f">
            <label><span className="sr">Subject</span><select value={area} onChange={(e) => setArea(e.target.value)}>{AREAS.map(([k, t]) => <option key={k} value={k}>{t}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></label>
            <label><span className="sr">Pathway</span><select value={level} onChange={(e) => setLevel(e.target.value)}><option value="all">All pathways</option>{LEVELS.slice(0, 4).map((l) => <option key={l}>{l}</option>)}</select><ChevronDown size={16} aria-hidden="true" /></label>
            {on && <button type="button" onClick={clear}>Clear <X size={15} aria-hidden="true" /></button>}
            <p aria-live="polite">{on ? `${items.length} course${items.length === 1 ? "" : "s"}${note ? ". " + note : ""}` : ""}</p>
          </div>
        </header>

        {items.length === 0 ? <p className="cl-none">No courses match these filters. <button type="button" onClick={clear}>Clear filters</button></p>
          : groups ? groups.map(([l, g]) => (
            <div className="cl-g" key={l}><h3>{l} <span>{g.length}</span></h3><ul>{g.map(Row)}</ul></div>
          )) : open.length > 0 && <ul className="cl-list">{open.map(Row)}</ul>}

        {shut.length > 0 && (
          <div className="cl-shut">
            <ul aria-hidden="true" onClick={() => mail.current?.focus()}>
              {shut.slice(0, 6).map((c) => <li key={c.s} className="cl-row"><span className="cl-l">{c.l}</span><b>{c.n}</b><p>{c.d}</p><small>{c.m} min</small></li>)}
            </ul>
            <div className="cl-gate">
              <Lock size={22} aria-hidden="true" />
              <h3>{shut.length} more course{shut.length === 1 ? "" : "s"}</h3>
              <p>Enter your email once to open all {NUM.courses}.</p>
              <form onSubmit={(e) => { e.preventDefault(); gate.unlock(mail.current.value.trim()); }}>
                <label className="sr" htmlFor="cat-e">Email</label>
                <input id="cat-e" ref={mail} type="email" required autoComplete="email" placeholder="you@company.com" />
                <button className="btn w" type="submit">Open all courses</button>
              </form>
              <small>No spam. Unsubscribe any time.</small>
            </div>
          </div>
        )}
      </div></section>
    </>
  );
}
