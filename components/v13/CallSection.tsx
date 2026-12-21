"use client";
import { useRef, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { CalendarDays, ArrowRight } from "lucide-react";
import { useArmed } from "./motion";
import { TEST } from "../../lib/site";

/* Closing section on the B2B pages: heading on the left, an invite card on the right
   showing what the 30-minute call covers. On reveal the card rises, the agenda rows tick in
   one by one and the button arrow nudges once. No JS or reduced motion: everything static. */
export default function CallSection({ heading, agenda, href }: { heading: ReactNode; agenda: string[]; href: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const armed = useArmed();
  return (
    <section ref={ref} className={`call-sec${armed ? " is-armed" : ""}${seen ? " is-in" : ""}`} aria-labelledby="call-h">
      <div className="wrap call-in">
        <h2 id="call-h">{heading}</h2>
        <div className="call-side">
          <div className="call-card">
            <p className="call-head"><CalendarDays size={20} strokeWidth={1.9} aria-hidden="true" /><span>30-minute call · Video · Free</span></p>
            <ol className="call-agenda">
              {agenda.map((a, i) => (
                <li key={a} style={{ ["--i" as string]: i }}><span className="call-n" aria-hidden="true">{i + 1}</span><span>{a}</span></li>
              ))}
            </ol>
            <a className="btn p call-btn" href={href} target="_blank" rel="noopener">
              Book a call<span className="ar"><ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" /></span>
            </a>
          </div>
          <a className="call-test" href={TEST} target="_blank" rel="noopener">Not ready? Take the free AI fluency test →</a>
        </div>
      </div>
    </section>
  );
}
