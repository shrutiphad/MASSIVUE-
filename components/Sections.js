import Link from "next/link";
import { Reveal, Stagger, Counter, Btn } from "./ui";
import { ITrophy, ICheck, ITeam, IBook, IBadge } from "./Icons";
import { NUM } from "../lib/site";

export function Proof() {
  return (
    <section className="proof" aria-label="Our track record"><div className="wrap">
      <Stagger className="nums">
        <div className="num"><span className="ico" style={{ background: "#E1EAF7", color: "#1E4E9C" }}><ITeam /></span><Counter value={NUM.trained} /><span>professionals trained</span></div>
        <div className="num"><span className="ico" style={{ background: "#E2F1E8", color: "#2F8559" }}><IBook /></span><Counter value={String(NUM.courses)} /><span>micro-credentials</span></div>
        <div className="num"><span className="ico" style={{ background: "#FFF1DA", color: "#C2811F" }}><IBadge /></span><Counter value={String(NUM.certifications)} /><span>certifications</span></div>
        <div className="num"><span className="ico" style={{ background: "#FDE7E0", color: "#D65A3A" }}><ITrophy /></span><Counter value={String(NUM.awards)} /><span>industry awards</span></div>
      </Stagger>
    </div></section>
  );
}

export function Crumb({ here }) {
  return <Reveal className="crumb" y={10}><Link href="/">← MASSIVUE Academy</Link><span>/</span><span>{here}</span></Reveal>;
}

/* Small link back to the main page, above a sub-page hero (no animation) */
export function BackLink() {
  return <p className="hero-back"><Link href="/">← MASSIVUE Academy</Link></p>;
}

export function Check({ children }) {
  return <li><ICheck />{children}</li>;
}
