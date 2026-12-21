"use client";
import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Lock, ChevronDown, X } from "lucide-react";
import MV from "../../lib/courses";
import { CERT, NUM } from "../../lib/site";
import { useGate, Reveal } from "../../components/ui";

/* Course catalogue (WHY-COURSES-REVAMP Part B). Same search, ranking, filters, free cards and email gate as before;
   new layout: paper hero with a large search box, sticky filter bar, subject-coloured cards, blurred locked cards, navy gate card. */
const FREE = 4;
const AREAS = [["all", "All subjects"], [MV.AI, "AI & Digital Transformation"], [MV.SUS, "Sustainability & Green Finance"], [MV.SA, "Standalone"]];
const LEVELS = ["all", "Associate", "Practitioner", "Specialist", "Enterprise Leader"];
const SUGGEST = ["HR manager, new to AI", "Finance and banking", "I lead a team", "Student interested in ESG", "Project manager"];
const TONE = { [MV.AI]: "blue", [MV.SUS]: "green", [MV.SA]: "amber" };
const levelLabel = (l) => (l === "all" ? "All pathways" : l);

export default function Catalogue() {
  const gate = useGate();
  const [q, setQ] = useState(""), [typed, setTyped] = useState("");
  const [area, setArea] = useState("all"), [level, setLevel] = useState("all");
  const [sheet, setSheet] = useState(null);           // phone bottom sheet: "area" | "level" | null
  useEffect(() => { const v = new URLSearchParams(window.location.search).get("q"); if (v) { setQ(v); setTyped(v); } }, []);
  useEffect(() => {
    if (!sheet) return;
    const k = (e) => e.key === "Escape" && setSheet(null);
    window.addEventListener("keydown", k);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", k); document.body.style.overflow = ""; };
  }, [sheet]);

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
  /* laptop shows locked cards only up to a full row of three; the extra one is hidden there */
  const lockFull = (open.length + 3) % 3 === 0 ? -1 : 3 - ((open.length + 3) % 3);
  const count = `${items.length} course${items.length === 1 ? "" : "s"}`;
  const clear = () => { setArea("all"); setLevel("all"); };

  const areaChips = AREAS.map(([k, t]) => (
    <button key={k} type="button" className={`cat-chip${area === k ? " on" : ""}`} aria-pressed={area === k} onClick={() => { setArea(k); setSheet(null); }}>{t}</button>
  ));
  const levelChips = LEVELS.map((l) => (
    <button key={l} type="button" className={`cat-chip${level === l ? " on" : ""}`} aria-pressed={level === l} onClick={() => { setLevel(l); setSheet(null); }}>{levelLabel(l)}</button>
  ));

  return (
    <>
      {/* a div, not a section, so phones don't stretch it to a full screen: the search stays in the first view */}
      <div className="cat-hero"><div className="wrap">
        <Reveal delay={0.05}><h1><span className="cat-l1">{NUM.courses} micro-credentials.</span> <span className="soft">Find yours in seconds.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="cat-lead">Type your role or what you want to learn. We put the best matches first.</p></Reveal>
        <Reveal delay={0.15}>
          <form className="cat-search" role="search" onSubmit={(e) => { e.preventDefault(); setQ(typed); }}>
            <Search className="cat-search-i" size={22} strokeWidth={2} aria-hidden="true" />
            <label className="sr" htmlFor="cq">Search courses</label>
            <input id="cq" type="search" value={typed} onChange={(e) => setTyped(e.target.value)} placeholder="e.g. HR manager, new to AI" />
            <button className="btn p" type="submit">Search</button>
          </form>
          <div className="cat-sugg">{SUGGEST.map((s) => <button key={s} type="button" className="cat-chip ghost" onClick={() => { setTyped(s); setQ(s); }}>{s}</button>)}</div>
        </Reveal>
      </div></div>

      <section className="cat-sec" aria-label="Courses">
        <div className="cat-bar">
          <div className="wrap cat-bar-in">
            {/* laptop: every chip in view */}
            <div className="cat-chips only-desk" aria-label="Subject">{areaChips}</div>
            <div className="cat-chips only-desk" aria-label="Pathway">{levelChips}</div>
            <span className="cat-count only-desk" aria-live="polite">{count}</span>
            {/* phone: two buttons that open a sheet */}
            <div className="cat-pick only-mob">
              <button type="button" className={`cat-dd${area !== "all" ? " set" : ""}`} onClick={() => setSheet("area")} aria-haspopup="dialog">
                <span>{area === "all" ? "Subject" : AREAS.find(([k]) => k === area)[1]}</span><ChevronDown size={16} aria-hidden="true" />
              </button>
              <button type="button" className={`cat-dd${level !== "all" ? " set" : ""}`} onClick={() => setSheet("level")} aria-haspopup="dialog">
                <span>{level === "all" ? "Pathway" : level}</span><ChevronDown size={16} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        <div className="wrap">
          <p className="cat-note"><span className="only-mob-inline">{count}. </span>{note}</p>

          {items.length === 0 ? (
            <div className="cat-empty">
              <p>No courses match these filters.</p>
              <button type="button" className="btn o" onClick={clear}>Clear filters</button>
            </div>
          ) : (
            <div className="cat-grid">
              <AnimatePresence mode="popLayout">
                {open.map((c, i) => (
                  <motion.a layout key={c.s} className="cat-card" data-tone={TONE[c.a]} href={c.url} target="_blank" rel="noopener"
                    initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.4, delay: Math.min(i, 8) * 0.03 }}>
                    <span className="cat-lvl">{c.l}</span>
                    <b className="cat-t">{c.n}</b>
                    <p className="cat-d">{c.d}</p>
                    {why[c.s] && <span className="cat-why">{why[c.s]}</span>}
                    <small className="cat-meta">{c.a === MV.SA ? "Standalone course" : c.a} · about {c.m} min{CERT[c.s] ? " · counts toward " + CERT[c.s] : ""}</small>
                  </motion.a>
                ))}
                {shut.slice(0, 3).map((c, k) => (
                  <motion.div layout key={"l" + c.s} className={`cat-card cat-lock${k === lockFull ? " cat-lock-x" : ""}`} data-tone={TONE[c.a]} aria-hidden="true"
                    initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="cat-blur"><span className="cat-lvl">{c.l}</span><b className="cat-t">{c.n}</b><p className="cat-d">{c.d}</p><small className="cat-meta">{c.a}</small></div>
                    <span className="cat-lock-i"><Lock size={20} strokeWidth={2} /></span>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}

          {shut.length > 0 && (
            <Reveal className="cat-gate">
              <div><h3>{shut.length} more courses</h3><p>Enter your email to see every course and get the course guide.</p></div>
              <button className="btn w" onClick={() => gate.ask(`See all ${NUM.courses} courses`)}>Show all courses</button>
            </Reveal>
          )}
        </div>
      </section>

      <AnimatePresence>
        {sheet && (
          <motion.div className="cat-sheet-bg" key="bg" onClick={() => setSheet(null)}
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="cat-sheet" role="dialog" aria-modal="true" aria-label={sheet === "area" ? "Choose a subject" : "Choose a pathway"}
              onClick={(e) => e.stopPropagation()}
              initial={{ y: "100%" }} animate={{ y: 0 }} exit={{ y: "100%" }} transition={{ type: "spring", stiffness: 380, damping: 36 }}>
              <div className="cat-sheet-top">
                <h3>{sheet === "area" ? "Subject" : "Pathway"}</h3>
                <button type="button" className="cat-x" onClick={() => setSheet(null)} aria-label="Close"><X size={20} /></button>
              </div>
              <div className="cat-sheet-chips">{sheet === "area" ? areaChips : levelChips}</div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
