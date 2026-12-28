"use client";
import { createContext, useContext, useEffect, useRef, useState, Children } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, useScroll, useSpring, useInView, useReducedMotion, useTransform } from "framer-motion";
import { IArrow } from "./Icons";
import { CAL, NUM } from "../lib/site";

const ease = [0.22, 1, 0.36, 1];

/* Fade and lift into view on scroll */
export function Reveal({ children, delay = 0, y = 26, className, as = "div", style }) {
  const reduce = useReducedMotion();
  const M = motion[as];
  return (
    <M className={className} style={style} data-rv=""
      initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      transition={{ duration: 0.8, ease, delay }}>
      {children}
    </M>
  );
}

/* Children rise one after another */
export function Stagger({ children, className, gap = 0.09 }) {
  const reduce = useReducedMotion();
  return (
    <motion.div className={className} data-rv="" initial={reduce ? false : "h"} whileInView="s" viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      variants={{ s: { transition: { staggerChildren: gap } } }}>
      {Children.map(children, (c) => (
        <motion.div className="si" variants={item}>{c}</motion.div>
      ))}
    </motion.div>
  );
}
export const item = {
  h: { opacity: 0, y: 30, scale: 0.98 },
  s: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.7, ease } },
};

/* Number that counts up once visible: value like "5,000+" */
export function Counter({ value }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  const m = String(value).match(/^([\d,]+)(.*)$/);
  const target = m ? parseInt(m[1].replace(/,/g, ""), 10) : null;
  const [n, setN] = useState(target === null ? value : 0);
  useEffect(() => {
    if (!seen || target === null) return;
    let raf, t0;
    const run = (t) => { t0 ??= t; const p = Math.min(1, (t - t0) / 1400); setN(Math.round(target * (1 - Math.pow(1 - p, 3)))); if (p < 1) raf = requestAnimationFrame(run); };
    raf = requestAnimationFrame(run);
    return () => cancelAnimationFrame(raf);
  }, [seen, target]);
  return <b ref={ref}>{target === null ? value : n.toLocaleString("en-US") + m[2]}</b>;
}

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden />;
}

/* Vertical rail that fills as you scroll past the ladder */
export function Ladder({ children }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 75%", "end 55%"] });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);
  return (
    <div className="ladder" ref={ref}>
      <div className="rail"><motion.i style={{ scaleY }} /></div>
      {children}
    </div>
  );
}

export function Nav() {
  const path = usePathname() || "/";
  const cta = { label: "Book a call", href: CAL + "nav-" + (path === "/" ? "home" : path.split("/").filter(Boolean).pop()) };
  const [open, setOpen] = useState(false);
  const [sc, setSc] = useState(false);
  useEffect(() => { const f = () => setSc(window.scrollY > 8); f(); window.addEventListener("scroll", f, { passive: true }); return () => window.removeEventListener("scroll", f); }, []);
  const links = [["/courses", "Explore courses"], ["/academy/enterprises", "For enterprises"], ["/academy/universities", "For universities"], ["/why-massivue", "Why MASSIVUE"]];
  return (
    <header className={`nav${sc ? " sc" : ""}${open ? " open" : ""}`}>
      <div className="wrap">
        <Link className="logo" href="/" aria-label="MASSIVUE Academy home"><img src="/img/logo_black.png" alt="MASSIVUE" width="124" height="40" /><span>ACADEMY</span></Link>
        <nav className="links" aria-label="Main">{links.map(([h, t]) => <Link key={h} href={h} aria-current={path === h ? "page" : undefined}>{t}</Link>)}</nav>
        <a className="btn p navcta" href={cta.href} target="_blank" rel="noopener">{cta.label}</a>
        <button className="burger" aria-label="Menu" aria-expanded={open} onClick={() => setOpen(!open)}><i /></button>
      </div>
      <div className="drawer">
        {links.map(([h, t]) => <Link key={h} href={h} onClick={() => setOpen(false)}>{t}</Link>)}
        <a className="btn p" href={cta.href} target="_blank" rel="noopener">{cta.label}</a>
      </div>
    </header>
  );
}

