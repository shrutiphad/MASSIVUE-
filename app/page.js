import Link from "next/link";
import { Reveal, Stagger, Btn, BrowseBtn, Ladder, Faq, Newsletter } from "../components/ui";
import { Proof, Check } from "../components/Sections";
import { IBadge, ILive, ITeam, ICap } from "../components/Icons";
import { CAL, TEST } from "../lib/site";

export default function Home() {
  return (
    <>
      {/* 1 · HERO: statement, one CTA, four offers */}
      <section className="hero paper"><div className="wrap">
        <Reveal><span className="kick"><i />MASSIVUE Academy · AI and sustainability training</span></Reveal>
        <Reveal delay={0.05}><h1>We train your people to use AI <span className="it">in the work they already do.</span></h1></Reveal>
        <Reveal delay={0.1}><p className="lead">Short courses, real projects, verified badges.</p></Reveal>
        <Reveal delay={0.15} className="ctas"><Btn href={TEST}>Take the free AI fluency test</Btn><span className="cta-note">15 quick questions. See where you stand today.</span></Reveal>

        <Stagger className="offers">
          <Link href="#learn" className="oc">
            <span className="dot" style={{ background: "var(--amber)" }}><IBadge /></span>
            <h3>Courses that add up to a certification</h3>
            <div className="chain" aria-label="Course, then badge, then certification">
              <span>Course · 80 min</span><b>→</b><span className="bd">Badge</span><b>→</b><span className="bd">2–4 badges</span><b>→</b><span className="ce">Certification</span>
            </div>
            <p>Each course is a micro-credential. Pass it and you earn a badge. Collect 2 to 4 badges at one level and you earn a certification.</p>
            <span className="go">How it works ↓</span>
          </Link>
          <Link href="#learn" className="oc">
            <span className="dot" style={{ background: "var(--coral)" }}><ILive /></span>
            <h3>Live masterclasses and workshops</h3>
            <p>Live sessions led by MASSIVUE consultants, online or in person, built around real work and the tools you use.</p>
            <span className="go">See formats ↓</span>
          </Link>
          <Link href="/academy/enterprises" className="oc">
            <span className="dot" style={{ background: "var(--blue)" }}><ITeam /></span>
            <h3>Upskilling for enterprise teams</h3>
            <p>Train non-technical teams to use AI in their daily work. Start with one team, measure the change, then expand.</p>
            <span className="go">For teams →</span>
          </Link>
          <Link href="/academy/universities" className="oc">
            <span className="dot" style={{ background: "var(--violet)" }}><ICap /></span>
            <h3>Industry-relevant learning for universities</h3>
            <p>Our courses built into your curriculum, so students complete hands-on industry projects before they graduate, and faculty stay current.</p>
            <span className="go">For universities →</span>
          </Link>
        </Stagger>
      </div></section>

      {/* 2 · CREDIBILITY */}
      <Proof />

      {/* 3 · WHAT YOU GET */}
      <section className="sec" id="learn"><div className="wrap">
        <Reveal className="head"><span className="eyebrow">What you get</span><h2>Courses, badges and certifications, <span className="it">explained.</span></h2><p>Everything is short, practical and built from our consulting work.</p></Reveal>

        <Stagger className="gloss">
          <div className="g"><span className="k" style={{ background: "var(--blue2)", color: "var(--blue)" }}>Step 1</span><span className="plus">+</span><h3>Micro-credential</h3><p>A short course on one skill: about 80 minutes of lessons, then a project from your own work.</p></div>
          <div className="g"><span className="k" style={{ background: "#FBF0DD", color: "#8A5A12" }}>Step 2</span><span className="plus">+</span><h3>Badge</h3><p>Pass the course and our team reviews your project. You get a digital badge with a public link anyone can verify. Add it to LinkedIn in one click.</p></div>
          <div className="g"><span className="k" style={{ background: "#E2F1E8", color: "#1E5E3D" }}>Step 3</span><span className="plus">=</span><h3>Certification</h3><p>Earn 2 to 4 badges at the same level and they stack into a full certification for that level.</p></div>
        </Stagger>

        <div className="split" style={{ marginTop: 72 }}>
          <div className="stick">
            <Reveal><span className="eyebrow">Subjects and levels</span><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>Two subjects. <span className="it">Four levels.</span></h2>
              <p style={{ marginTop: 14 }}>Start where you are. Each level builds on the one before.</p></Reveal>
            <div className="subj" style={{ marginTop: 24 }}>
              <Reveal className="sb"><h3>AI &amp; Digital Transformation</h3><p>Use AI at work, build it into projects, and lead change with it.</p>
                <div className="tags"><span>Prompting</span><span>AI tools at work</span><span>AI projects</span><span>AI for HR</span><span>AI for finance and banking</span><span>AI strategy</span></div></Reveal>
              <Reveal className="sb" delay={0.08}><h3>Sustainability &amp; Green Finance</h3><p>Understand ESG, manage carbon and finance the transition.</p>
                <div className="tags"><span>ESG basics</span><span>Green finance</span><span>Carbon accounting</span><span>ESG risk</span><span>Net zero</span></div></Reveal>
            </div>
          </div>
          <Ladder>
            <Reveal className="lv"><span className="n">Level 1</span><h3>Associate</h3><p>Use AI tools well and safely in everyday work: choosing the right tool, writing prompts that work, checking the output.</p><p className="who">For anyone. No background needed.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 2</span><h3>Practitioner</h3><p>Build AI into real workflows and projects: generative AI workflows, AI project management, AI business cases.</p><p className="who">For team leads and people who run projects.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 3</span><h3>Specialist</h3><p>Go deep in one field: AI for HR, finance, banking or programme delivery; ESG risk, net zero and green finance.</p><p className="who">For specialists and heads of function.</p></Reveal>
            <Reveal className="lv"><span className="n">Level 4</span><h3>Enterprise Leader</h3><p>Lead AI strategy, governance and change across the business.</p><p className="who">For senior leaders and executives.</p></Reveal>
          </Ladder>
        </div>

        <Reveal className="head" style={{ marginTop: 80 }}><span className="eyebrow">Two ways to learn</span><h2 style={{ fontSize: "clamp(1.7rem,4vw,2.5rem)" }}>On your own, or live with us.</h2></Reveal>
        <Stagger className="cards c2">
          <div className="card"><h3>Self-paced courses</h3><p>Learn at your own pace. Each course ends with a reviewed project and a badge.</p>
            <ul className="ul"><li>About 80 minutes per course</li><li>A project from your own work</li><li>Badges that stack into certifications</li></ul></div>
          <div className="card"><h3>Live masterclasses and workshops</h3><p>Led by MASSIVUE consultants, for teams, leaders and faculty.</p>
            <ul className="ul"><li>Online or in person</li><li>Built around your real work and tools</li><li>One session or a series</li></ul></div>
        </Stagger>

        <Reveal className="cta-row"><BrowseBtn /><span className="cta-note">See every course, by subject and level.</span></Reveal>
      </div></section>

      {/* 4 · BOOK A CALL: two audiences */}
      <section className="sec ink" id="organisations"><div className="wrap">
        <Reveal className="head c"><span className="eyebrow">For organisations</span><h2>Bring the Academy to your team <span className="it">or university.</span></h2><p style={{ color: "#C9D3E3" }}>We help your people do the work they already do, better and faster, with AI.</p></Reveal>
        <Stagger className="orgs">
          <div className="org">
            <span className="tag" style={{ background: "rgba(143,182,255,.16)", color: "#B9D0FF" }}>Startups and enterprises</span>
            <h3>Upskill your teams to do better work, faster.</h3>
            <p>For non-technical teams in operations, sales, HR and finance, on the AI tools you already pay for.</p>
            <ul><Check>Live workshops built around your team's real work</Check><Check>Courses chosen by role and level</Check><Check>Start with one team, measure the change, then expand</Check></ul>
            <Link className="lnk" href="/academy/enterprises">How it works for teams →</Link>
          </div>
          <div className="org">
            <span className="tag" style={{ background: "rgba(166,150,255,.18)", color: "#CFC6FF" }}>Universities and colleges</span>
            <h3>Upskill your faculty. Strengthen your curriculum.</h3>
            <div className="two">
              <div><b>For faculty</b><span>Hands-on AI sessions in the subjects they already teach.</span></div>
              <div><b>For students</b><span>Courses that fit your curriculum, each with a hands-on industry project.</span></div>
            </div>
            <Link className="lnk" href="/academy/universities">How it works for universities →</Link>
          </div>
        </Stagger>
        <Reveal className="callrow"><Btn kind="w" href={CAL + "home-organisations"}>Book a call</Btn><span className="cta-note" style={{ color: "#AEB9CC" }}>30 minutes with our team.</span></Reveal>
      </div></section>

      {/* 5 · FAQ + NEWSLETTER */}
      <section className="sec"><div className="wrap">
        <Reveal className="head c"><span className="eyebrow">Questions</span><h2>Frequently asked questions</h2></Reveal>
        <Faq items={[
          ["What is MASSIVUE Academy?", "The learning arm of MASSIVUE, an AI and sustainability consulting firm. We train people to use AI and sustainability practice in the work they already do, through short courses and live sessions."],
          ["What is the difference between a course, a badge and a certification?", "A course (micro-credential) teaches one skill in about 80 minutes. Pass it and you earn a badge. Earn 2 to 4 badges at one level and they stack into a certification."],
          ["Do I need a technical background?", "No. Associate courses assume no coding and no AI background. Higher levels build on them."],
          ["Can my company or university arrange training?", "Yes. We run programmes for teams and for universities. Book a call and we will look at what fits."],
          ["What does it cost?", "Each course page shows its price. Team and university programmes are priced by size and format."],
        ]} />
        <Newsletter />
      </div></section>
    </>
  );
}
