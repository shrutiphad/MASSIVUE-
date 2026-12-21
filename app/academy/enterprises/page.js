import "../../v13.css";
import { Reveal, Btn, Faq, Newsletter } from "../../../components/ui";
import { BackLink } from "../../../components/Sections";
import { CAL, TEST } from "../../../lib/site";
import RotatingHero from "../../../components/v13/ent/RotatingHero";
import Offer from "../../../components/v13/ent/Offer";
import Departments from "../../../components/v13/ent/Departments";
import CourseFlow from "../../../components/v13/CourseFlow";
import Levels from "../../../components/v13/Levels";

export const metadata = {
  title: "AI training for enterprise teams | MASSIVUE Academy",
  description: "Role-based AI training for sales, finance, HR, operations and leadership, on the AI tools your teams already use. Start with one team.",
};

/* Order: Hero → Stats + How we train → Start with one team → Departments (+ Browse) → Learning path → Call → FAQ + newsletter */
export default function Enterprises() {
  return (
    <>
      <section className="hero paper hero-full ent-hero hero-lb"><div className="wrap">
        <BackLink />
        <RotatingHero />
        <p className="lead hero-sm">Domain-specific AI workflows and certified courses, built around the work each team already does.</p>
        <div className="ctas"><Btn href={TEST}>Take your team's free AI fluency test</Btn></div>
      </div></section>

      <Offer set="ent" />

      <CourseFlow set="ent" stack={false} id="ent-flow-h"
        heading={<>Start with one team. <span className="soft">Expand when it works.</span></>} />

      <Departments />

      <Levels heading={<>A learning path for every role, <span className="soft">from new joiners to leaders.</span></>} />

      <section className="ent-call"><div className="wrap ent-call-in">
        <Reveal><h2>Let's start with one team <span className="it">and one workflow.</span></h2></Reveal>
        <Reveal className="ent-call-btn"><Btn kind="w" href={CAL + "enterprise"}>Book a call</Btn></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>FAQ</h2></Reveal>
        <Faq items={[
          ["Will it work with our AI tools?", "Yes. We train on the tools you already use, such as Microsoft Copilot, ChatGPT Enterprise, Claude or Gemini, and on your approved internal tools."],
          ["Do people need a technical background?", "No. The programme is built for non-technical teams. Technical teams can go further with the Practitioner courses."],
          ["How long is a pilot?", "Usually a few weeks: a short check, training on one workflow, then a before-and-after measure."],
          ["How is pricing set?", "By team size and format. We agree it after a short discovery call."],
          ["What happens to our data?", "We work within your IT and data rules. Exercises use approved tools, and sample or anonymised material where needed."],
        ]} />
        <Newsletter text="Practical notes on AI adoption for business teams. About once a month." />
      </div></section>
    </>
  );
}
