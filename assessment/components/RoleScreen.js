import { useEffect, useRef, useState } from "react";
import { ArrowRight, ChevronDown, ChevronLeft, ChevronRight } from "lucide-react";
import Bloom from "./Bloom";
import { ROLES, EDUCATION, roleOf, workOf, ready, LISTS } from "../lib/engine";
import { suggest } from "../lib/titles";

const row = (r) => ({ role: r.key, ctx: {}, big: r.name, small: r.hint });
const GROUPS = [
  { key: "edu", name: "In education", list: ROLES.filter((r) => EDUCATION.includes(r.key)).map(row) },
  { key: "work", name: "At work", list: ROLES.filter((r) => !EDUCATION.includes(r.key)).map(row) },
];
/* "HR manager" / "Team leader or manager, HR or L&D". Another reading of the same title shows the role first. */
const show = (x) => {
  const r = roleOf(x.role), known = Object.entries(x.ctx).filter(([, v]) => v !== "other").map(([k, v]) => LISTS[k].find((o) => o.key === v).name), as = [r.name, ...known].join(", ");
  return x.alt ? { ...x, big: r.name, small: r.hint } : { ...x, big: x.title, small: as.toLowerCase() === x.title.toLowerCase() ? r.hint : as };
};

export default function RoleScreen({ d, onPick, onBegin, onOther }) {
  const known = d?.code && d.role;                              // from a private link: we already know who this is
  const [change, setChange] = useState(false);
  const [text, setText] = useState(""), [open, setOpen] = useState(false), [at, setAt] = useState(-1), [side, setSide] = useState(null);
  const box = useRef(null);
  useEffect(() => { if (d?.title) setText(d.title); }, [d?.run]);
  const typed = text.trim(), found = typed.length > 1 ? suggest(typed).map(show) : [];
  const unknown = typed.length > 2 && !found.length;
  const groups = found.length ? [{ list: found }] : side ? GROUPS.filter((g) => g.key === side) : GROUPS;
  const flat = groups.flatMap((g) => g.list);
  /* a title we don't know still goes with the lead; a role from the plain list needs no title */
  const pick = (x) => onPick({ role: x.role, ctx: x.ctx, title: x.title ?? (unknown ? typed : null) });
  const isPhone = () => window.matchMedia("(max-width:959px)").matches;
  const openList = (only = null) => {
    setSide(only); setOpen(true);
    /* phone: the box goes to the top, so the list has the room above the keyboard. Laptop: only scroll if the list is cut off */
    const phone = isPhone();
    if (!only) setTimeout(() => (phone ? box.current : box.current?.querySelector(".menu"))?.scrollIntoView({ block: phone ? "start" : "nearest", behavior: "smooth" }), phone ? 250 : 30);
  };
  useEffect(() => { if (at >= 0) document.getElementById(`o-${at}`)?.scrollIntoView({ block: "nearest" }); }, [at]);
  const onKey = (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault(); if (!open) setOpen(true);
      setAt((n) => (e.key === "ArrowDown" ? (n + 1) % flat.length : (n <= 0 ? flat.length : n) - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (open && at >= 0) pick(flat[at]); else if (found.length) pick(found[0]); else setOpen(true);
    } else if (e.key === "Escape") { setOpen(false); setAt(-1); }
  };
  const close = () => { setOpen(false); setAt(-1); setSide(null); };
  /* on a phone the box opens the list only once there is something typed: until then the two buttons do that job */
  const onBox = () => { if (!isPhone() || typed) openList(); else setTimeout(() => box.current?.scrollIntoView({ block: "start", behavior: "smooth" }), 250); };
  let n = -1;

  return (
    <div className="screen roles">
      <div className="roles-t">
        {d?.code && d.person.name && <p className="hi">Hi {d.person.name}.</p>}
        <h1 tabIndex={-1} data-focus>How fluent are you <span className="soft">in AI?</span></h1>
        <p className="lead">Ten questions about your own work or studies. You&apos;ll see where you stand, what to fix first and what to do this week.</p>
        {known && !change ? (
          <div className="known">
            <p>Your questions: <b>{roleOf(d.role).name}{ready(d.role, d.ctx) && workOf(d.role, d.ctx) ? `, ${workOf(d.role, d.ctx)}` : ""}</b></p>
            <div><button type="button" className="btn p" onClick={() => (ready(d.role, d.ctx) ? onBegin(d.ctx) : onPick({ role: d.role, ctx: d.ctx }))}>Start the test<ArrowRight size={18} aria-hidden="true" /></button><button type="button" className="btn o" onClick={() => setChange(true)}>Change my role</button></div>
          </div>
        ) : (
          <div className={`pick${open ? " open" : ""}`} ref={box} onBlur={(e) => { if (!side && !e.currentTarget.contains(e.relatedTarget)) close(); }}>
            <label htmlFor="title">What do you do?</label>
            <div className="pick-in">
              <input id="title" type="text" role="combobox" aria-expanded={open} aria-controls="titles" aria-autocomplete="list" aria-activedescendant={open && at >= 0 ? `o-${at}` : undefined}
                placeholder="Type your job title or course" autoComplete="off" spellCheck="false" enterKeyHint="go" maxLength={80} value={text}
                onChange={(e) => { setText(e.target.value); setAt(-1); setSide(null); setOpen(!isPhone() || e.target.value.trim().length > 1); }} onClick={onBox} onKeyDown={onKey} />
              <button type="button" className="arrow" aria-label={open ? "Close the list" : "Choose from the list"} aria-expanded={open} onClick={() => (open ? close() : openList())}><ChevronDown size={22} aria-hidden="true" /></button>
            </div>
            {!open && <div className="sides"><button type="button" onClick={() => openList("edu")}>I&apos;m in education<ChevronRight size={20} aria-hidden="true" /></button><button type="button" onClick={() => openList("work")}>I work in a company<ChevronRight size={20} aria-hidden="true" /></button></div>}
            {open && (
              <div className="menu" onMouseDown={(e) => e.preventDefault()}>
                {side ? <button type="button" className="menu-b" onClick={close}><ChevronLeft size={18} aria-hidden="true" />{side === "edu" ? "In education" : "In a company"}</button>
                  : <p className="menu-h" role="status">{unknown ? "We don’t know that title yet. Which of these is closest?" : "Choose the one that fits you best."}</p>}
                <div id="titles" role="listbox" aria-label="Roles" className={found.length ? "one" : "all"}>
                  {groups.map((g, gi) => (
                    <div role="group" aria-label={g.name ?? "Matches"} key={gi}>
                      {g.name && !side && <p className="menu-g" aria-hidden="true">{g.name}</p>}
                      {g.list.map((x) => { const i = ++n; return (
                        <div role="option" id={`o-${i}`} aria-selected={at === i} key={x.role + x.big} className={`opt${at === i || (at < 0 && found.length && !i) ? " on" : ""}`} onClick={() => pick(x)}>
                          <span><b>{x.big}</b><small>{x.small}</small></span><ChevronRight size={20} aria-hidden="true" />
                        </div>
                      ); })}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
        <p className="both">{d?.code && d.person.name ? <>Not {d.person.name}? <button type="button" onClick={onOther}>Start here.</button></> : "Free. You get a two-page report to keep or share."}</p>
      </div>
      <Bloom className="deco" grow values={{ knowledge: 0.7, safe: 0.85, daily: 1, checking: 0.5, growth: 0.62 }} />
    </div>
  );
}
