"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import MV from "../../lib/courses";
import { CERT } from "../../lib/site";
import { useGate, Reveal } from "../../components/ui";
import { ISearch } from "../../components/Icons";

const FREE = 4;
const AREAS = [["all", "All subjects"], [MV.AI, "AI & Digital Transformation"], [MV.SUS, "Sustainability & Green Finance"], [MV.SA, "Standalone"]];
const LEVELS = ["all", "Associate", "Practitioner", "Specialist", "Enterprise Leader"];
const SUGGEST = ["HR manager, new to AI", "Finance and banking", "I lead a team", "Student interested in ESG", "Project manager"];

export default function Catalogue() {
  const gate = useGate();
  const [q, setQ] = useState(""), [typed, setTyped] = useState("");
  const [area, setArea] = useState("all"), [level, setLevel] = useState("all");
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("q"); if (v) { setQ(v); setTyped(v); } }, []);

  const { items, note, why } = useMemo(() => {
    let list = MV.C.filter((c) => (area === "all" || c.a === area) && (level === "all" || c.l === level));
    let note = "", why = {};
    if (q.trim()) {
      const r = MV.recommend(q, 99);
      const hits = r.all.filter((x) => x.s > 0);
      if (hits.length) {
        hits.forEach((h) => { why[h.c.s] = MV.why(h, r.concepts); });
        const top = hits.map((h) => h.c).filter((c) => list.includes(c));
        list = top.concat(list.filter((c) => !top.includes(c)));
        note = `Best matches for “${q}” first.`;
      } else note = `No close match for “${q}”. Showing all courses.`;
    }
    return { items: list, note, why };
  }, [q, area, level]);

  const open = gate.unlocked ? items : items.slice(0, FREE);
  const shut = gate.unlocked ? [] : items.slice(FREE);

  return (
    <>
      <section className="hero paper" style={{ paddingBottom: 36 }}><div className="wrap">
        <Reveal><span className="kick"><i />All courses</span></Reveal>
        <Reveal delay={0.05}><h1 style={{ fontSize: "clamp(2.1rem,6vw,3.8rem)" }}>32 micro-credentials. <span className="it">Find yours in seconds.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead">Type your role or what you want to learn. We put the best matches first.</p></Reveal>
        <Reveal delay={0.15}>
          <form className="sbox" style={{ marginTop: 26 }} onSubmit={(e) => { e.preventDefault(); setQ(typed); }}>
            <ISearch /><label className="sr" htmlFor="cq">Search courses</label>
            <input id="cq" type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="e.g. HR manager, new to AI" />
            <button className="btn p" type="submit">Search</button>
          </form>
          <div className="chips">{SUGGEST.map((s) => <button key={s} className="chip" onClick={() => { setTyped(s); setQ(s); }}>{s}</button>)}</div>
        </Reveal>
      </div></section>

      <section className="sec" style={{ paddingTop: 28 }}><div className="wrap">
        <div className="chips" style={{ marginTop: 0 }}>{AREAS.map(([k, t]) => <button key={k} className={`chip${area === k ? " on" : ""}`} onClick={() => setArea(k)}>{t}</button>)}</div>
        <div className="chips">{LEVELS.map((l) => <button key={l} className={`chip${level === l ? " on" : ""}`} onClick={() => setLevel(l)}>{l === "all" ? "All levels" : l}</button>)}</div>
        <p className="mut" style={{ marginTop: 18, fontSize: ".92rem" }}>{note} {items.length} course{items.length === 1 ? "" : "s"}.</p>

        <div className="clist">
          <AnimatePresence mode="popLayout">
            {open.map((c, i) => (
              <motion.a layout key={c.s} className="cc" href={c.url} target="_blank" rel="noopener"
                initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.03 }}>
                <span className="lvl">{c.l}</span><b>{c.n}</b><p>{c.d}</p>
                {why[c.s] && <span className="why">{why[c.s]}</span>}
                <small>{c.a === MV.SA ? "Standalone course" : c.a} · about {c.m} min{CERT[c.s] ? " · counts toward " + CERT[c.s] : ""}</small>
              </motion.a>
            ))}
            {shut.slice(0, 3).map((c) => (
              <div key={"l" + c.s} className="cc lock" aria-hidden="true"><span className="lvl">{c.l}</span><b>{c.n}</b><p>{c.d}</p><small>{c.a}</small></div>
            ))}
          </AnimatePresence>
        </div>

        {shut.length > 0 && (
          <Reveal className="gatebar"><h3>{shut.length} more courses</h3><p>Enter your email to see every course and get the course guide.</p>
            <button className="btn p" onClick={() => gate.ask("See all 32 courses")}>Show all courses</button></Reveal>
        )}
      </div></section>
    </>
  );
}
