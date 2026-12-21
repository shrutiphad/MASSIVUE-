"use client";
import { BookOpen, Presentation, Compass, GraduationCap, Users, BookMarked } from "lucide-react";
import { Rise } from "../motion";
import StatsRow from "./StatsRow";
import { OFFERS } from "../../../lib/enterprise";
import { UNI_WAYS } from "../../../lib/university";

const SETS = {
  ent: { heading: "How we train your teams", items: OFFERS, icons: [BookOpen, Presentation, Compass] },
  uni: { heading: "Three ways to work with us", items: UNI_WAYS, icons: [GraduationCap, Users, BookMarked] },
};

/* The four figures across the top, a fine line, then three icon cards. */
export default function Offer({ set = "ent" }: { set?: "ent" | "uni" }) {
  const { heading, items, icons } = SETS[set];
  const id = `${set}-offer-h`;
  return (
    <section className="ent-offer" aria-labelledby={id}>
      <div className="wrap">
        <StatsRow />
        <hr className="ent-rule" />
        <Rise as="header"><h2 id={id}>{heading}</h2></Rise>
        <ul className="v13-icards c3">
          {items.map(({ title, line, tone, formats }, i) => {
            const Icon = icons[i];
            return (
              <Rise as="li" key={title} delay={0.09 * i}>
                <div className="v13-icard" data-tone={tone}>
                  <span className="v13-icard-i" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
                  <h3>{title}</h3>
                  <p>{line}</p>
                  {formats && <ul>{formats.map((f) => <li key={f}>{f}</li>)}</ul>}
                </div>
              </Rise>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
