import { ChevronRight } from "lucide-react";
import { ROLES } from "../lib/engine";

const EDUCATION = ["student", "faculty", "dean", "institution"];
const GROUPS = [
  { key: "edu", name: "In education", roles: ROLES.filter((r) => EDUCATION.includes(r.key)) },
  { key: "work", name: "At work", roles: ROLES.filter((r) => !EDUCATION.includes(r.key)) },
];

export default function RoleScreen({ chosen, onPick }) {
  return (
    <div className="screen roles">
      <h1 tabIndex={-1} data-focus>How fluent are you <span className="soft">in AI?</span></h1>
      <p className="lead">10 questions about your own work or studies. It takes about 4 minutes.</p>
      <p className="ask">Choose the one that fits you best.</p>
      <div className="groups">
        {GROUPS.map((g) => (
          <section key={g.key} className={`group ${g.key}`} aria-labelledby={`g-${g.key}`}>
            <h2 id={`g-${g.key}`}>{g.name}</h2>
            <ul>
              {g.roles.map((r) => (
                <li key={r.key}>
                  <button type="button" className={`role${chosen === r.key ? " on" : ""}`} onClick={() => onPick(r.key)}>
                    <span><b>{r.name}</b><small>{r.hint}</small></span>
                    <ChevronRight size={20} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
