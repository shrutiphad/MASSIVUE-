import { useEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import Bloom from "./Bloom";
import { ROLES, roleOf, ownList } from "../lib/engine";
import { suggest } from "../lib/titles";

const EDUCATION = ["student", "faculty", "dean", "institution"];
const GROUPS = [
  { name: "In education", list: ROLES.filter((r) => EDUCATION.includes(r.key)) },
  { name: "At work", list: ROLES.filter((r) => !EDUCATION.includes(r.key)) },
].map((g) => ({ ...g, list: g.list.map((r) => ({ role: r.key, own: null, big: r.name, small: r.hint })) }));

/* "HR manager" / "Team leader or manager, HR or L&D". Another reading of the same title shows the role first. */
const show = (x) => {
  const r = roleOf(x.role), own = x.own && x.own !== "other" ? ownList(r).find((o) => o.key === x.own).name : null, as = own ? `${r.name}, ${own}` : r.name;
  return x.alt ? { ...x, big: r.name, small: r.hint } : { ...x, big: x.title, small: as.toLowerCase() === x.title.toLowerCase() ? r.hint : as };
};

export default function RoleScreen({ title, onPick }) {
  const [text, setText] = useState(title ?? ""), [open, setOpen] = useState(false), [at, setAt] = useState(-1);
  const box = useRef(null);
  const typed = text.trim(), found = typed.length > 1 ? suggest(typed).map(show) : [];
  const unknown = typed.length > 2 && !found.length;
  const groups = found.length ? [{ list: found }] : GROUPS;
  const flat = groups.flatMap((g) => g.list);
  /* a title we don't know still goes with the lead; a role from the plain list needs no title */
  const pick = (x) => onPick({ role: x.role, own: x.own, title: x.title ?? (unknown ? typed : null) });
  const openList = () => {
    setOpen(true);
    /* phone: the box goes to the top, so the list has the room above the keyboard. Laptop: only scroll if the list is cut off */
    const phone = window.matchMedia("(max-width:959px)").matches;
    setTimeout(() => (phone ? box.current : box.current?.querySelector(".menu"))?.scrollIntoView({ block: phone ? "start" : "nearest", behavior: "smooth" }), phone ? 250 : 30);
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
  let n = -1;
  return (
    <div className="screen roles">
      <div className="roles-t">
        <h1 tabIndex={-1} data-focus>How fluent are you <span className="soft">in AI?</span></h1>
        <p className="lead">10 questions made for your role, about 4 minutes. You&apos;ll see where you stand and what to do next.</p>
        <div className={`pick${open ? " open" : ""}`} ref={box} onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) { setOpen(false); setAt(-1); } }}>
          <label htmlFor="title">What do you do?</label>
          <div className="pick-in">
            <input id="title" type="text" role="combobox" aria-expanded={open} aria-controls="titles" aria-autocomplete="list" aria-activedescendant={open && at >= 0 ? `o-${at}` : undefined}
              placeholder="Type your job title" autoComplete="off" spellCheck="false" enterKeyHint="go" maxLength={80} value={text}
              onChange={(e) => { setText(e.target.value); setAt(-1); setOpen(true); }} onFocus={() => text && openList()} onClick={openList} onKeyDown={onKey} />
            <button type="button" aria-label={open ? "Close the list" : "Choose from the list"} aria-expanded={open} onClick={() => { if (open) { setOpen(false); } else openList(); }}><ChevronDown size={22} aria-hidden="true" /></button>
          </div>
          {open && (
            <div className="menu" onMouseDown={(e) => e.preventDefault()}>
              <p className="menu-h" role="status">{unknown ? "We don't know that title yet. Choose the closest one." : "Choose the one that fits you best."}</p>
              <div id="titles" role="listbox" aria-label="Roles" className={found.length ? "one" : "all"}>
                {groups.map((g, gi) => (
                  <div role="group" aria-label={g.name ?? "Matches"} key={gi}>
                    {g.name && <p className="menu-g" aria-hidden="true">{g.name}</p>}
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
        <p className="both">Lead a team, a company or an institution? Your result will be about them, not only about you.</p>
      </div>
      <Bloom className="deco" grow values={{ knowledge: 0.7, daily: 1, checking: 0.5, safe: 0.85, growth: 0.62 }} />
    </div>
  );
}
