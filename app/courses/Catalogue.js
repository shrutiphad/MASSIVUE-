"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Search, Lock, ChevronDown, X, ArrowUpRight, BookOpen, Award, Check } from "lucide-react";
import MV from "../../lib/courses";
import { FIELDS, STAGES, pickCourses } from "../../lib/paths";
import { CERT, NUM } from "../../lib/site";
import { useGate } from "../../components/ui";

/* Explore courses (v5, 28 Dec). Two numbered questions, nothing chosen for the visitor: what do you work in,
   how much do you use AI. Each answer changes the four courses below. Below that: all 32, the best four open,
   the rest named but locked behind one email box. Styles: courses.css. Spec: EXPLORE-COURSES-V5-PROMPT.md */
const FREE = 4;
const AREAS = [["all", "All subjects"], [MV.AI, "AI & Digital Transformation"], [MV.SUS, "Sustainability & Green Finance"], [MV.SA, "Standalone"]];
const LEVELS = ["Associate", "Practitioner", "Specialist", "Enterprise Leader", "Standalone"];
const EASE = [0.16, 1, 0.3, 1];
const by = (s) => MV.C.find((c) => c.s === s);

function Card({ c, start }) {
  return (
    <a className={`cs-card${start ? " is-start" : ""}`} href={c.url} target="_blank" rel="noopener">
      {start && <span className="cs-start">Start here</span>}
      <span className="cs-kind"><BookOpen size={17} strokeWidth={2} aria-hidden="true" />{c.l === "Standalone" ? "Short course" : c.l} · {c.m} min</span>
      <h3>{c.n}</h3>
      <p>{c.d}</p>
      {CERT[c.s] && <span className="cs-cert"><Award size={17} strokeWidth={2} aria-hidden="true" /><span>Counts toward {CERT[c.s]}</span></span>}
      <span className="cs-go">View course <ArrowUpRight size={17} aria-hidden="true" /></span>
    </a>
  );
}

/* One question: number (a tick once answered), the question, and a plain "Choose one" */
function Ask({ n, id, done, next, title, help, children, refEl }) {
  return (
    <div className={`cs-ask${done ? " is-done" : ""}${next ? " is-next" : ""}`} ref={refEl}>
      <div className="cs-ask-h">
        <span className="cs-n" aria-hidden="true">{done ? <Check size={18} strokeWidth={3} /> : n}</span>
        <div><h2 id={id}>{title}</h2><p>{help}</p></div>
      </div>
      {children}
    </div>
  );
}

export default function Catalogue() {
  const gate = useGate();
  const reduce = useReducedMotion();
  const mail = useRef(null), res = useRef(null), q1 = useRef(null), q2 = useRef(null);
  const [role, setRole] = useState(null), [stage, setStage] = useState(null);   // both start empty: the visitor chooses
  const [anim, setAnim] = useState(false);            // first load is still; only the visitor's own choices animate
  const [q, setQ] = useState(""), [typed, setTyped] = useState("");
  const [area, setArea] = useState("all"), [level, setLevel] = useState("all");

  useEffect(() => {
    const u = new URLSearchParams(window.location.search);
    const v = u.get("q"); if (v) { setQ(v); setTyped(v); }
    const r = u.get("role"); if (r && FIELDS.some((f) => f.k === r)) setRole(r);
    const l = STAGES.findIndex((x) => x.k === u.get("level")); if (l >= 0) setStage(l);
  }, []);

  const F = role ? FIELDS.find((f) => f.k === role) : null;
  const S = stage === null ? null : STAGES[stage];
  const both = !!F && !!S;
  const shown = pickCourses(role, stage).map(by);
  const head = F ? `4 courses for ${F.r}` : S ? "4 courses" : "Good courses to start with";
  const tail = S ? ` ${S.h}` : "";
  const sub = both ? "Change either answer and the four courses change with it."
    : F ? "Now answer question 2 to match them to your level."
    : S ? "Now answer question 1 to match them to your work."
    : "Answer both questions above to get the four that fit you.";

  /* after an answer, make sure the change can be seen. Phone: question 2, then the courses.
     Laptop: slide down just enough to show the cards, with the questions still on screen. */
  const follow = (el, room) => requestAnimationFrame(() => {
    if (!el) return;
    if (window.innerWidth >= 960) {
      const y = window.scrollY, low = res.current.getBoundingClientRect().bottom + y - window.innerHeight + 24;
      const cap = q1.current.getBoundingClientRect().top + y - 69 - 44, to = Math.min(low, cap);
      if (to > y + 8) window.scrollTo({ top: to, behavior: reduce ? "auto" : "smooth" });
      return;
    }
    const b = el.getBoundingClientRect();
    if (b.top + Math.min(room, b.height) > window.innerHeight) window.scrollTo({ top: b.top + window.scrollY - 69 - 18, behavior: reduce ? "auto" : "smooth" });
  });
  const save = (key, v) => {
    const u = new URL(window.location.href); u.searchParams.set(key, v);
    window.history.replaceState(null, "", u.pathname + u.search + u.hash);
  };
  const pickRole = (k) => { setAnim(true); setRole(k); save("role", k); if (S) follow(res.current, 260); else follow(q2.current, 999); };
  const pickStage = (i) => { setAnim(true); setStage(i); save("level", STAGES[i].k); follow(F || window.innerWidth >= 960 ? res.current : null, 260); };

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
        <p className="cs-lead">Short courses in AI and sustainability, about 80 minutes each. <span className="nw">Answer two questions to see yours.</span></p>

        <div className="cs-q">
          <Ask n={1} id="cs-role-h" title="What do you work in?" help="Choose one." done={!!F} next={!F} refEl={q1}>
            <div className="cs-opts cs-roles" role="group" aria-labelledby="cs-role-h">
              {FIELDS.map((f) => (
                <button key={f.k} type="button" className="cs-opt" aria-pressed={role === f.k} onClick={() => pickRole(f.k)}>{f.c}</button>
              ))}
            </div>
          </Ask>
          <Ask n={2} id="cs-ai-h" title="How much do you use AI?" help={F && !S ? "Now choose one here." : "Choose one."} done={!!S} next={!!F && !S} refEl={q2}>
            <div className="cs-opts cs-levels" role="group" aria-labelledby="cs-ai-h">
              {STAGES.map((x, i) => (
                <button key={x.k} type="button" className="cs-opt" aria-pressed={stage === i} onClick={() => pickStage(i)}><b>{x.t}</b><span>{x.d}</span></button>
              ))}
            </div>
          </Ask>
        </div>

        <div className="cs-res" ref={res}>
          <motion.div className="cs-res-h" key={head + tail} aria-live="polite" initial={move ? { opacity: 0 } : false} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
            <h2>{head}{tail && <span className="soft">{tail}</span>}</h2><p>{sub}</p>
          </motion.div>
          <motion.ul className="cs-grid" key={`${role}-${stage}`} initial={move ? "h" : false} animate="s" variants={{ s: { transition: { staggerChildren: 0.07 } } }}>
            {shown.map((c, i) => (
              <motion.li key={c.s} variants={{ h: { opacity: 0, y: 16 }, s: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } } }}>
                <Card c={c} start={both && i === 0} />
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
