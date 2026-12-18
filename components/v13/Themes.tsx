"use client";
import { BrowseBtn } from "../ui";
import { Rise } from "./motion";
import { THEMES } from "../../lib/home";

/* "What we teach": two lead themes get the large tiles, four supporting tiles below */
export default function Themes() {
  return (
    <section className="v13-themes" id="learn" aria-labelledby="v13-themes-h"><div className="wrap">
      <Rise as="header" className="v13-themes-head"><h2 id="v13-themes-h">What we teach</h2></Rise>
      <ul className="v13-bento">
        {THEMES.map(({ name, Icon, lead }, i) => (
          <Rise as="li" key={name} delay={0.05 * i}
            className={`v13-tile${lead ? " lead" : ""}${i === 0 ? " dark" : ""}`}>
            <span className="v13-tile-i" aria-hidden="true"><Icon size={lead ? 24 : 20} strokeWidth={1.75} /></span>
            <h3>{name}</h3>
            {lead && (
              <>
                <p>{lead.line}</p>
                <div className="v13-tile-foot">
                  <span className="v13-tile-meta">{lead.meta}</span>
                  <ul className="v13-chips" aria-label="Levels">
                    {lead.levels.map((l) => <li key={l}>{l}</li>)}
                  </ul>
                </div>
              </>
            )}
          </Rise>
        ))}
      </ul>
      <div className="v13-themes-cta"><BrowseBtn /></div>
    </div></section>
  );
}
