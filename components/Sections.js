import Link from "next/link";
import { Reveal, Stagger, Counter, Btn } from "./ui";
import { ITrophy, ICheck, ITeam, IBook, IBadge } from "./Icons";

export function Proof({ title = "Built by MASSIVUE. Award-winning." }) {
  return (
    <section className="proof" aria-label="Our track record"><div className="wrap">
      <Reveal><p className="ph">{title}</p></Reveal>
      <Stagger className="nums">
        <div className="num"><span className="ico" style={{ background: "var(--blue2)", color: "var(--blue)" }}><ITeam /></span><Counter value="5,000+" /><span>professionals trained</span></div>
        <div className="num"><span className="ico" style={{ background: "#FFF1DA", color: "var(--amber)" }}><IBook /></span><Counter value="32" /><span>micro-credentials</span></div>
        <div className="num"><span className="ico" style={{ background: "#E2F1E8", color: "var(--green)" }}><IBadge /></span><Counter value="14" /><span>certifications</span></div>
        <div className="num"><span className="ico" style={{ background: "#FDE7E0", color: "var(--coral)" }}><ITrophy /></span><Counter value="3" /><span>industry awards</span></div>
      </Stagger>
      <Reveal className="partners"><small>Education partners</small><span>NTUC LearningHub</span><span>Asia e University</span><span>TÜV NORD</span><span>NOCN Group</span></Reveal>
      <Reveal className="award"><i><ITrophy /></i><span>Best AI-Led Business Transformation Consultancy, Singapore Business Awards 2026</span></Reveal>
    </div></section>
  );
}

export function Crumb({ here }) {
  return <Reveal className="crumb" y={10}><Link href="/">← MASSIVUE Academy</Link><span>/</span><span>{here}</span></Reveal>;
}

export function Check({ children }) {
  return <li><ICheck />{children}</li>;
}
