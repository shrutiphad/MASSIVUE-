"use client";
/* The flow: which screen is open, the browser's Back button, saved progress and the two lead calls. */
import { useEffect, useMemo, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import { roleOf, ownList, questionsFor, mixAnswers, getResult } from "../lib/engine";
import { BASE, STORE } from "../lib/site";
import RoleScreen from "./RoleScreen";
import OwnScreen from "./OwnScreen";
import DetailsScreen from "./DetailsScreen";
import QuestionScreen from "./QuestionScreen";
import ResultScreen from "./ResultScreen";
import OrgResult from "./OrgResult";

const newId = () => globalThis.crypto?.randomUUID?.() ??
  "xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx".replace(/x/g, () => Math.floor(Math.random() * 16).toString(16));
const FIRST = { s: "role" };
const fresh = (link) => ({ run: newId(), link, role: null, own: null, title: null, details: { name: "", email: "", trap: "" }, questions: null, answers: {}, sent: {}, v: FIRST, idx: 0 });

/* The screen asked for, or the furthest one that makes sense with what we know */
function allowed(v, d) {
  if (v.s === "role" || !d.role) return FIRST;
  const role = roleOf(d.role);
  if (v.s === "own") return role.ask ? v : { s: "details" };
  if (role.ask && !d.own) return { s: "own" };
  if (v.s === "details" || !d.questions) return { s: "details" };
  const open = d.questions.findIndex((q) => !d.answers[q.id]);
  if (open !== -1 && (v.s === "result" || v.n > open)) return { s: "q", n: open };
  return v;
}

const read = () => { try { return JSON.parse(sessionStorage.getItem(STORE)); } catch { return null; } };
/* keep what Next.js stores in the entry: without it, Back would reload the page */
const mark = (how, d) => window.history[how]({ ...window.history.state, mv: { run: d.run, v: d.v, idx: d.idx } }, "");
const resultOf = (d) => getResult({ role: roleOf(d.role), own: d.own, questions: d.questions, answers: d.answers });

/* Never holds the visitor up: if it fails, the server has logged it and the test goes on */
function sendLead(d, stage, r) {
  const { trap, ...person } = d.details;
  fetch(`${BASE}/api/lead`, {
    method: "POST", keepalive: true, headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      id: d.run, stage, ...person, trap, role: d.role, own: d.own, title: d.title,
      total: r?.total ?? null, level: r?.level.name ?? null,
      areas: r ? Object.fromEntries(r.areas.map((a) => [a.key, a.score])) : null,
      lowest: r?.lowest.key ?? null, courses: r?.courses.map((c) => c.slug) ?? null,
      page: window.location.pathname, time: new Date().toISOString(),
    }),
  }).catch(() => {});
}

