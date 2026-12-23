import "../../v13.css";
import { Reveal, Btn, BrowseBtn, Faq } from "../../../components/ui";
import { CAL, TEST } from "../../../lib/site";
import GapSection from "../../../components/v13/GapSection";
import Offer from "../../../components/v13/ent/Offer";
import CourseFlow from "../../../components/v13/CourseFlow";
import Levels from "../../../components/v13/Levels";
import CallSection from "../../../components/v13/CallSection";
import { UNI_LEVELS } from "../../../lib/university";

export const metadata = {
  title: "AI upskilling for universities and institutions | MASSIVUE Academy",
  description: "Industry-led AI upskilling for universities and institutions: faculty sessions, industry AI courses for students, and tracks for your curriculum.",
};

/* Never: campus, classroom, placement, job-ready, industry-ready, "real industry projects". */

/* Order: Hero → Stats + Three ways (on the photo) → The gap in three statements → Start with one department → Learning path (+ Browse) → FAQ (with a call nudge) → Call (with the newsletter row) → footer */
export default function Universities() {
  return (
    <>
      <section className="hero paper hero-full hero-lb"><div className="wrap">
        <h1><span className="l1">Bring industry&#8209;led AI expertise</span> <span className="l2">to your institution.</span></h1>
        <p className="lead hero-sm">Upskill your faculty and give your students exposure to industry AI courses.</p>
        <div className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></div>
      </div></section>

      <Offer set="uni" />

      <GapSection set="uni" />

      <CourseFlow set="uni" stack={false} id="uni-flow-h"
        heading={<>Start with one department. <span className="soft">Expand when it works.</span></>} />

      {/* once they know what we offer and to whom, the Browse button closes the learning path */}
      <Levels levels={UNI_LEVELS}
        className="v13-climb-uni" heading={<>An AI learning path for students and faculty</>}
        after={<BrowseBtn />} />

      <section className="sec faq2"><div className="wrap faq2-in">
        <Reveal className="faq2-head"><h2>Questions <span className="soft">before you book.</span></h2>
          <p>Anything else? <a href={CAL + "university"} target="_blank" rel="noopener">Ask us on a call →</a></p></Reveal>
        <Faq items={[
          ["Do faculty need an AI background?", "No. Sessions start from the basics, with practical exercises."],
          ["Which subjects does this work for?", "Any. We teach AI in general, so every department can join. Most interest comes from computing, commerce, management and science."],
          ["Can this count toward credits?", "Where your rules allow, our courses can be built into a credit course. We work that out with your academic team."],
          ["Can the certificate carry our name?", "Yes. Co-branded tracks carry your institution's name and ours."],
          ["How long does a pilot take?", "Usually one term, with reviews at 30 and 60 days."],
        ]} />
      </div></section>

      <CallSection href={CAL + "university"} heading={<>Let's look at one department <span className="it">and what a first pilot could be.</span></>}
        line="A free 30-minute video call. You leave with a one-term pilot plan, with reviews at 30 and 60 days."
        nl="One note a month for academic leaders on AI and industry skills." />
    </>
  );
}
