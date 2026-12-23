"use client";
import { useRef, useState, type ReactNode } from "react";
import { useInView } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useArmed } from "./motion";
import { TEST } from "../../lib/site";

/* Closing section on the B2B pages. One job: book the call.
   Heading, one line on what the call gives them, the button, a softer test link for people not ready.
   Under a hairline, a slim newsletter row for people not ready to talk at all. Runs straight into the navy footer.
   No JS or reduced motion: everything static. */
export default function CallSection({ heading, line, href, nl }: { heading: ReactNode; line: string; href: string; nl: string }) {
  const ref = useRef<HTMLElement | null>(null);
  const seen = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const armed = useArmed();
  const [done, setDone] = useState(false);
  return (
    <section ref={ref} className={`call-sec call2${armed ? " is-armed" : ""}${seen ? " is-in" : ""}`} aria-labelledby="call-h">
      <div className="wrap call2-in">
        <div className="call2-main">
          <h2 id="call-h">{heading}</h2>
          <p className="call2-line">{line}</p>
          <div className="call2-act">
            <a className="btn w call2-btn" href={href} target="_blank" rel="noopener">
              Book a call<span className="ar"><ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" /></span>
            </a>
            <a className="call-test" href={TEST} target="_blank" rel="noopener">Not ready? Take the free AI fluency test →</a>
          </div>
        </div>
        <div className="call2-nl">
          <p><strong>Not ready to talk yet?</strong> <span>{nl}</span></p>
          {done ? <p className="call2-ok">Thanks. You are on the list.</p> :
            <form onSubmit={(e) => { e.preventDefault(); setDone(true); }}>
              <label className="sr" htmlFor="call2-e">Work email</label>
              <input id="call2-e" type="email" required placeholder="Your work email" />
              <button type="submit">Subscribe</button>
            </form>}
        </div>
      </div>
    </section>
  );
}
