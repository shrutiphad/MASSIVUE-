import { Reveal, Stagger, Btn, Counter } from "../../components/ui";
import { Crumb } from "../../components/Sections";
import { ITrophy, ICheck } from "../../components/Icons";
import { CAL } from "../../lib/site";

export const metadata = { title: "Why MASSIVUE | MASSIVUE Academy", description: "Award-winning AI and sustainability consulting since 2020. The Academy teaches what our consultants do for clients." };

const RESULTS = [
  ["Global bank", "60%", "faster deployment cycle, with 90% employee satisfaction"],
  ["Oil & gas", "20%", "shorter cycle time across upstream and logistics"],
  ["Telecom", "30%", "cut in carbon emissions, plus $2M lower operating cost"],
  ["Manufacturing", "500 MT", "CO₂ reduced each year, energy costs down 15%"],
  ["Manufacturing", "35%", "less operational waste, $5M from circular revenue"],
  ["Telecom training", "92%", "completion, 200+ engineers certified in 8 weeks"],
];

export default function Why() {
  return (
    <>
      <section className="hero paper"><div className="wrap">
        <Crumb here="Why MASSIVUE" />
        <Reveal><span className="kick"><i />Why MASSIVUE</span></Reveal>
        <Reveal delay={0.05}><h1>We teach what we do <span className="it">for clients.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead">MASSIVUE is an award-winning AI and sustainability consulting firm, founded in Singapore in 2020. The Academy is how that know-how reaches more people.</p></Reveal>
        <Reveal delay={0.15} className="ctas"><Btn href={CAL + "why"}>Book a call</Btn></Reveal>
      </div></section>

      <section className="proof"><div className="wrap"><Stagger className="nums">
        <div className="num"><Counter value="30+" /><span>transformations delivered</span></div>
        <div className="num"><Counter value="8" /><span>industries served</span></div>
        <div className="num"><Counter value="5,000+" /><span>professionals trained</span></div>
        <div className="num"><b>4.8/5</b><span>average learner rating</span></div>
      </Stagger></div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head"><span className="eyebrow">Where courses come from</span><h2>Consulting, then frameworks, <span className="it">then the Academy.</span></h2></Reveal>
        <Stagger className="steps s3">
          <div className="st"><h3>Consulting</h3><p>Our consultants run AI and ESG work with banks, insurers, energy firms and manufacturers.</p></div>
          <div className="st"><h3>Frameworks</h3><p>What works becomes our own methods: Protum™ for AI, SustainAgility™ for sustainability.</p></div>
          <div className="st"><h3>Academy</h3><p>Those methods become short, practical courses, taught by the people who use them.</p></div>
        </Stagger>

        <Reveal className="head" style={{ marginTop: 80 }}><span className="eyebrow">Recognition</span><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>Awards and endorsements</h2></Reveal>
        <Stagger className="cards c2">
          <div className="card"><div className="ic" style={{ background: "#FBF0DD", color: "var(--amber)" }}><ITrophy /></div><h3>Best AI-Led Business Transformation Consultancy</h3><p>Singapore Business Awards 2026</p></div>
          <div className="card"><div className="ic" style={{ background: "#FBF0DD", color: "var(--amber)" }}><ITrophy /></div><h3>Business Consultancy of the Year</h3><p>CorporateLiveWire Global Awards 2024/25</p></div>
          <div className="card"><div className="ic" style={{ background: "#FBF0DD", color: "var(--amber)" }}><ITrophy /></div><h3>Carbon Management Supplier</h3><p>The Matcha Initiative</p></div>
          <div className="card"><div className="ic" style={{ background: "#E2F1E8", color: "var(--green)" }}><ICheck /></div><h3>NOCN endorsement</h3><p>On five MASSIVUE programmes</p></div>
        </Stagger>
        <Reveal className="partners"><small>Education partners</small><span>NTUC LearningHub</span><span>Asia e University</span><span>TÜV NORD</span><span>NOCN Group</span></Reveal>
      </div></section>

      <section className="sec band"><div className="wrap">
        <Reveal className="head"><span className="eyebrow">Client results</span><h2>What our consulting work <span className="it">has delivered.</span></h2><p>Client names are kept private. Figures from MASSIVUE case studies.</p></Reveal>
        <Stagger className="cards c3">
          {RESULTS.map(([t, n, p]) => <div className="card" key={t + n}><span className="eyebrow" style={{ marginBottom: 8 }}>{t}</span><b style={{ display: "block", fontSize: "2.4rem", color: "var(--ink)", letterSpacing: "-.04em", lineHeight: 1 }}>{n}</b><p style={{ marginTop: 8 }}>{p}</p></div>)}
        </Stagger>
        <Reveal style={{ marginTop: 24 }}><a className="lnk" href="https://massivue.com/case-studies" target="_blank" rel="noopener">Read the case studies ↗</a></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head"><span className="eyebrow">Our own methods</span><h2>Frameworks we built <span className="it">and teach.</span></h2></Reveal>
        <Stagger className="cards c3">
          <a className="card" href="https://massivue.com/protum" target="_blank" rel="noopener"><h3>Protum™</h3><p>Our operating model for making AI work with people: six business capabilities and a 9-minute decision framework.</p><p className="lnk" style={{ marginTop: 12 }}>Learn more ↗</p></a>
          <a className="card" href="https://massivue.com/sustainagility" target="_blank" rel="noopener"><h3>SustainAgility™</h3><p>Building sustainability into every decision, aligned to the UN SDGs, GRI, TCFD and CSRD.</p><p className="lnk" style={{ marginTop: 12 }}>Learn more ↗</p></a>
          <a className="card" href="https://xcelgreen.com/" target="_blank" rel="noopener"><h3>Xcelgreen</h3><p>The AI-powered ESG platform behind SustainAgility, tracking carbon across Scope 1, 2 and 3.</p><p className="lnk" style={{ marginTop: 12 }}>Visit ↗</p></a>
        </Stagger>
      </div></section>

      <section className="sec ink"><div className="wrap">
        <Reveal className="head c"><h2>Bring the Academy to your team <span className="it">or university.</span></h2></Reveal>
        <Reveal className="callrow" style={{ marginTop: 0 }}><Btn kind="w" href={CAL + "why-bottom"}>Book a call</Btn></Reveal>
      </div></section>
    </>
  );
}
