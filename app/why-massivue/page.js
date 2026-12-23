import "../v13.css";
import "./why.css";
import { Btn } from "../../components/ui";
import { CAL } from "../../lib/site";
import { HeroPromise, Logos, Awards, EduBand, Results, Idea, Doors } from "../../components/v13/why/WhyParts";

export const metadata = { title: "Why MASSIVUE | MASSIVUE Academy", description: "MASSIVUE is an award-winning AI and sustainability consulting firm, founded in Singapore in 2020. See the awards, partners and results behind the Academy." };

/* Order: Hero (paper) → Logos (white) → Awards, then education partners (navy) → Results (white)
   → The idea in three scenes (navy) → Three doors + Book a call (paper) → footer. Full spec: WHY-COURSES-V3-PROMPT.md */
export default function Why() {
  return (
    <>
      <section className="hero paper st-hero"><HeroPromise /></section>
      <Logos />
      <Awards heading={<>Don&apos;t take our word <span className="soft">for it.</span></>} line="Three awards and one endorsement, all from outside MASSIVUE." />
      <EduBand />
      <Results heading={<>30+ transformations <span className="soft">across 8 industries.</span></>} />
      <Idea />
      <Doors heading={<>Where would you <span className="soft">like to start?</span></>}>
        <p>Not sure yet?</p><Btn href={CAL + "why"}>Book a call</Btn>
      </Doors>
    </>
  );
}
