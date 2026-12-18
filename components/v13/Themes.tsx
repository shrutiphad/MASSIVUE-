"use client";
import { BrowseBtn } from "../ui";
import { Rise } from "./motion";
import { THEMES } from "../../lib/home";

/* "What we teach" as a bento grid: AI & Digital Transformation is the largest tile,
   Sustainability & Green Finance the second, four smaller tiles fill the rest.
   Each tile is a different MASSIVUE blue. */
export default function Themes() {
  return (
    <section className="v13-themes" id="learn" aria-labelledby="v13-themes-h"><div className="wrap">
      <Rise as="header" className="v13-themes-head"><h2 id="v13-themes-h">What we teach</h2></Rise>
      <ul className="v13-bento">
        {THEMES.map(({ name, Icon, area, line }, i) => (
          <Rise as="li" key={name} delay={0.06 * i} className={`v13-tile t-${area}${line ? " lead" : ""}`}>
            <span className="v13-tile-i" aria-hidden="true"><Icon size={line ? 26 : 20} strokeWidth={1.75} /></span>
            <div className="v13-tile-copy">
              <h3>{name}</h3>
              {line && <p>{line}</p>}
            </div>
          </Rise>
        ))}
      </ul>
      <div className="v13-themes-cta v13-pulse"><BrowseBtn label="Browse all 32 micro-credentials?" /></div>
    </div></section>
  );
}
