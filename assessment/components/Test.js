"use client";
/* The flow: which screen is open, the browser's Back button, saved progress and what gets saved.
   Links: /?s=email (where people came from) · /?role=ceo · /?c=code (private outreach link, no form) · /?again=run (60-day repeat) */
import { useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { roleOf, questionsFor, shuffle, evaluate, ready, compare } from "../lib/engine";
import { BASE, FORM, SOURCES, STORE } from "../lib/site";
import { saveStep } from "../lib/send";
import RoleScreen from "./RoleScreen";
import WorkScreen from "./WorkScreen";
import QuestionScreen from "./QuestionScreen";
import ScoreScreen from "./ScoreScreen";
import ResultScreen from "./ResultScreen";
import RepeatResult from "./RepeatResult";

const uuid = () => globalThis.crypto?.randomUUID?.() ?? "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
const newRun = () => `${new Date().toISOString().slice(0, 10)}_${uuid()}`;
const FIRST = { s: "role" };
const fresh = (link) => ({ run: newRun(), link, source: "website", code: null, first: null, before: null, role: null, title: null, ctx: {}, order: {}, picks: {}, person: { name: "", email: "", trap: "", news: false }, gave: false, times: { opened: new Date().toISOString() }, last: 0, sent: {}, v: FIRST, idx: 0 });
const asked = (d) => (d.role && ready(d.role, d.ctx) ? questionsFor(d.role, d.ctx, !!d.first) : []);
const needsForm = (d) => !d.code && !d.first && !d.gave;

/* The screen asked for, or the furthest one that makes sense with what we know */
function allowed(v, d) {
  if (v.s === "role" || !d.role) return FIRST;
  if (v.s === "work" || !ready(d.role, d.ctx)) return { s: "work" };
  if (FORM === "before" && needsForm(d)) return { s: "form" };
  const open = asked(d).findIndex((q) => d.picks[q.id] === undefined);
  if (v.s === "form") return FORM === "before" ? v : open !== -1 ? { s: "q", n: open } : v;
  if (open !== -1 && (v.s === "result" || v.n > open)) return { s: "q", n: open };
  if (v.s === "result" && needsForm(d)) return { s: "form" };
  return v;
}
const read = () => { try { return JSON.parse(sessionStorage.getItem(STORE)); } catch { return null; } };
/* keep what Next.js stores in the entry: without it, Back would reload the page */
const mark = (how, d) => window.history[how]({ ...window.history.state, mv: { run: d.run, v: d.v, idx: d.idx } }, "");
const ask = (path) => fetch(`${BASE}${path}`, { signal: AbortSignal.timeout(6000) }).then((r) => (r.ok ? r.json() : null)).catch(() => null);

export default function Test() {
  const [d, setD] = useState(null);           // null until the browser has told us where to start
  const cur = useRef(null), moved = useRef(false);
  const set = (next) => { cur.current = next; setD(next); try { sessionStorage.setItem(STORE, JSON.stringify(next)); } catch {} };
  /* remembers when a step first happened and saves it once */
  const step = (name, patch = {}) => { const now = { ...cur.current, ...patch }; if (now.sent[name]) { if (Object.keys(patch).length) set(now); return; } const next = { ...now, times: { ...now.times, [name]: new Date().toISOString() }, sent: { ...now.sent, [name]: true } }; set(next); saveStep(next, name); };

  useEffect(() => {
    let alive = true;
    (async () => {
      if (!cur.current) {
        const p = new URLSearchParams(window.location.search), code = p.get("c"), again = p.get("again"), role = roleOf(p.get("role"))?.key ?? null;
        const link = [code, again, role].filter(Boolean).join("|") || null, saved = read();
        let start;
        if (saved?.run && saved.link === link) { start = { ...saved, v: allowed(saved.v, saved) }; mark("replaceState", start); }
        else {
          start = { ...fresh(link), source: SOURCES.includes(p.get("s")) ? p.get("s") : "website" };
          const old = again ? await ask(`/api/run?again=${encodeURIComponent(again)}`) : null, who = !old && code ? await ask(`/api/link?c=${encodeURIComponent(code)}`) : null;
          if (!alive) return;
          if (old) { start = { ...start, first: again, before: old.picks, role: old.role, ctx: old.ctx, v: { s: "q", n: 0 } }; start.order = Object.fromEntries(asked(start).map((q) => [q.id, shuffle(q.answers.length)])); mark("replaceState", start); }
          else {
            if (who?.ok) start = { ...start, code, source: "email", role: who.role, ctx: who.ctx, person: { ...start.person, name: who.name } };
            mark("replaceState", start);
            if (role && !who?.ok) { start = { ...start, role, v: { s: "work" }, idx: 1 }; mark("pushState", start); }   // the first screen stays one step behind
          }
        }
        set(start);
      }
      document.documentElement.classList.remove("wait");
    })();
    const onPop = (e) => {
      const mv = e.state?.mv, now = cur.current;
      if (!mv || !now) return;
      moved.current = true;
      const next = { ...now, idx: mv.idx, v: mv.run === now.run ? allowed(mv.v, now) : FIRST };
      if (mv.run !== now.run) mark("replaceState", next);
      set(next);
    };
    /* someone leaves in the middle: save how far they got, once for each question */
    const onHide = () => { const now = cur.current; if (document.visibilityState === "hidden" && now?.v.s === "q" && now.last && now.leftAt !== now.last) { set({ ...now, leftAt: now.last }); saveStep(cur.current, "left"); } };
    window.addEventListener("popstate", onPop); document.addEventListener("visibilitychange", onHide);
    return () => { alive = false; window.removeEventListener("popstate", onPop); document.removeEventListener("visibilitychange", onHide); };
  }, []);

  const go = (v, patch = {}) => { moved.current = true; const next = { ...cur.current, ...patch, v, idx: cur.current.idx + 1 }; mark("pushState", next); set(next); };
  const back = () => window.history.back();

  /* another role or other work means other questions, so earlier answers go */
  const pickRole = ({ role, ctx, title }) => { const now = cur.current, same = role === now.role; go({ s: "work" }, { title: title || null, ...(same ? { ctx: { ...now.ctx, ...ctx } } : { role, ctx: ctx ?? {}, order: {}, picks: {}, last: 0 }) }); };
  const begin = (ctx) => {
    const now = cur.current, same = JSON.stringify(ctx) === JSON.stringify(now.ctx) && Object.keys(now.order).length;
    const next = { ...now, ctx }, order = same ? now.order : Object.fromEntries(asked(next).map((q) => [q.id, shuffle(q.answers.length)]));
    go(allowed({ s: "q", n: 0 }, next), { ctx, order, picks: same ? now.picks : {}, times: { ...now.times, role: now.times.role ?? new Date().toISOString() } });
    if (cur.current.v.s === "q") step("started");
  };
  const answer = (id, i) => { const now = cur.current; set({ ...now, picks: { ...now.picks, [id]: i }, last: Math.max(now.last, now.v.n + 1) }); };
  const next = () => {
    const now = cur.current, n = now.v.n;
    if (n < asked(now).length - 1) return go({ s: "q", n: n + 1 });
    step("finished"); go(needsForm(cur.current) ? { s: "form" } : { s: "result" });
  };
  const give = (person) => {
    set({ ...cur.current, person, gave: true });
    if (FORM === "before") return go({ s: "q", n: 0 });
    step("lead"); go({ s: "result" });
  };
  const again = () => { try { sessionStorage.removeItem(STORE); } catch {} window.location.href = `${BASE}/`; };

  const v = d?.v ?? FIRST, at = `${v.s}${v.n ?? ""}`, role = d?.role ? roleOf(d.role) : null;
  const qs = useMemo(() => (d ? asked(d) : []), [d?.role, d?.ctx, d?.first]);
  const result = useMemo(() => (d && !d.first && ["form", "result"].includes(v.s) && qs.length && qs.every((q) => d.picks[q.id] !== undefined) ? evaluate(d) : null), [d?.picks, v.s, qs]);

  /* a new screen starts at the top, with the keyboard and screen reader on its heading */
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector("[data-focus]")?.focus({ preventScroll: true });
  }, [at, d?.run]);

  return (
    <MotionConfig reducedMotion="user">
      {v.s === "role" && <RoleScreen d={d} onPick={pickRole} onBegin={begin} onOther={again} />}
      {v.s === "work" && <WorkScreen role={role} ctx={d.ctx} onStart={begin} onBack={back} />}
      {v.s === "form" && <ScoreScreen result={result} person={d.person} onDone={give} onBack={back} />}
      {v.s === "q" && <QuestionScreen role={role} n={v.n} all={qs.length} q={qs[v.n]} order={d.order[qs[v.n].id]} picked={d.picks[qs[v.n].id]} filled={filled(d, qs)} short={!!d.first} form={needsForm(d)} onAnswer={answer} onNext={next} onBack={back} />}
      {v.s === "result" && (d.first ? <RepeatResult d={d} c={compare({ role: d.role, ctx: d.ctx, before: d.before, now: d.picks })} onStep={step} /> : <ResultScreen d={d} r={result} role={role} onStep={step} onAgain={again} />)}
    </MotionConfig>
  );
}
/* how full each petal is: it grows when its stage begins and is full when both answers are in */
const filled = (d, qs) => qs.reduce((o, q) => { if (d.picks[q.id] !== undefined) o[q.skill] = o[q.skill] || d.first ? 1 : 0.6; return o; }, {});
