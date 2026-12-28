"use client";
import { useRef, useState, type CSSProperties, type ReactNode } from "react";
import { motion, useInView, useMotionValueEvent, useScroll } from "framer-motion";
import { ArrowRight, Factory, Fuel, Landmark, RadioTower } from "lucide-react";
import Link from "next/link";
import { useArmed } from "../motion";

/* /why-massivue building blocks (v4, 23 Dec). Without JS or with reduced motion everything is visible and still.
   Styles: app/why-massivue/why.css. Spec: WHY-COURSES-V3-PROMPT.md */

/* ---------- 1 · Hero: the promise in one line, then who MASSIVUE is ---------- */
export function HeroPromise() {
  const armed = useArmed();
  return (
    <div className={`wrap wst${armed ? " is-live" : ""}`}>
      <h1><span className="a">We teach what we do</span> <span className="b">for our clients.</span></h1>
      <p>MASSIVUE is an <b>award-winning</b> <b>AI</b> and <b>sustainability</b> consulting firm, founded in <b>Singapore</b> in 2020.</p>
    </div>
  );
}

/* ---------- 2 · Logos: two rows moving in opposite directions. Same names and wording as massivue.com
   ("Partners & platforms we work with"). Never call them "clients". w/h = shown size on laptop ---------- */
const LOGOS = [
  { src: "/img/logos/standard-chartered.webp", name: "Standard Chartered", w: 106, h: 42 },
  { src: "/img/logos/ibm.webp", name: "IBM", w: 78, h: 32 },
  { src: "/img/logos/sap.webp", name: "SAP", w: 72, h: 36 },
  { src: "/img/logos/salesforce.webp", name: "Salesforce", w: 75, h: 52 },
  { src: "/img/logos/msdynamics.webp", name: "Microsoft Dynamics 365", w: 115, h: 40 },
  { src: "/img/logos/boc.webp", name: "BOC Group", w: 158, h: 38 },
  { src: "/img/logos/foundever.webp", name: "Foundever", w: 163, h: 30 },
  { src: "/img/logos/ges.webp", name: "GES, Global Energy Skills", w: 118, h: 44 },
  { src: "/img/logos/greenly.webp", name: "Greenly", w: 122, h: 30 },
  { src: "/img/logos/credibl.webp", name: "Credibl", w: 114, h: 32 },
  { src: "/img/logos/updapt.webp", name: "Updapt", w: 101, h: 42 },
];
function LogoRow({ list, back }: { list: typeof LOGOS; back?: boolean }) {
  const set = (copy: boolean) => (
    <ul className="lg-row" aria-hidden={copy || undefined}>
      {[...list, ...list].map((l, i) => (
        <li key={l.name + i} aria-hidden={i >= list.length || undefined}><img src={l.src} alt={copy || i >= list.length ? "" : l.name} width={l.w} height={l.h} style={{ ["--w" as string]: `${l.w}px` }} /></li>
      ))}
    </ul>
  );
  return <div className="lg-view"><div className={`lg-track${back ? " back" : ""}`}>{set(false)}{set(true)}</div></div>;
}
export function Logos() {
  return (
    <section className="lg" aria-labelledby="lg-h">
      <h2 id="lg-h">Partners and platforms we work with</h2>
      <LogoRow list={LOGOS.slice(0, 6)} /><LogoRow list={LOGOS.slice(6)} back />
    </section>
  );
}

