import "../../v13.css";
import { Timer, Clock, Briefcase } from "lucide-react";
import { Reveal, Stagger, Btn, BrowseBtn, Faq, Newsletter } from "../../../components/ui";
import { BackLink } from "../../../components/Sections";
import { CAL, TEST } from "../../../lib/site";
import Offer from "../../../components/v13/ent/Offer";
import CourseFlow from "../../../components/v13/CourseFlow";
import Levels from "../../../components/v13/Levels";
import { UNI_LEVELS } from "../../../lib/university";

export const metadata = {
  title: "AI upskilling for universities and institutions | MASSIVUE Academy",
  description: "Industry-led AI upskilling for universities and institutions: faculty sessions, industry AI courses for students, and tracks for your curriculum.",
};

/* Never: campus, classroom, placement, job-ready, industry-ready, "real industry projects".
   Faculty sessions are general AI. Students get exposure to industry AI courses. */
const WHY = [
  { title: "AI tools change every term", line: "Course approvals take much longer.", tone: "blue", Icon: Timer },
  { title: "Faculty have little time", line: "Experts in their subject, with little time to learn new tools.", tone: "green", Icon: Clock },
  { title: "Employers look for applied skill", line: "They want to see AI used on real problems, not only theory.", tone: "amber", Icon: Briefcase },
];

/* Order: Hero → Stats + Three ways → Industry moves faster → Start with one department (+ Browse) → Learning path → Call → FAQ + newsletter */
export default function Universities() {
  return (
    <>
      <section className="hero paper hero-full hero-lb"><div className="wrap">
        <BackLink />
        <h1><span className="l1">Bring industry&#8209;led AI expertise</span> <span className="l2">to your institution.</span></h1>
        <p className="lead hero-sm">Upskill your faculty and give your students exposure to industry AI courses.</p>
        <div className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></div>
      </div></section>

      <Offer set="uni" />

      <section className="v13-sec uni-why" aria-labelledby="uni-why-h"><div className="wrap">
        <Reveal><h2 id="uni-why-h">Industry moves faster <span className="it">than a syllabus.</span></h2></Reveal>
        <Stagger className="v13-icards c3">
          {WHY.map(({ title, line, tone, Icon }) => (
            <div className="v13-icard" data-tone={tone} key={title}>
              <span className="v13-icard-i" aria-hidden="true"><Icon size={22} strokeWidth={1.8} /></span>
              <h3>{title}</h3>
              <p>{line}</p>
            </div>
          ))}
        </Stagger>
      </div></section>

      <CourseFlow set="uni" stack={false} id="uni-flow-h"
        heading={<>Start with one department. <span className="soft">Expand when it works.</span></>}
        after={<div className="v13-cta-pop"><BrowseBtn /></div>} />

      {/* laptop keeps the Browse button as its own band; on phones it sits inside the flow screen above */}
      <div className="v13-cta-wrap only-desk"><div className="wrap v13-cta-pop"><BrowseBtn /></div></div>

      <Levels levels={UNI_LEVELS} heading={<>A learning path for your students, <span className="soft">from first year to postgraduate.</span></>} />

      <section className="ent-call"><div className="wrap ent-call-in">
        <Reveal><h2>Let's look at one department <span className="it">and what a first pilot could be.</span></h2></Reveal>
        <Reveal className="ent-call-btn"><Btn kind="w" href={CAL + "university"}>Book a call</Btn></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>FAQ</h2></Reveal>
        <Faq items={[
          ["Do faculty need an AI background?", "No. Sessions start from the basics, with practical exercises."],
          ["Which subjects does this work for?", "Any. We teach AI in general, so every department can join. Most interest comes from computing, commerce, management and science."],
          ["Can this count toward credits?", "Where your rules allow, our courses can be built into a credit course. We work that out with your academic team."],
          ["Can the certificate carry our name?", "Yes. Co-branded tracks carry your institution's name and ours."],
          ["How long does a pilot take?", "Usually one term, with reviews at 30 and 60 days."],
        ]} />
        <Newsletter text="Notes for academic leaders on AI and industry skills. About once a month." />
      </div></section>
    </>
  );
}
