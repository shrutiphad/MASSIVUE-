import "../../v13.css";
import { Reveal, Btn, BrowseBtn, Faq } from "../../../components/ui";
import { CAL, TEST } from "../../../lib/site";
import RotatingHero from "../../../components/v13/ent/RotatingHero";
import GapSection from "../../../components/v13/GapSection";
import Offer from "../../../components/v13/ent/Offer";
import CourseFlow from "../../../components/v13/CourseFlow";
import Levels from "../../../components/v13/Levels";
import CallSection from "../../../components/v13/CallSection";

export const metadata = {
  title: "AI training for enterprise teams | MASSIVUE Academy",
  description: "Role-based AI training for sales, finance, HR, operations and leadership, on the AI tools your teams already use. Start with one team.",
};

/* Order: Hero → Stats + How we train → The gap in three statements → Start with one team → Learning path (+ Browse) → FAQ (with a call nudge) → Call (with the newsletter row) → footer */
export default function Enterprises() {
  return (
    <>
      <section className="hero paper hero-full ent-hero hero-lb"><div className="wrap">
        <RotatingHero />
        <div className="ctas"><Btn href={TEST}>Take your team's free AI fluency test</Btn></div>
      </div></section>

      <Offer set="ent" />

      <GapSection set="ent" />

      <CourseFlow set="ent" stack={false} id="ent-flow-h"
        heading={<>Start with one team. <span className="soft">Expand when it works.</span></>} />

      <Levels heading={<>A learning path for every role, <span className="soft">from new joiners to leaders.</span></>}
        after={<BrowseBtn />} />

      <section className="sec faq2"><div className="wrap faq2-in">
        <Reveal className="faq2-head"><h2>Questions <span className="soft">before you book.</span></h2>
          <p>Anything else? <a href={CAL + "enterprise"} target="_blank" rel="noopener">Ask us on a call →</a></p></Reveal>
        <Faq items={[
          ["Will it work with our AI tools?", "Yes. We train on the tools you already use, such as Microsoft Copilot, ChatGPT Enterprise, Claude or Gemini, and on your approved internal tools."],
          ["Do people need a technical background?", "No. The programme is built for non-technical teams. Technical teams can go further with the Practitioner courses."],
          ["How long is a pilot?", "Usually a few weeks: a short check, training on one workflow, then a before-and-after measure."],
          ["How is pricing set?", "By team size and format. We agree it after a short discovery call."],
          ["What happens to our data?", "We work within your IT and data rules. Exercises use approved tools, and sample or anonymised material where needed."],
        ]} />
      </div></section>

      <CallSection href={CAL + "enterprise"} heading={<>Let's start with one team <span className="it">and one workflow.</span></>}
        line="A free 30-minute video call. You leave with a plan for a 10-person pilot."
        nl="One practical note a month on AI adoption for business teams." />
    </>
  );
}