/* ---------- 3 · Awards: one lead plaque, three small ones. Laurels grow, one shine each ---------- */
const AWARDS = [
  { year: "2026", name: "Best AI-Led Business Transformation Consultancy", by: "Singapore Business Awards" },
  { year: "2024/25", name: "Business Consultancy of the Year", by: "CorporateLiveWire Global Awards" },
  { year: "", name: "Carbon Management Supplier", by: "The Matcha Initiative" },
  { year: "", name: "Five programmes endorsed", by: "NOCN Group" },
];
/* laurel drawn in code: eight pairs of leaves up each side of a circle */
function Laurel() {
  const side = Array.from({ length: 8 }, (_, i) => {
    const d = 236 - i * 17, a = d * (Math.PI / 180), x = 50 + Math.cos(a) * 38, y = 50 - Math.sin(a) * 38;
    return [-38, 34].map((tilt) => (
      <path key={`${i}${tilt}`} className="aw-leaf" d="M0 0C3.4-4 3.4-9 0-13C-3.4-9-3.4-4 0 0Z" style={{ ["--i" as string]: i }}
        transform={`translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${180 - d + tilt}) scale(${tilt < 0 ? 1 : 0.82})`} />
    ));
  });
  return (
    <svg className="aw-laurel" viewBox="0 0 100 100" aria-hidden="true">
      <g>{side}</g><g transform="matrix(-1 0 0 1 100 0)">{side}</g>
      <path className="aw-star" d="M50 33l5 10.4 11.4 1.5-8.4 7.9 2.1 11.3L50 58.6l-10.1 5.5 2.1-11.3-8.4-7.9 11.4-1.5z" />
    </svg>
  );
}
export function Awards({ heading, line }: { heading: ReactNode; line: string }) {
  const ref = useRef<HTMLUListElement | null>(null);
  const armed = useArmed();
  const seen = useInView(ref, { once: true, amount: 0.35 });
  return (
    <section className="aw" aria-labelledby="aw-h"><div className="wrap aw-in">
      <header><h2 id="aw-h">{heading}</h2><p>{line}</p></header>
      <ul ref={ref} className={`aw-set${!armed || seen ? " is-in" : ""}`}>
        {AWARDS.map((a, i) => (
          <li key={a.name} className={i ? "sm" : "lead"} style={{ ["--n" as string]: i } as CSSProperties}>
            <Laurel /><div><h3>{a.name}</h3><p>{a.by === "CorporateLiveWire Global Awards" ? <>Corporate<wbr />LiveWire Global Awards</> : a.by}{a.year && <b> {a.year}</b>}</p></div>
          </li>
        ))}
      </ul>
    </div></section>
  );
}
const EDU = ["NTUC LearningHub", "Asia e University", "TÜV NORD", "NOCN Group"];
export function EduBand() {
  const row = (copy: boolean) => <ul aria-hidden={copy || undefined}>{EDU.map((e) => <li key={e}>{e}</li>)}</ul>;
  return (
    <div className="edu"><h2>Education partners</h2><div className="edu-view"><div className="edu-track">{row(false)}{row(true)}</div></div></div>
  );
}

/* ---------- 4 · Results: one plain sentence each. The bar starts at "before" and shrinks to where they are now.
   All four are reductions on massivue.com/case-studies, so the bar length is the real remaining share ---------- */
const RESULTS = [
  { cut: 60, Icon: Landmark, who: "A global bank", did: "cut its deployment time" },
  { cut: 20, Icon: Fuel, who: "An oil and gas company", did: "cut its cycle time" },
  { cut: 30, Icon: RadioTower, who: "A telecom company", did: "cut its carbon emissions" },
  { cut: 35, Icon: Factory, who: "A manufacturer", did: "cut its operational waste" },
];
function Bar({ r }: { r: (typeof RESULTS)[number] }) {
  const ref = useRef<HTMLLIElement | null>(null);
  const armed = useArmed();
  const seen = useInView(ref, { once: true, margin: "0px 0px -22% 0px" });
  return (
    <li ref={ref} className={!armed || seen ? "is-in" : undefined} style={{ ["--left" as string]: `${100 - r.cut}%` } as CSSProperties}>
      <r.Icon size={24} strokeWidth={1.8} aria-hidden="true" />
      <p>{r.who} <strong>{r.did} by {r.cut}%.</strong></p>
      <div className="rs-bar" aria-hidden="true"><i /><span>{r.cut}% less</span></div>
    </li>
  );
}
export function Results({ heading }: { heading: ReactNode }) {
  return (
    <section className="rs" aria-labelledby="rs-h"><div className="wrap rs-in">
      <header>
        <h2 id="rs-h">{heading}</h2>
        <p>The full bar is where they started. Blue is where they are now.</p>
        <a href="https://massivue.com/case-studies" target="_blank" rel="noopener">Read the case studies ↗</a>
      </header>
      <ul>{RESULTS.map((r) => <Bar key={r.who} r={r} />)}</ul>
    </div></section>
  );
}

/* ---------- 5 · The idea in three scenes: AI races ahead of people → people catch up in three steps →
   what we learned spreads to more people. The scroll picks the scene; each scene then plays on its own clock ---------- */
