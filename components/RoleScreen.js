import { BadgeCheck, BookOpen, ChevronRight, Compass, GraduationCap, Landmark, Network, Presentation, Rocket, Sprout, UsersRound } from "lucide-react";
import Bloom from "./Bloom";
import { ROLES } from "../lib/engine";

const ICON = { student: GraduationCap, faculty: Presentation, dean: BookOpen, institution: Landmark, employee: Sprout, senior: BadgeCheck, teamlead: UsersRound, depthead: Network, founder: Rocket, ceo: Compass };
const EDUCATION = ["student", "faculty", "dean", "institution"];
const GROUPS = [
  { key: "edu", name: "In education", roles: ROLES.filter((r) => EDUCATION.includes(r.key)) },
  { key: "work", name: "At work", roles: ROLES.filter((r) => !EDUCATION.includes(r.key)) },
];

export default function RoleScreen({ chosen, onPick }) {
  return (
    <div className="screen roles">
      <Bloom className="deco" grow values={{ knowledge: 0.7, daily: 1, checking: 0.5, safe: 0.85, growth: 0.62 }} />
      <h1 tabIndex={-1} data-focus>How fluent are you <span className="soft">in AI?</span></h1>
      <p className="lead">Find out your AI type, what could trip you up and what to do next. 10 questions, about 4 minutes.</p>
      <p className="ask">Choose the one that fits you best.</p>
      <div className="groups">
        {GROUPS.map((g) => (
          <section key={g.key} className={`group ${g.key}`} aria-labelledby={`g-${g.key}`}>
            <h2 id={`g-${g.key}`}>{g.name}</h2>
            <ul>
              {g.roles.map((r) => { const Icon = ICON[r.key]; return (
                <li key={r.key}>
                  <button type="button" className={`role${chosen === r.key ? " on" : ""}`} onClick={() => onPick(r.key)}>
                    <i className="ico"><Icon size={22} strokeWidth={1.8} aria-hidden="true" /></i>
                    <span><b>{r.name}</b><small>{r.hint}</small></span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </li>
              ); })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
