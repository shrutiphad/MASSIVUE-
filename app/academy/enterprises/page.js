import "../../v13.css";
import { Instrument_Serif } from "next/font/google";
import { Reveal, Btn, Faq, Newsletter } from "../../../components/ui";
import { CAL, TEST } from "../../../lib/site";
import RotatingHero from "../../../components/v13/ent/RotatingHero";
import Offer from "../../../components/v13/ent/Offer";
import GapLine from "../../../components/v13/ent/GapLine";
import CourseFlow from "../../../components/v13/CourseFlow";
import Levels from "../../../components/v13/Levels";

const serif = Instrument_Serif({ weight: "400", style: "italic", subsets: ["latin"], variable: "--f-serif", display: "swap" });

export const metadata = {
  title: "AI training for teams | MASSIVUE Academy",
  description: "AI training for non-technical teams, on the AI tools you already pay for, measured before and after. Start with one team.",
};

export default function Enterprises() {
  return (
    <>
      <section className={`hero paper hero-full ent-hero hero-lb ${serif.variable}`}><div className="wrap">
        <RotatingHero />
        <p className="lead hero-sm">Upskill every department with real-world AI workflows and certified training.</p>
        <div className="ctas"><Btn href={TEST}>Take your team's free AI fluency test</Btn></div>
      </div></section>

      <Offer />

      <CourseFlow set="ent" stack={false} id="ent-flow-h"
        heading={<>Start with one team. <span className="soft">Expand when it works.</span></>} />

      <GapLine />

      <Levels />

      <section className="ent-call"><div className="wrap ent-call-in">
        <Reveal><h2>Let's look at one team and <span className="it">one workflow at a time.</span></h2></Reveal>
        <Reveal className="ent-call-btn"><Btn kind="w" href={CAL + "enterprise"}>Book a call</Btn></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>FAQ</h2></Reveal>
        <Faq items={[
          ["Will it work with our AI tools?", "Yes. We train on the tools you already use, such as Microsoft Copilot, ChatGPT Enterprise, Claude or Gemini, and on your approved internal tools."],
          ["Do people need a technical background?", "No. The programme is built for non-technical teams. Technical teams can go further at Practitioner level."],
          ["How long is a pilot?", "Usually a few weeks: a short check, training on one workflow, then a before-and-after measure."],
          ["How is pricing set?", "By team size and format. We agree it after a short discovery call."],
          ["What happens to our data?", "We work within your IT and data rules. Exercises use approved tools, and sample or anonymised material where needed."],
        ]} />
        <Newsletter text="Practical notes on AI adoption for business teams. About once a month." />
      </div></section>
    </>
  );
}
