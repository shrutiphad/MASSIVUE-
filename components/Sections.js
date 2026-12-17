import Link from "next/link";
import { Reveal, Stagger, Counter, Btn } from "./ui";
import { ICheck } from "./Icons";

export function Proof() {
  return (
    <section className="stats"><div className="wrap stgrid">
      <Reveal className="sthead">
        <h2>Our numbers <span className="soft">tell what we do.</span></h2>
        <p>The Academy is built by MASSIVUE, an award-winning consulting firm.</p>
      </Reveal>
      <Stagger className="stcards">
        <div className="stc big"><Counter value="5,000+" /><span>professionals trained</span><i className="dots" aria-hidden /></div>
        <div className="stc"><Counter value="32" /><span>micro-credentials</span></div>
        <div className="stc"><Counter value="14" /><span>certifications</span></div>
        <div className="stc gold"><Counter value="3" /><span>industry awards</span></div>
      </Stagger>
    </div></section>
  );
}

export function Crumb({ here }) {
  return <Reveal className="crumb" y={10}><Link href="/">← MASSIVUE Academy</Link><span>/</span><span>{here}</span></Reveal>;
}

export function Check({ children }) {
  return <li><ICheck />{children}</li>;
}
