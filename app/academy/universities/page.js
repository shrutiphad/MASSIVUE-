import "../../v13.css";
import { Reveal, Stagger, Btn, BrowseBtn, Faq, Newsletter, Tabs } from "../../../components/ui";
import { Proof, Crumb } from "../../../components/Sections";
import { ICap, IBadge, IBook, ICheck } from "../../../components/Icons";
import { CAL, TEST } from "../../../lib/site";

export const metadata = {
  title: "Upskilling for universities and colleges | MASSIVUE Academy",
  description: "Industry-led AI and sustainability upskilling for faculty and students: faculty sessions, student courses with hands-on projects, and tracks built into your curriculum.",
};

const OFFER = [
  ["For faculty", "Bring current industry practice into teaching", "Faculty are experts in their subject, with little time to learn new tools. We help them understand AI and use it well in their teaching and work.",
    ["Masterclass series, for example 1 hour a month", "Capability sprint for one department", "Multi-day bootcamp", "Train-the-trainer to teach our content"],
    ["Free capability check in one department", "Pilot session or sprint", "Review at 30 and 60 days"]],
  ["For students", "Applied skills students can show", "Students learn the theory in class. Each of our courses ends with a hands-on project from real industry work, reviewed by our team.",
    ["Course access for a batch", "Masterclasses alongside your course", "Bootcamp or pre-placement sprint", "A credit course built from our courses, where your rules allow"],
    ["Pick one programme or batch", "Start at Associate level, no background needed", "Review results at the end of term"]],
  ["Curriculum", "Add industry tracks without building them from scratch", "New courses take months to design and approve. Map our courses to your programmes instead.",
    ["Co-branded tracks: your name and ours on the certificate", "Licence: our courses under your own brand", "Referral: students enrol, you promote"],
    ["Share your programme list", "We map tracks to it", "Agree a pilot for one programme"]],
];

export default function Universities() {
  return (
    <>
      <section className="hero paper hero-full hero-lb"><div className="wrap">
        <Reveal delay={0.05}><h1><span className="l1">Bring industry-led AI expertise to your</span> <span className="l2">institution &amp; curriculum.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead hero-sm">Upskill faculty and give students practical, real-world exposure.</p></Reveal>
        <Reveal delay={0.15} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn></Reveal>
      </div></section>

      <Proof />

      <section className="sec" id="offer"><div className="wrap">
        <Reveal className="head"><h2>Two groups. <span className="it">One partner.</span></h2><p>Choose where to start: faculty, students, or your curriculum.</p></Reveal>
        <Reveal><Tabs labels={OFFER.map((o) => o[0])}>
          {OFFER.map(([k, h, p, run, first]) => (
            <div className="cards c2" key={k}>
              <div className="card"><h3 style={{ fontSize: "1.35rem" }}>{h}</h3><p style={{ marginTop: 8 }}>{p}</p><ul className="ul">{run.map((r) => <li key={r}>{r}</li>)}</ul></div>
              <div className="card" style={{ background: "var(--paper2)" }}><h3 style={{ marginBottom: 4 }}>First step</h3><ul className="ul" style={{ marginTop: 0 }}>{first.map((r) => <li key={r}>{r}</li>)}</ul></div>
            </div>
          ))}
        </Tabs></Reveal>

        <Reveal className="head" style={{ marginTop: 80 }}><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>Industry moves faster <span className="it">than a syllabus.</span></h2></Reveal>
        <Stagger className="cards c3">
          <div className="card"><h3>Syllabus updates take time</h3><p>Tools change every semester. Course approvals take much longer.</p></div>
          <div className="card"><h3>Faculty are stretched</h3><p>Experts in their subject, with little time to learn new tools.</p></div>
          <div className="card"><h3>Employers look for applied skill</h3><p>They want to see skills used on real problems, not only theory.</p></div>
        </Stagger>

        <Reveal className="head" style={{ marginTop: 80 }}><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>Start with one department</h2></Reveal>
        <Stagger className="steps s4">
          <div className="st"><h3>Check</h3><p>A free readiness check with one department.</p></div>
          <div className="st"><h3>Pilot</h3><p>Faculty sessions, a student batch, or both.</p></div>
          <div className="st"><h3>Review</h3><p>We review results at 30 and 60 days, in step with your semester.</p></div>
          <div className="st"><h3>Expand</h3><p>More departments, more batches, co-branded tracks.</p></div>
        </Stagger>

        <Reveal className="cta-row"><BrowseBtn /></Reveal>
      </div></section>

      <section className="sec ink"><div className="wrap">
        <Reveal className="head c"><h2>Let's look at <span className="it">one department.</span></h2><p style={{ color: "#C9D3E3" }}>In 30 minutes we look at what your faculty and students need, and what a first pilot could be.</p></Reveal>
        <Reveal className="callrow" style={{ marginTop: 10 }}><Btn kind="w" href={CAL + "university"}>Book a call</Btn></Reveal>
      </div></section>

      <section className="sec"><div className="wrap">
        <Reveal className="head c"><h2>Frequently asked questions</h2></Reveal>
        <Faq items={[
          ["Do faculty need an AI background?", "No. Sessions start from the basics, with practical exercises."],
          ["Which subjects does this work for?", "Any. Most interest comes from computing, commerce, management and science departments. We tailor the track to each."],
          ["Can this count toward credits?", "Where your rules allow, our courses can be built into a credit course. We work that out with your academic team."],
          ["Can the certificate carry our name?", "Yes. Co-branded tracks carry your institution's name and ours."],
          ["How long does a pilot take?", "Usually one term, with reviews at 30 and 60 days."],
        ]} />
        <Newsletter text="Notes for academic leaders on AI and industry skills. About once a month." />
      </div></section>
    </>
  );
}
