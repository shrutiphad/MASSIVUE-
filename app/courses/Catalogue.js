"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Lock, ChevronDown, X, ArrowUpRight, BookOpen, Award, Check } from "lucide-react";
import MV from "../../lib/courses";
import { FIELDS, STAGES } from "../../lib/paths";
import { CERT, NUM } from "../../lib/site";
import { useGate } from "../../components/ui";

/* Explore courses (v4, 28 Dec). Pick your role (ten visible buttons) and how much you use AI (a three-part switch)
   → an even grid of four real courses for that role, the one to start with marked "Start here".
   Below: all 32, the best four open, the rest named but locked behind one email box.
   Styles: courses.css. Spec: EXPLORE-COURSES-V4-PROMPT.md */
const FREE = 4;
const AREAS = [["all", "All subjects"], [MV.AI, "AI & Digital Transformation"], [MV.SUS, "Sustainability & Green Finance"], [MV.SA, "Standalone"]];
const LEVELS = ["Associate", "Practitioner", "Specialist", "Enterprise Leader", "Standalone"];
const STARTER = ["ai-for-non-tech-professionals", "generative-ai-prompt-engineering", "applied-ai-hr-talent-management", "esg-sustainability-fundamentals"];
const SWITCH = ["New to AI", "Using it already", "Going deeper"];   // STAGES 0, 1, 2
const EASE = [0.16, 1, 0.3, 1];
const by = (s) => MV.C.find((c) => c.s === s);

function Card({ c, start }) {
  return (
    <a className={`cs-card${start ? " is-start" : ""}`} href={c.url} target="_blank" rel="noopener">
      {start && <span className="cs-start">Start here</span>}
      <span className="cs-kind"><BookOpen size={17} strokeWidth={2} aria-hidden="true" />Course · {c.m} min</span>
      <h3>{c.n}</h3>
      <p>{c.d}</p>
      {CERT[c.s] && <span className="cs-cert"><Award size={17} strokeWidth={2} aria-hidden="true" /><span>Counts toward {CERT[c.s]}</span></span>}
      <span className="cs-go">View course <ArrowUpRight size={17} aria-hidden="true" /></span>
    </a>
  );
}

