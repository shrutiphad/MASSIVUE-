import Link from "next/link";
import { Reveal, Stagger, Btn, BrowseBtn, Faq, Newsletter } from "../components/ui";
import { Proof, Check } from "../components/Sections";
import Flow from "../components/Flow";
import { ISpark, ILeaf, ICube, IFlag, ICompass, ILock, IBook, ILive, ITeam, ICap } from "../components/Icons";
import { CAL, TEST } from "../lib/site";

const THEMES = [
  ["AI & Digital Transformation", "Use AI at work, build it into projects, lead the change.", ISpark, "var(--blue)", "var(--blue2)"],
  ["Sustainability & Green Finance", "ESG, carbon and finance for the transition.", ILeaf, "var(--green)", "#E2F1E8"],
  ["Product Leadership", "Product strategy, delivery and innovation.", ICube, "var(--violet)", "#ECE8FF"],
  ["Program & Delivery Excellence", "Deliver critical programmes with AI.", IFlag, "var(--coral)", "#FDE7E0"],
  ["High Performance & Leadership", "Lead teams through change, with agility.", ICompass, "var(--amber)", "#FFF1DA"],
  ["Cybersecurity & DevSecOps", "Security, compliance and AI governance.", ILock, "var(--ink)", "#E3E8F1"],
];
const LEVELS = [
  ["Associate", "Use AI well in everyday work. No background needed.", "var(--blue)"],
  ["Practitioner", "Apply it in real projects and workflows.", "var(--green)"],
  ["Specialist", "Go deep in your field.", "var(--amber)"],
  ["Enterprise Leader", "Lead the change across the business.", "var(--violet)"],
];

export default function Home() {
  return (
    <>
      {/* 1 · HERO: hook, CTA, how a course becomes a certification */}
      <section className="hero paper"><div className="wrap">
        <Reveal><h1>We train <span className="paren">(your)</span> people <span className="h1b">to use <span className="mark">AI</span> in the work they already do.</span></h1></Reveal>
        <Reveal delay={0.08}><p className="lead">Short courses, real projects, verified badges.</p></Reveal>
        <Reveal delay={0.14} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></Reveal>
        <Flow />
      </div></section>

      {/* 2 · CREDIBILITY */}
      <Proof />

      {/* 3 · WHAT WE TEACH: themes, then levels */}
      <section className="sec" id="learn"><div className="wrap">
        <Reveal className="head c"><h2>What we teach</h2><p>Six themes, built from our consulting work.</p></Reveal>
        <Stagger className="themes">
          {THEMES.map(([t, s, I, c, bg]) => (
            <div className="th" key={t}><span className="ti" style={{ background: bg, color: c }}><I /></span><b>{t}</b><small>{s}</small></div>
          ))}
        </Stagger>

        <Reveal className="head c" style={{ marginTop: 72, marginBottom: 8 }}><h2 style={{ fontSize: "clamp(1.6rem,4vw,2.3rem)" }}>Four levels. Start where you are.</h2></Reveal>
        <Stagger className="lvls">
          {LEVELS.map(([t, s, c], i) => (
            <div className="lvc" key={t} style={{ "--c": c }}><span className="n">{i + 1}</span><b>{t}</b><small>{s}</small></div>
          ))}
        </Stagger>

        <Reveal className="cta-row"><BrowseBtn /></Reveal>
      </div></section>

      {/* 4 · ON YOUR OWN, OR LIVE */}
      <section className="sec band"><div className="wrap">
        <Reveal className="head c"><h2>On your own, or live with us.</h2></Reveal>
        <Stagger className="ways">
          <div className="way"><span className="wi" style={{ background: "var(--blue)" }}><IBook /></span><h3>Self-paced courses</h3><p>Learn at your own pace. Each course ends with a reviewed project and a badge.</p>
            <ul className="ul"><li>About 80 minutes per course</li><li>A project from your own work</li><li>Badges that stack into certifications</li></ul></div>
          <div className="way"><span className="wi" style={{ background: "var(--coral)" }}><ILive /></span><h3>Live masterclasses and workshops</h3><p>Led by MASSIVUE consultants, for teams, leaders and faculty.</p>
            <ul className="ul"><li>Online or in person</li><li>Built around your real work and tools</li><li>One session or a series</li></ul></div>
        </Stagger>
      </div></section>

      {/* 5 · ENTERPRISES AND UNIVERSITIES, with Book a call between */}
      <section className="sec ink" id="organisations"><div className="wrap">
        <Reveal className="head c"><h2>Bring the Academy to your team or university.</h2></Reveal>
        <div className="orgs3">
          <Reveal className="org">
            <span className="tag" style={{ background: "rgba(143,182,255,.16)", color: "#B9D0FF" }}><ITeam /> Startups and enterprises</span>
            <h3>Upskill your teams to do better work, faster.</h3>
            <p>For non-technical teams in operations, sales, HR and finance, on the tools you already pay for.</p>
            <ul><Check>Live workshops built around your team's real work</Check><Check>Courses chosen by role and level</Check><Check>Start with one team, measure, then expand</Check></ul>
            <Link className="lnk" href="/academy/enterprises">See how it works →</Link>
          </Reveal>
          <Reveal className="midcta" delay={0.1}><Btn kind="w" href={CAL + "home-organisations"}>Book a call</Btn></Reveal>
          <Reveal className="org" delay={0.15}>
            <span className="tag" style={{ background: "rgba(166,150,255,.18)", color: "#CFC6FF" }}><ICap /> Universities and colleges</span>
            <h3>Upskill your faculty. Strengthen your curriculum.</h3>
            <div className="two">
              <div><b>For faculty</b><span>Hands-on sessions on what AI is and how to use it well.</span></div>
              <div><b>For students</b><span>Courses that fit your curriculum, each with a hands-on industry project.</span></div>
            </div>
            <Link className="lnk" href="/academy/universities">See how it works →</Link>
          </Reveal>
        </div>
      </div></section>

      {/* 6 · FAQ, then newsletter */}
      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>Frequently asked questions</h2></Reveal>
        <Faq items={[
          ["What is MASSIVUE Academy?", "The learning arm of MASSIVUE, an AI and sustainability consulting firm. We train people to use AI in the work they already do, through short courses and live sessions."],
          ["What is the difference between a course, a badge and a certification?", "A course (micro-credential) teaches one skill in about 80 minutes. Finish its project and pass the review, and you earn a badge. Earn 2 to 4 badges at one level and they stack into a certification."],
          ["Do I need a technical background?", "No. Associate courses assume no coding and no AI background. Higher levels build on them."],
          ["Can my company or university arrange training?", "Yes. We run programmes for teams and for universities. Book a call and we will look at what fits."],
          ["What does it cost?", "Each course page shows its price. Team and university programmes are priced by size and format."],
        ]} />
        <Newsletter />
      </div></section>
    </>
  );
}