export default function Test() {
  const [d, setD] = useState(null);           // null until the browser has told us where to start
  const cur = useRef(null);
  const moved = useRef(false);
  const set = (next) => { cur.current = next; setD(next); try { sessionStorage.setItem(STORE, JSON.stringify(next)); } catch {} };

  useEffect(() => {
    if (!cur.current) {
      const asked = new URLSearchParams(window.location.search).get("role");
      const link = ownRole(asked);
      const saved = read();
      let start;
      if (saved?.run && saved.link === link) {
        start = { ...saved, v: allowed(saved.v, saved) };
        mark("replaceState", start);
      } else {
        start = fresh(link);
        mark("replaceState", start);
        if (link) {                            // the role screen stays one step behind, so Back can change the role
          start = { ...start, role: link, v: { s: roleOf(link).ask ? "own" : "details" }, idx: 1 };
          mark("pushState", start);
        }
      }
      set(start);
      document.documentElement.classList.remove("wait");
    }
    const onPop = (e) => {
      const mv = e.state?.mv, now = cur.current;
      if (!mv) return;
      moved.current = true;
      const next = { ...now, idx: mv.idx, v: mv.run === now.run ? allowed(mv.v, now) : FIRST };
      if (mv.run !== now.run) mark("replaceState", next);
      set(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const go = (v, patch = {}) => {
    moved.current = true;
    const next = { ...cur.current, ...patch, v, idx: cur.current.idx + 1 };
    mark("pushState", next);
    set(next);
  };
  const back = () => window.history.back();

  /* another role or field means other questions, so earlier answers go */
  const pickRole = ({ role: key, own, title }) => {
    const now = cur.current, same = key === now.role && (!own || own === now.own);
    /* a title such as "HR manager" already tells us the field, so that screen is skipped */
    go({ s: roleOf(key).ask && !own ? "own" : "details" }, { title: title || null, ...(same ? {} : { role: key, own: own ?? null, questions: null, answers: {} }) });
  };
  const pickOwn = (key) => go({ s: "details" }, key === cur.current.own ? {} : { own: key, questions: null, answers: {} });
  const start = (details) => {
    const now = { ...cur.current, details };
    const sig = JSON.stringify([details, now.role, now.own]);
    if (now.sent.start !== sig) sendLead(now, "start");
    go({ s: "q", n: 0 }, {
      details, sent: { ...now.sent, start: sig },
      questions: now.questions ?? mixAnswers(questionsFor(roleOf(now.role), now.own)),
    });
  };
  const answer = (id, s, i) => { const now = cur.current; set({ ...now, answers: { ...now.answers, [id]: s }, picked: { ...now.picked, [id]: i } }); };
  const next = () => {
    const now = cur.current, n = now.v.n;
    if (n < now.questions.length - 1) return go({ s: "q", n: n + 1 });
    const sig = JSON.stringify([now.details, now.role, now.own, now.answers]);
    if (now.sent.done !== sig) sendLead(now, "done", resultOf(now));
    go({ s: "result" }, { sent: { ...now.sent, done: sig } });
  };
  const again = () => {
    const steps = cur.current.idx;
    try { sessionStorage.removeItem(STORE); } catch {}
    moved.current = true;
    set(fresh(cur.current.link));
    if (steps) window.history.go(-steps); else mark("replaceState", cur.current);
  };

  const v = d?.v ?? FIRST, at = `${v.s}${v.n ?? ""}`;
  const result = useMemo(() => (v.s === "result" ? resultOf(d) : null), [d, v.s]);

  /* a new screen starts at the top, with the keyboard and screen reader on its heading */
  useEffect(() => {
    if (!moved.current) return;
    window.scrollTo({ top: 0, behavior: "instant" });
    document.querySelector("[data-focus]")?.focus({ preventScroll: true });
  }, [at, d?.run]);

  const role = d?.role ? roleOf(d.role) : null;
  const Result = role?.journey === "organisation" ? OrgResult : ResultScreen;
  return (
    <MotionConfig reducedMotion="user">
      {v.s === "role" && <RoleScreen title={d?.title} onPick={pickRole} />}
      {v.s === "own" && <OwnScreen role={role} chosen={d.own} list={ownList(role)} onPick={pickOwn} onBack={back} />}
      {v.s === "details" && <DetailsScreen role={role} details={d.details} onStart={start} onBack={back} />}
      {v.s === "q" && <QuestionScreen who={whoOf(d)} n={v.n} all={d.questions.length} question={d.questions[v.n]} filled={filled(d)} picked={d.answers[d.questions[v.n].id] ? d.picked?.[d.questions[v.n].id] : undefined} onAnswer={answer} onNext={next} onBack={back} />}
      {v.s === "result" && <Result result={result} role={role} name={d.details.name} questions={d.questions} answers={d.answers} picked={d.picked} onAgain={again} />}
    </MotionConfig>
  );
}

const whoOf = (d) => { const r = roleOf(d.role), o = ownList(r)?.find((x) => x.key === d.own); return o && o.key !== "other" ? `${r.name}, ${o.name}` : r.name; };
/* how full each petal is during the test: one of two questions answered = half */
const filled = (d) => d.questions.reduce((o, q) => { if (d.answers[q.id]) o[q.area] = o[q.area] ? 1 : 0.6; return o; }, {});
const ownRole = (key) => (key && roleOf(key) ? key : null);