export default function Catalogue() {
  const gate = useGate();
  const reduce = useReducedMotion();
  const mail = useRef(null), resH = useRef(null), sw = useRef([]);
  const [role, setRole] = useState(null), [stage, setStage] = useState(0);
  const [anim, setAnim] = useState(false);            // first load is still; only the visitor's own choices animate
  const [q, setQ] = useState(""), [typed, setTyped] = useState("");
  const [area, setArea] = useState("all"), [level, setLevel] = useState("all");

  useEffect(() => {
    const u = new URLSearchParams(window.location.search);
    const v = u.get("q"); if (v) { setQ(v); setTyped(v); }
    const r = u.get("role"); if (r && FIELDS.some((f) => f.k === r)) setRole(r);
  }, []);

  const F = role ? FIELDS.find((f) => f.k === role) : null;
  const shown = (F ? F.p : STARTER).map(by);
  const at = F ? STAGES[stage].at : -1;
  const heading = F ? `4 courses for ${F.r}` : "Good courses to start with";

  const pick = (k) => {
    const next = role === k ? null : k;
    setAnim(true); setRole(next);
    const u = new URL(window.location.href);
    if (next) u.searchParams.set("role", next); else u.searchParams.delete("role");
    window.history.replaceState(null, "", u.pathname + u.search + u.hash);
    /* phone: bring the results heading into view if it is below the screen */
    requestAnimationFrame(() => {
      const h = resH.current; if (!h || window.innerWidth >= 960) return;
      const top = h.getBoundingClientRect().top;
      if (top > window.innerHeight - 60) window.scrollTo({ top: top + window.scrollY - 69 - 20, behavior: reduce ? "auto" : "smooth" });
    });
  };
  const choose = (i) => { setStage(i); sw.current[i]?.focus(); };
  const onSwKey = (e) => {
    const d = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : e.key === "ArrowLeft" || e.key === "ArrowUp" ? -1 : 0;
    if (d) { e.preventDefault(); choose((stage + d + 3) % 3); }
  };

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

  /* nothing searched yet: the four in the grid above are already open, so the list holds the other 28 */
  const ids = shown.map((c) => c.s);
  const rest = !gate.unlocked && !on ? items.filter((c) => !ids.includes(c.s)) : items;
  const open = gate.unlocked ? rest : on ? rest.slice(0, FREE) : [];
  const shut = gate.unlocked ? [] : rest.slice(open.length);
  const clear = () => { setArea("all"); setLevel("all"); setQ(""); setTyped(""); };

  const Row = (c) => (
    <li key={c.s}><a className="cl-row" href={c.url} target="_blank" rel="noopener">
      <span className="cl-l">{c.l}</span><b>{c.n}</b><p>{c.d}</p><small>{c.m} min</small><i aria-hidden="true"><ArrowUpRight size={20} /></i>
    </a></li>
  );
  const groups = gate.unlocked && !q.trim() ? LEVELS.map((l) => [l, open.filter((c) => c.l === l)]).filter(([, g]) => g.length) : null;
  const move = anim && !reduce;

  return (
    <>
      <section className="cs paper" aria-labelledby="cs-h"><div className="wrap">
        <h1 id="cs-h">Find the right course <span className="soft">for your work.</span></h1>
        <p className="cs-lead">Short courses in AI and sustainability, about 80 minutes each. Pick your role to see yours.</p>

        <div className="cs-q">
          <div className="cs-q-role">
            <h2 id="cs-role-h">What do you work in?</h2>
            <div className="cs-roles" role="group" aria-labelledby="cs-role-h">
              {FIELDS.map((f) => (
                <button key={f.k} type="button" className="cs-role" aria-pressed={role === f.k} onClick={() => pick(f.k)}>
                  <Check size={16} strokeWidth={3} aria-hidden="true" />{f.c}
                </button>
              ))}
            </div>
          </div>
          <div className="cs-q-ai">
            <h2 id="cs-ai-h">How much do you use AI?</h2>
            <div className="cs-sw" role="radiogroup" aria-labelledby="cs-ai-h" style={{ "--i": stage }} onKeyDown={onSwKey}>
              <span className="cs-thumb" aria-hidden="true" />
              {SWITCH.map((t, i) => (
                <button key={t} ref={(el) => { sw.current[i] = el; }} type="button" role="radio" aria-checked={stage === i}
                  tabIndex={stage === i ? 0 : -1} onClick={() => choose(i)}>{t}</button>
              ))}
            </div>
          </div>
        </div>

        <div className="cs-res">
          <motion.h2 ref={resH} key={heading} aria-live="polite" initial={move ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.25 }}>{heading}</motion.h2>
          <motion.ul className="cs-grid" key={role || "start"} initial={move ? "h" : false} animate="s" variants={{ s: { transition: { staggerChildren: 0.06 } } }}>
            {shown.map((c, i) => (
              <motion.li key={c.s} variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                <Card c={c} start={i === at} />
              </motion.li>
            ))}
          </motion.ul>
        </div>
      </div></section>

      <section className="cl" aria-labelledby="cl-h"><div className="wrap">
        <header>
          <div className="cl-t">
            <h2 id="cl-h">All {NUM.courses} courses</h2>
            <p>Search by topic, or filter by subject and pathway.</p>
          </div>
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
            {/* names stay readable so it is clear real courses are behind the box; only the description is blurred */}
            <ul onClick={() => mail.current?.focus()}>
              {shut.slice(0, 6).map((c) => (
                <li key={c.s} className="cl-row is-locked"><span className="cl-l">{c.l}</span><b>{c.n}</b><p aria-hidden="true">{c.d}</p><small>{c.m} min</small><i><Lock size={17} aria-label="Locked" /></i></li>
              ))}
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
