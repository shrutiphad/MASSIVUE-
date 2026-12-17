import Link from "next/link";
import { Reveal, Stagger, Btn, BrowseBtn, Faq, Newsletter } from "../components/ui";
import { Proof } from "../components/Sections";
import StackStory from "../components/StackStory";
import { ISpark, ILeaf, ICube, IFlag, ICompass, ILock, IBook, ILive, ITeam, ICap } from "../components/Icons";
import { CAL, TEST } from "../lib/site";

const THEMES = [
  ["AI & Digital Transformation", ISpark, "#0E2A47", "#E3E9F1"],
  ["Sustainability & Green Finance", ILeaf, "#2F8559", "#E2F1E8"],
  ["Product Leadership", ICube, "#1F6FA8", "#E3F0F9"],
  ["Program & Delivery Excellence", IFlag, "#D65A3A", "#FDE7E0"],
  ["High Performance & Leadership", ICompass, "#C2811F", "#FFF1DA"],
  ["Cybersecurity & DevSecOps", ILock, "#4A5B70", "#E9EDF2"],
];

export default function Home() {
  return (
    <>
      {/* 1 · HERO */}
      <section className="hero paper"><div className="wrap">
        <Reveal><h1><span className="l1">We train people to use</span> <span className="l2">AI in the work they already do.</span></h1></Reveal>
        <Reveal delay={0.08}><p className="lead">Short courses, real projects, verified badges.</p></Reveal>
        <Reveal delay={0.14} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></Reveal>
      </div></section>

      {/* 2 · NUMBERS + HOW BADGES STACK */}
      <Proof />
      <StackStory />

      {/* 3 · WHAT WE TEACH */}
      <section className="sec" id="learn"><div className="wrap">
        <Reveal className="head c"><h2>What we teach</h2></Reveal>
        <Stagger className="themes">
          {THEMES.map(([t, I, c, bg]) => (
            <div className="th" key={t}><span className="ti" style={{ background: bg, color: c }}><I /></span><b>{t}</b></div>
          ))}
        </Stagger>
        <Reveal className="cta-row"><BrowseBtn /></Reveal>
      </div></section>

      {/* 4 · ON YOUR OWN, OR LIVE */}
      <section className="sec band"><div className="wrap">
        <Reveal className="head c"><h2>On your own, or live with us.</h2></Reveal>
        <Stagger className="ways">
          <div className="way"><span className="wi" style={{ background: "#2F8559" }}><IBook /></span><h3>Self-paced courses</h3>
            <ul className="ul"><li>About 80 minutes per course</li><li>A project from your work, reviewed by us</li><li>Badges that stack into certifications</li></ul></div>
          <div className="way"><span className="wi" style={{ background: "#D65A3A" }}><ILive /></span><h3>Live masterclasses and workshops</h3>
            <ul className="ul"><li>Online or in person</li><li>Built around your real work and tools</li><li>One session or a series</li></ul></div>
        </Stagger>
      </div></section>

      {/* 5 · FOR ORGANISATIONS */}
      <section className="sec navy" id="organisations"><div className="wrap">
        <Reveal className="head c"><h2>For organisations</h2></Reveal>
        <Stagger className="ocards">
          <Link className="ocard" href="/academy/enterprises">
            <span className="oi"><ITeam /></span>
            <span className="ot">Startups and enterprises</span>
            <h3>Upskill your teams to do better work, faster.</h3>
            <p>For non-technical teams in operations, sales, HR and finance, on the tools you already pay for.</p>
            <span className="og">See how it works →</span>
          </Link>
          <Link className="ocard" href="/academy/universities">
            <span className="oi"><ICap /></span>
            <span className="ot">Universities and colleges</span>
            <h3>Upskill your faculty. Give your students real industry projects.</h3>
            <p>Practical AI sessions for faculty, and courses that fit your curriculum for students.</p>
            <span className="og">See how it works →</span>
          </Link>
        </Stagger>
        <Reveal className="callrow"><Btn kind="w" href={CAL + "home-organisations"}>Book a call</Btn></Reveal>
      </div></section>

      {/* 6 · FAQ, then newsletter */}
      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>Frequently asked questions</h2></Reveal>
        <Faq items={[
          ["What is MASSIVUE Academy?", "The learning arm of MASSIVUE, an AI and sustainability consulting firm. We train people to use AI in the work they already do, through short courses and live sessions."],
          ["What is the difference between a course, a badge and a certification?", "A course (micro-credential) teaches one skill in about 80 minutes. Finish its capstone project and pass our review, and you earn a verified badge. Earn 2 to 4 badges at one level and they stack into a certification."],
          ["Do I need a technical background?", "No. The starter courses assume no coding and no AI background."],
          ["Can my company or university arrange training?", "Yes. We run programmes for teams and for universities. Book a call and we will look at what fits."],
          ["What does it cost?", "Each course page shows its price. Team and university programmes are priced by size and format."],
        ]} />
        <Newsletter />
      </div></section>
    </>
  );
}