export function Btn({ href, children, kind = "p", ext, onClick }) {
  const inner = <>{children}<span className="ar"><IArrow /></span></>;
  if (onClick) return <button className={`btn ${kind}`} onClick={onClick}>{inner}</button>;
  if (ext || href.startsWith("http")) return <a className={`btn ${kind}`} href={href} target="_blank" rel="noopener">{inner}</a>;
  return <Link className={`btn ${kind}`} href={href}>{inner}</Link>;
}

export function Tabs({ labels, children }) {
  const [i, setI] = useState(0);
  const panels = Children.toArray(children);
  return (
    <div>
      <div className="tabs" role="tablist">{labels.map((l, j) => <button key={l} role="tab" aria-selected={i === j} className={i === j ? "on" : ""} onClick={() => setI(j)}>{l}</button>)}</div>
      <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, ease }}>{panels[i]}</motion.div>
    </div>
  );
}

export function Newsletter({ title = "Get the MASSIVUE newsletter", text = "New courses, practical AI and sustainability ideas, and free events. About once a month." }) {
  const [done, setDone] = useState(false);
  return (
    <Reveal className="nl">
      <div><h3>{title}</h3><p>{text}</p></div>
      {done ? <p className="ok">Thanks. You are on the list.</p> :
        <form className="nlf" onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
          <label className="sr" htmlFor="nl-e">Work email</label>
          <input id="nl-e" className="field" type="email" required placeholder="Your work email" />
          <button className="btn w" type="submit">Subscribe</button>
        </form>}
    </Reveal>
  );
}

export function Faq({ items }) {
  return <div className="faq">{items.map(([q, a]) => <Reveal key={q} y={14}><details><summary>{q}</summary><p>{a}</p></details></Reveal>)}</div>;
}

/* Email gate shared across the site */
const GateCtx = createContext(null);
export function GateProvider({ children }) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState(`See all ${NUM.courses} courses`);
  const [unlocked, setUnlocked] = useState(false);
  const after = useRef(null);
  useEffect(() => { try { setUnlocked(!!localStorage.getItem("mv8_email")); } catch (e) {} }, []);
  useEffect(() => { if (!open) return; const k = (e) => e.key === "Escape" && setOpen(false); window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k); }, [open]);
  const unlock = (v) => { try { localStorage.setItem("mv8_email", v); } catch (e) {} setUnlocked(true); };
  const ask = (t, cb) => { if (unlocked) { cb && cb(); return; } setTitle(t || `See all ${NUM.courses} courses`); after.current = cb || null; setOpen(true); };
  const submit = (e) => {
    e.preventDefault(); const v = e.target.email.value.trim();
    try { localStorage.setItem("mv8_email", v); } catch (err) {}
    setUnlocked(true); setOpen(false); after.current && after.current(); after.current = null;
  };
  return (
    <GateCtx.Provider value={{ ask, unlock, unlocked }}>
      {children}
      {open && (
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="gate-t" onClick={(e) => e.target === e.currentTarget && setOpen(false)}>
          <motion.div className="mbox" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.35, ease }}>
            <button className="mx" aria-label="Close" onClick={() => setOpen(false)}>×</button>
            <h3 id="gate-t">{title}</h3>
            <p>Enter your email to see every course.</p>
            <form onSubmit={submit}>
              <label className="sr" htmlFor="gate-e">Email</label>
              <input id="gate-e" name="email" className="field" type="email" required autoFocus placeholder="you@company.com" />
              <button className="btn p" type="submit">Show all courses</button>
            </form>
            <small>No spam. Unsubscribe any time.</small>
          </motion.div>
        </div>
      )}
    </GateCtx.Provider>
  );
}
export const useGate = () => useContext(GateCtx);

/* "Browse all N" goes straight to the catalogue. The email is asked there, after the visitor has seen real courses (23 Dec). */
export function BrowseBtn({ label = `Browse all ${NUM.courses} micro-credentials`, kind = "p" }) {
  return <Btn kind={kind} href="/courses">{label}</Btn>;
}
