import Link from "next/link";
import { Reveal, Stagger, Counter, Btn } from "./ui";
import { ITrophy, ICheck } from "./Icons";

export function Proof({ title = "Built by MASSIVUE, an award-winning AI and sustainability consulting firm." }) {
  return (
    <section className="proof" aria-label="Our track record"><div className="wrap">
      <Reveal><p className="eyebrow" style={{ marginBottom: 26 }}>{title}</p></Reveal>
      <Stagger className="nums">
        <div className="num"><Counter value="5,000+" /><span>professionals trained</span></div>
        <div className="num"><Counter value="32" /><span>micro-credentials</span></div>
        <div className="num"><Counter value="14" /><span>certifications</span></div>
        <div className="num"><Counter value="3" /><span>industry awards</span></div>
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
