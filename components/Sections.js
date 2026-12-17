import Link from "next/link";
import { Reveal, Stagger, Counter, Btn } from "./ui";
import { ITrophy, ICheck, ITeam, IBook, IBadge } from "./Icons";

export function Proof() {
  return (
    <section className="proof" aria-label="Our track record"><div className="wrap">
      <Stagger className="nums">
        <div className="num"><span className="ico" style={{ background: "#E1EAF7", color: "#1E4E9C" }}><ITeam /></span><Counter value="5,000+" /><span>professionals trained</span></div>
        <div className="num"><span className="ico" style={{ background: "#E2F1E8", color: "#2F8559" }}><IBook /></span><Counter value="32" /><span>micro-credentials</span></div>
        <div className="num"><span className="ico" style={{ background: "#FFF1DA", color: "#C2811F" }}><IBadge /></span><Counter value="14" /><span>certifications</span></div>
        <div className="num"><span className="ico" style={{ background: "#FDE7E0", color: "#D65A3A" }}><ITrophy /></span><Counter value="3" /><span>industry awards</span></div>
      </Stagger>
      <Reveal className="pbox"><small>Education partners</small><div className="plist"><span>NTUC LearningHub</span><span>Asia e University</span><span>TÜV NORD</span><span>NOCN Group</span></div></Reveal>
    </div></section>
  );
}

export function Crumb({ here }) {
  return <Reveal className="crumb" y={10}><Link href="/">← MASSIVUE Academy</Link><span>/</span><span>{here}</span></Reveal>;
}

export function Check({ children }) {
  return <li><ICheck />{children}</li>;
}
