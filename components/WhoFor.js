"use client";
import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ITeam, ICap } from "./Icons";

const CARDS = [
  { href: "/academy/enterprises", I: ITeam, tag: "Startups and enterprises", h: "Upskill your teams to do better work, faster.", p: "For non-technical teams in operations, sales, HR and finance, on the tools you already pay for." },
  { href: "/academy/universities", I: ICap, tag: "Universities and colleges", h: "Upskill your faculty. Give your students real industry projects.", p: "Practical AI sessions for faculty, and courses that fit your curriculum for students." },
];

/* "Who is it for": sticky heading, cards slide in from the right and light up as you scroll */
export default function WhoFor() {
  const reduce = useReducedMotion();
  return (
    <div className="who">
      <div className="who-head">
        <h2>Who is it <span className="soft2">for?</span></h2>
        <p>Teams and institutions that want their people using AI well, in the work they already do.</p>
      </div>
      <div className="who-cards">
        {CARDS.map(({ href, I, tag, h, p }, i) => (
          <motion.div key={tag}
            initial={reduce ? false : { opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ type: "spring", stiffness: 90, damping: 18, delay: i * 0.05 }}>
            <Link className="ocard" href={href}>
              <span className="oi"><I /></span>
              <span className="ot">{tag}</span>
              <h3>{h}</h3>
              <p>{p}</p>
              <span className="og">See how it works →</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
