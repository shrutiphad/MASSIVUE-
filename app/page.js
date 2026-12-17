import { Reveal, Stagger, Btn, BrowseBtn, Faq, Newsletter } from "../components/ui";
import { Proof } from "../components/Sections";
import StackStory from "../components/StackStory";
import WhoFor from "../components/WhoFor";
import { ISpark, ILeaf, ICube, IFlag, ICompass, ILock } from "../components/Icons";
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
      <section className="hero paper full"><div className="wrap">
        <Reveal><h1><span className="l1">We train people to use</span> <span className="l2">AI in the work they already do.</span></h1></Reveal>
        <Reveal delay={0.08}><p className="lead">Short courses, real projects, verified badges.</p></Reveal>
        <Reveal delay={0.14} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></Reveal>
      </div></section>

      {/* 2 · NUMBERS */}
      <Proof />

      {/* 3 · WHAT WE TEACH (bento) */}
      <section className="sec teach" id="learn"><div className="wrap">
        <Reveal className="head c"><h2>What we teach</h2></Reveal>
        <Stagger className="bento">
          {THEMES.map(([t, I, c, bg], i) => (
            <div className={`bx b${i + 1}`} key={t} style={{ "--c": c, "--bg": bg }}><span className="bi"><I /></span><b>{t}</b></div>
          ))}
        </Stagger>
        <Reveal className="cta-row"><BrowseBtn /></Reveal>
      </div></section>

      {/* 4 · HOW A COURSE BECOMES A CERTIFICATION (zigzag) */}
      <StackStory />

      {/* 5 · WHO IS IT FOR */}
      <section className="sec navy" id="organisations"><div className="wrap">
        <WhoFor />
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
