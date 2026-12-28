import Link from "next/link";
import "./v13.css";
import { Reveal, Stagger, Btn, Faq, Newsletter } from "../components/ui";
import { ITeam, ICap } from "../components/Icons";
import { CAL, TEST } from "../lib/site";
import Stats from "../components/v13/Stats";
import CourseFlow from "../components/v13/CourseFlow";
import Levels from "../components/v13/Levels";
import Themes from "../components/v13/Themes";

export default function Home() {
  return (
    <>
      {/* 1 · HERO */}
      <section className="hero paper hero-full home-hero"><div className="wrap">
        <Reveal><h1><span className="l1">AI is reshaping how work gets done.</span> <span className="l2">We train you to do it better.</span></h1></Reveal>
        <Reveal delay={0.08}><p className="lead">Short courses, real projects, verified badges.</p></Reveal>
        <Reveal delay={0.14} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></Reveal>
      </div></section>

      {/* 2 · BUILT BY MASSIVUE: photo, statement, v11 figures */}
      <Stats />

      {/* 3 · HOW A CREDENTIAL IS EARNED */}
      <CourseFlow />

      {/* 4 · WHAT WE TEACH */}
      <Themes />

      {/* 5 · HOW DEEP IT GOES */}
      <Levels sub={<span className="v13-climb-link"><span className="nw">Not sure where you fit?</span> <a href={TEST} target="_blank" rel="noopener">Take the free AI test&nbsp;→</a></span>} />

      {/* 6 · TRAINING FOR ORGANISATIONS */}
      <section className="sec navy" id="organisations"><div className="wrap">
        <Reveal className="head c"><h2>Training for organisations</h2></Reveal>
        <Stagger className="ocards v13-orgs">
          <Link className="ocard v13-org" href="/academy/enterprises">
            <img className="v13-org-bg" src="/img/v13-org-ent.jpg" alt="" aria-hidden="true" />
            <span className="v13-org-veil" aria-hidden="true" />
            <h3><span className="org-l">Enterprises &amp;</span> <span className="org-l">startups</span></h3>
            <p>Upskill your teams to do the work better and faster.</p>
            <span className="og">See how it works →</span>
          </Link>
          <Link className="ocard v13-org" href="/academy/universities">
            <img className="v13-org-bg" src="/img/v13-org-uni.jpg" alt="" aria-hidden="true" />
            <span className="v13-org-veil" aria-hidden="true" />
            <h3><span className="org-l">Universities &amp;</span> <span className="org-l">institutions</span></h3>
            <p>Upskill your faculty. Give your students exposure to industry AI courses.</p>
            <span className="og">See how it works →</span>
          </Link>
        </Stagger>
        <Reveal className="callrow v13-callbig"><Btn kind="w" href={CAL + "home-organisations"}>Book a call</Btn></Reveal>
      </div></section>

      {/* 7 · FAQ */}
      <section className="sec sec-faq"><div className="wrap">
        <Reveal className="head c"><h2>FAQ</h2></Reveal>
        <Faq items={[
          ["What is MASSIVUE Academy?", "The learning arm of MASSIVUE, an AI and sustainability consulting firm. We train people to use AI in the work they already do, through short courses and live sessions."],
          ["What is the difference between a course, a badge and a certification?", "A course (micro-credential) teaches one skill in about 80 minutes. Finish its capstone project and pass our review, and you earn a verified badge. Earn 2 to 4 badges in one pathway and they stack into a certification."],
          ["Do I need a technical background?", "No. The starter courses assume no coding and no AI background."],
          ["Can my company or institution arrange training?", "Yes. We run programmes for enterprise teams and for universities and institutions. Book a call and we will look at what fits."],
          ["What does it cost?", "Each course page shows its price. Team and university programmes are priced by size and format."],
        ]} />
      </div></section>

      {/* 8 · NEWSLETTER: own section so it is a full screen on phones; on laptop it reads as the end of the FAQ */}
      <section className="sec sec-nl" aria-label="Newsletter"><div className="wrap"><Newsletter /></div></section>
    </>
  );
}
