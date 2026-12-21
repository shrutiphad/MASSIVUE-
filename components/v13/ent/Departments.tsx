"use client";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { BrowseBtn } from "../../ui";
import { useArmed, useMedia, ease } from "../motion";
import { DEPARTMENTS } from "../../../lib/enterprise";

/* Four department cards that slide in from the left (fade only on phones),
   the tools line, then the Browse button. Visible without JS or with reduced motion. */
function Slide({ i, children }: { i: number; children: React.ReactNode }) {
  const ref = useRef<HTMLLIElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const armed = useArmed();
  const wide = useMedia("(min-width: 960px)");
  const state = !armed || seen ? "show" : "hide";
  return (
    <motion.li ref={ref} initial={false} animate={state}
      variants={{ hide: { opacity: 0, x: wide ? -48 : 0, y: wide ? 0 : 14 },
        show: { opacity: 1, x: 0, y: 0, transition: { duration: 0.75, ease, delay: 0.1 * i } } }}>
      {children}
    </motion.li>
  );
}

export default function Departments() {
  return (
    <section className="v13-sec ent-depts" aria-labelledby="ent-depts-h">
      <div className="wrap">
        <h2 id="ent-depts-h">AI in the work each team already does.</h2>
        <ul className="ent-dgrid">
          {DEPARTMENTS.map(({ title, line, tone }, i) => (
            <Slide key={title} i={i}>
              <div className="ent-dept" data-tone={tone}><h3>{title}</h3><p>{line}</p></div>
            </Slide>
          ))}
        </ul>
        <p className="ent-tools">Trained on the tools you already use: Microsoft Copilot, ChatGPT Enterprise, Claude, Gemini and your approved internal tools.</p>
        <div className="v13-cta-pop"><BrowseBtn /></div>
      </div>
    </section>
  );
}
