import "../v13.css";
import { Reveal, Btn } from "../../components/ui";
import { CAL, NUM } from "../../lib/site";
import { WhyNums, WhyFlow, AwardTiles, ResultsRow } from "../../components/v13/why/WhyParts";
import { Rise } from "../../components/v13/motion";

export const metadata = { title: "Why MASSIVUE | MASSIVUE Academy", description: "Award-winning AI and sustainability consulting since 2020. The Academy teaches what our consultants do for clients." };

/* Content is unchanged from the earlier page; only layout, visuals and motion are new (WHY-COURSES-REVAMP Part A). */
const NUMS = [
  { value: "30+", label: "transformations delivered" },
  { value: "8", label: "industries served" },
  { value: NUM.trained, label: "professionals trained" },
  { value: "4.8/5", label: "average learner rating" },
];

const AWARDS = [
  { title: "Best AI-Led Business Transformation Consultancy", body: "Singapore Business Awards 2026", kind: "award" },
  { title: "Business Consultancy of the Year", body: "CorporateLiveWire Global Awards 2024/25", kind: "award" },
  { title: "Carbon Management Supplier", body: "The Matcha Initiative", kind: "award" },
  { title: "NOCN endorsement", body: "On five MASSIVUE programmes", kind: "check" },
];
const PARTNERS = ["NTUC LearningHub", "Asia e University", "TÜV NORD", "NOCN Group"];

const RESULTS = [
  { tag: "Global bank", tone: "blue", n: "60%", line: "faster deployment cycle, with 90% employee satisfaction" },
  { tag: "Oil & gas", tone: "amber", n: "20%", line: "shorter cycle time across upstream and logistics" },
  { tag: "Telecom", tone: "coral", n: "30%", line: "cut in carbon emissions, plus $2M lower operating cost" },
  { tag: "Manufacturing", tone: "green", n: "500 MT", line: "CO₂ reduced each year, energy costs down 15%" },
  { tag: "Manufacturing", tone: "green", n: "35%", line: "less operational waste, $5M from circular revenue" },
  { tag: "Telecom training", tone: "coral", n: "92%", line: "completion, 200+ engineers certified in 8 weeks" },
];

const FRAMEWORKS = [
  { name: "Protum™", tone: "blue", href: "https://massivue.com/protum", cta: "Learn more", line: "Our operating model for making AI work with people: six business capabilities and a 9-minute decision framework." },
  { name: "SustainAgility™", tone: "green", href: "https://massivue.com/sustainagility", cta: "Learn more", line: "Building sustainability into every decision, aligned to the UN SDGs, GRI, TCFD and CSRD." },
  { name: "Xcelgreen", tone: "teal", href: "https://xcelgreen.com/", cta: "Visit", line: "The AI-powered ESG platform behind SustainAgility, tracking carbon across Scope 1, 2 and 3." },
];

/* Order: Hero (paper) → Numbers (photo, navy) → Consulting/Frameworks/Academy (white) → Awards + partners (paper)
   → Results (white) → Frameworks (paper) → Final call (navy) */
export default function Why() {
  return (
    <>
      <section className="hero paper hero-full hero-lb why-hero"><div className="wrap">
        <Reveal delay={0.05}><h1><span className="l1">We teach what we do</span> <span className="l2">for clients.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead hero-sm">MASSIVUE is an award-winning AI and sustainability consulting firm, founded in Singapore in 2020. The Academy is how that know-how reaches more people.</p></Reveal>
        <Reveal delay={0.15} className="ctas"><Btn href={CAL + "why"}>Book a call</Btn></Reveal>
      </div></section>

      <WhyNums items={NUMS} />

      <WhyFlow heading={<>Consulting, then frameworks, <span className="soft">then the Academy.</span></>} />

      <section className="why-sec why-paper" aria-labelledby="why-aw-h"><div className="wrap">
        <Rise as="header"><h2 id="why-aw-h">Awards and endorsements</h2></Rise>
        <AwardTiles items={AWARDS} />
        <Rise className="why-partners">
          <h3>Education partners</h3>
          <ul>{PARTNERS.map((p) => <li key={p}>{p}</li>)}</ul>
        </Rise>
      </div></section>

      <section className="why-sec why-white" aria-labelledby="why-res-h"><div className="wrap">
        <Rise as="header"><h2 id="why-res-h">What our consulting work <span className="soft">has delivered.</span></h2></Rise>
        <ResultsRow items={RESULTS} />
        <Rise className="why-src">
          <p>Client names are kept private. Figures from MASSIVUE case studies.</p>
          <a className="lnk" href="https://massivue.com/case-studies" target="_blank" rel="noopener">Read the case studies ↗</a>
        </Rise>
      </div></section>

      <section className="why-sec why-paper" aria-labelledby="why-fw-h"><div className="wrap">
        <Rise as="header"><h2 id="why-fw-h">Frameworks we built <span className="soft">and teach.</span></h2></Rise>
        <ul className="why-fws">
          {FRAMEWORKS.map((f, i) => (
            <Rise as="li" key={f.name} delay={0.08 * i}>
              <a className="why-fw" data-tone={f.tone} href={f.href} target="_blank" rel="noopener">
                <h3>{f.name}</h3>
                <p>{f.line}</p>
                <span className="why-fw-cta">{f.cta} <span className="why-fw-ar" aria-hidden="true">↗</span></span>
              </a>
            </Rise>
          ))}
        </ul>
      </div></section>

      <section className="ent-call why-call"><div className="wrap ent-call-in">
        <Reveal><h2>Bring the Academy to your team <span className="it">or university.</span></h2></Reveal>
        <Reveal className="ent-call-btn"><Btn kind="w" href={CAL + "why-bottom"}>Book a call</Btn></Reveal>
      </div></section>
    </>
  );
}
