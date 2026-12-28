"use client";
import { BookOpen, Presentation, Compass, GraduationCap, Users, BookMarked } from "lucide-react";
import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Rise, useArmed } from "../motion";
import StatsRow from "./StatsRow";
import { OFFERS } from "../../../lib/enterprise";
import { UNI_WAYS } from "../../../lib/university";

const SETS = {
  ent: { heading: "How we train your teams", items: OFFERS, icons: [BookOpen, Presentation, Compass], img: "/img/v13-org-ent.jpg" },
  uni: { heading: "Three ways to work with us", items: UNI_WAYS, icons: [GraduationCap, Users, BookMarked], img: "/img/v13-org-uni.jpg" },
};

/* On a full-bleed photo under a navy veil: the four figures, a fine line, then three compact glass cards. */
export default function Offer({ set = "ent" }: { set?: "ent" | "uni" }) {
  const { heading, items, icons, img } = SETS[set];
  const id = `${set}-offer-h`;
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start start"] });
  const scale = useTransform(scrollYProgress, [0, 1], [1.04, 1]);
  return (
    <section className="ent-offer ent-offer-photo" data-set={set} ref={ref} aria-labelledby={id}>
      {/* Same treatment as the main page's "built by MASSIVUE" photo: settles from a slight zoom, under a navy layer */}
      <motion.img className="ent-offer-bg" src={img} alt="" aria-hidden="true" style={armed ? { scale } : undefined} />
      <span className="ent-offer-veil" aria-hidden="true" />
      <div className="wrap">
        <div className="ent-nums-wrap"><StatsRow /></div>
        <hr className="ent-rule" />
        <div className="ent-ways">
        <Rise as="header"><h2 id={id}>{heading}</h2></Rise>
        <ul className="v13-icards c3 v13-stack-m">
          {items.map(({ title, line, tone, formats }, i) => {
            const Icon = icons[i];
            return (
              <Rise as="li" key={title} delay={0.09 * i} style={{ ["--k" as string]: i }}>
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
      </div>
    </section>
  );
}
