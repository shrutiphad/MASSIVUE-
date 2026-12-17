import { Reveal, Stagger, Btn, BrowseBtn, Ladder, Faq, Newsletter, Tabs } from "../../../components/ui";
import { Proof, Crumb } from "../../../components/Sections";
import { ILive, IBadge, IChart, ITeam, ITool, IBook, IShield } from "../../../components/Icons";
import { CAL, TEST } from "../../../lib/site";

export const metadata = {
  title: "AI training for teams | MASSIVUE Academy",
  description: "AI training for non-technical teams, on the AI tools you already pay for, measured before and after. Start with one team.",
};

const FN = [
  ["Operations", "Reports, documents, repeat tasks and process write-ups.", "Time per task, before and after.", "AI in Business & Work · Generative AI & Prompt Engineering"],
  ["Sales", "Account research, call prep and proposal drafts.", "Prep time per account.", "Generative AI & Prompt Engineering · AI in Business & Work"],
  ["HR", "Screening, onboarding, policy questions and workforce planning.", "Time per hiring step and response time.", "Applied AI HR Talent Management · AI Change Management"],
  ["Finance", "Analysis, reporting and AI business cases.", "Time per report and rework.", "Total Economic Impact of AI · AI-Powered Financial Advisory"],
  ["Delivery / PMO", "Status reports, risk logs, estimates and stakeholder updates.", "Reporting time and how early risks are flagged.", "AI-Powered Program & Delivery Management · AI Project Management"],
];

export default function Enterprises() {
  return (
    <>
      <section className="hero paper"><div className="wrap">
        <Crumb here="For teams" />
        <Reveal><span className="kick"><i />For startups and enterprises</span></Reveal>
        <Reveal delay={0.05}><h1>AI training for your teams, <span className="it">on your own tools, measured.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead">For non-technical teams in operations, sales, HR and finance. Better, faster work with the AI tools you already pay for.</p></Reveal>
        <Reveal delay={0.15} className="ctas"><Btn href={TEST}>Take your team's free AI fluency test</Btn><span className="cta-note">15 quick questions. See how AI-fluent your team is today.</span></Reveal>
        <Stagger className="offers">
          <a href="#how" className="oc"><span className="dot" style={{ background: "var(--coral)" }}><ILive /></span><h3>Live workshops on your tools</h3><p>Hands-on sessions built around your team's real work, on Copilot, ChatGPT, Claude, Gemini or your own approved tools.</p></a>
          <a href="#how" className="oc"><span className="dot" style={{ background: "var(--amber)" }}><IBadge /></span><h3>Courses by role and level</h3><p>Short self-paced courses, each with a reviewed project and a badge. Certifications for people who want proof.</p></a>
          <a href="#how" className="oc"><span className="dot" style={{ background: "var(--green)" }}><IChart /></span><h3>A before-and-after measure</h3><p>We check AI fluency at the start and the end, and track time and quality on one workflow.</p></a>
          <a href="#how" className="oc"><span className="dot" style={{ background: "var(--blue)" }}><ITeam /></span><h3>Advisory for leaders</h3><p>Masterclasses and one-to-one sessions for department heads deciding where AI fits.</p></a>
        </Stagger>
      </div></section>

      <Proof title="Built by the consultants who run AI transformation for banks, insurers and manufacturers." />

      <section className="sec" id="how"><div className="wrap">
        <Reveal className="head"><span className="eyebrow">How it works</span><h2>Start with one team. <span className="it">Expand when it works.</span></h2><p>Most teams already have AI licences. We close the gap between having the tools and using them well.</p></Reveal>
        <Stagger className="steps s4">
          <div className="st"><h3>Diagnose</h3><p>A free AI fluency check on one team, so you know where people stand.</p></div>
          <div className="st"><h3>Pilot</h3><p>10 people, one workflow, trained on your own tools: a workshop, courses, or both.</p></div>
          <div className="st"><h3>Measure</h3><p>Time and quality on that workflow, before and after, tracked with your team.</p></div>
          <div className="st"><h3>Expand</h3><p>More seats and more functions, plus advisory for department heads.</p></div>
        </Stagger>

        <Reveal className="head" style={{ marginTop: 80 }}><span className="eyebrow">By function</span><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>What changes, team by team</h2></Reveal>
        <Reveal><Tabs labels={FN.map((f) => f[0])}>
          {FN.map(([n, w, m, c]) => (
            <div className="cards c3" key={n}>
              <div className="card"><div className="ic"><ITool /></div><h3>Where AI helps</h3><p>{w}</p></div>
              <div className="card"><div className="ic"><IChart /></div><h3>What we measure</h3><p>{m}</p></div>
              <div className="card"><div className="ic"><IBook /></div><h3>Courses that fit</h3><p>{c}</p></div>
            </div>
          ))}
        </Tabs></Reveal>

        <div className="split" style={{ marginTop: 80 }}>
          <div className="stick"><Reveal><span className="eyebrow">Levels</span><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>Four levels <span className="it">for your people.</span></h2><p style={{ marginTop: 14 }}>From everyday use to leading AI across the business.</p></Reveal>
            <Reveal className="card" style={{ marginTop: 24 }}><div className="ic"><IShield /></div><h3>Banks, insurers and regulated teams</h3><p>We train on the tools your IT team has approved, with clear rules on what data goes in and where a person must review the output.</p></Reveal></div>
          <Ladder>
            <Reveal className="lv"><span className="n">Level 1</span><h3>Associate</h3><p>Everyday tasks done faster and safely, with the tools your team already has.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 2</span><h3>Practitioner</h3><p>AI built into your team's real workflows and projects.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 3</span><h3>Specialist</h3><p>Deeper skill in HR, finance, banking or programme delivery.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 4</span><h3>Enterprise Leader</h3><p>Lead how AI is used across your domain: strategy, governance and change.</p></Reveal>
          </Ladder>
        </div>

        <Reveal className="cta-row"><BrowseBtn /><span className="cta-note">See every course your teams can take.</span></Reveal>
      </div></section>

      <section className="sec ink"><div className="wrap">
        <Reveal className="head c"><span className="eyebrow">Talk to our team</span><h2>Let's look at <span className="it">one team and one workflow.</span></h2><p style={{ color: "#C9D3E3" }}>In 30 minutes we map where AI can help, what we would measure, and what a first pilot looks like.</p></Reveal>
        <Reveal className="callrow" style={{ marginTop: 10 }}><Btn kind="w" href={CAL + "enterprise"}>Book a call</Btn><span className="cta-note" style={{ color: "#AEB9CC" }}>Or start with the free AI fluency test above.</span></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head c"><span className="eyebrow">Questions</span><h2>Frequently asked questions</h2></Reveal>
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