const SCENES = [
  { a: "New AI tools arrive fast.", b: "People, habits and ways of working take longer." },
  { a: "So that is where we start:", b: "people first, safe use from day one, real work at the end." },
  { a: "The Academy is how that know-how", b: "reaches more people." },
];
const AI = "M24 262 C 130 254 214 190 372 44";
const SLOW = "M24 262 C 130 260 214 250 372 226";
const CAUGHT = "M24 262 C 130 256 214 204 372 66";
const STEPS = [{ x: 132, y: 236, t: "People" }, { x: 232, y: 176, t: "Safe use" }, { x: 310, y: 119, t: "Real work" }];
/* people as dots, spreading out from the centre */
const DOTS = Array.from({ length: 90 }, (_, i) => {
  const r = 13.6 * Math.sqrt(i), a = i * 2.39996;
  return { x: +(200 + Math.cos(a) * r * 1.32).toFixed(1), y: +(150 + Math.sin(a) * r * 1.02).toFixed(1), d: +(r / 150).toFixed(2), i };
});
function Drawing({ at }: { at: number }) {
  const move = { duration: 1.3, ease: [0.16, 1, 0.3, 1] as const };
  return (
    <svg className="id-art" data-at={at} viewBox="0 0 400 300" aria-hidden="true">
      <defs><linearGradient id="id-gap" x1="0" x2="1"><stop offset="0" stopColor="#8DB8DD" stopOpacity="0" /><stop offset="1" stopColor="#8DB8DD" stopOpacity=".28" /></linearGradient></defs>
      <g className="id-lines">
        <motion.path className="id-gapfill" initial={false} transition={move} animate={{ d: at === 0 ? "M24 262 C 130 254 214 190 372 44 L 372 226 C 214 250 130 260 24 262 Z" : "M24 262 C 130 254 214 190 372 44 L 372 66 C 214 204 130 256 24 262 Z" }} />
        <path className="id-ai" d={AI} pathLength={1} /><circle className="id-tip" cx="372" cy="44" r="5" />
        <text x="362" y="30" textAnchor="end">AI tools</text>
        <motion.path className="id-ppl" pathLength={1} initial={false} transition={move} animate={{ d: at === 0 ? SLOW : CAUGHT }} />
        <motion.g initial={false} transition={move} animate={{ y: at === 0 ? 0 : -160 }}><circle className="id-tip p" cx="372" cy="226" r="5" /></motion.g>
        <text className="id-w0" x="362" y="252" textAnchor="end">People</text>
        {STEPS.map((s, i) => (
          <g key={s.t} className="id-step" style={{ ["--i" as string]: i }}><circle cx={s.x} cy={s.y} r="7" /><text x={s.x + 13} y={s.y + 18}>{s.t}</text></g>
        ))}
      </g>
      <g className="id-dots">{DOTS.map((p) => <circle key={p.i} cx={p.x} cy={p.y} r={p.i === 0 ? 9 : 3.6} className={p.i === 0 ? "c" : p.i % 7 === 3 ? "w" : undefined} style={{ ["--d" as string]: p.d }} />)}</g>
    </svg>
  );
}
export function Idea() {
  const ref = useRef<HTMLElement | null>(null);
  const armed = useArmed();
  const [at, setAt] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 69px", "end end"] });
  useMotionValueEvent(scrollYProgress, "change", (v) => setAt(v < 0.3 ? 0 : v < 0.66 ? 1 : 2));
  return (
    <section ref={ref} className={`id${armed ? " is-live" : ""}`} aria-label="Why the Academy exists">
      <div className="id-pin"><div className="wrap id-in">
        <div className="id-say">
          {SCENES.map((s, i) => (
            <p key={s.a} className={at === i ? "on" : i < at ? "was" : undefined}><span>{s.a}</span> <b>{s.b}</b>{i === 2 && <small>5,000+ professionals trained so far, rated 4.8 out of 5.</small>}</p>
          ))}
        </div>
        <Drawing at={armed ? at : 1} />
        <span className="id-prog" aria-hidden="true">{SCENES.map((s, i) => <i key={s.a} className={i <= at ? "on" : undefined} />)}</span>
      </div></div>
    </section>
  );
}

/* ---------- 6 · Three doors: one line each, the row fills with navy on hover or tap ---------- */
const DOORS = [
  { t: "I want to learn", to: "Explore courses", href: "/courses" },
  { t: "I lead a team", to: "Training for enterprises", href: "/academy/enterprises" },
  { t: "I work at a university", to: "Training for universities", href: "/academy/universities" },
];
export function Doors({ heading, children }: { heading: ReactNode; children: ReactNode }) {
  return (
    <section className="dr" aria-labelledby="dr-h"><div className="wrap">
      <h2 id="dr-h">{heading}</h2>
      <ul>{DOORS.map((d) => (
        <li key={d.href}><Link href={d.href}><strong>{d.t}</strong><span>{d.to}</span><i aria-hidden="true"><ArrowRight size={22} /></i></Link></li>
      ))}</ul>
      <div className="dr-talk">{children}</div>
    </div></section>
  );
}
