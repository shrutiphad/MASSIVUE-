import Link from "next/link";
export default function Footer() {
  return (
    <footer><div className="wrap">
      <div className="fgrid">
        <div><Link className="logo" href="/"><img src="/img/logo_white.png" alt="MASSIVUE" width="124" height="40" /><span>ACADEMY</span></Link>
          <p style={{ marginTop: 14, maxWidth: 330 }}>The learning arm of MASSIVUE, an AI and sustainability consulting firm founded in Singapore.</p></div>
        <div><h4>Academy</h4><Link href="/courses">All courses</Link><Link href="/academy/enterprises">For enterprises</Link><Link href="/academy/universities">For universities &amp; institutions</Link><Link href="/why-massivue">Why MASSIVUE</Link></div>
        <div><h4>MASSIVUE</h4><a href="https://massivue.com" target="_blank" rel="noopener">massivue.com ↗</a><a href="https://massivue.com/protum" target="_blank" rel="noopener">Protum™ ↗</a><a href="https://massivue.com/case-studies" target="_blank" rel="noopener">Case studies ↗</a><a href="https://linkedin.com/company/massivue" target="_blank" rel="noopener">LinkedIn ↗</a></div>
        <div><h4>Contact</h4><a href="mailto:hello@massivue.com">hello@massivue.com</a><a href="tel:+6564071053">+65 6407 1053</a><span>Singapore</span></div>
      </div>
      <div className="fb">© 2026 MASSIVUE · <a style={{ display: "inline" }} href="https://massivue.com/privacy-policy" target="_blank" rel="noopener">Privacy</a></div>
    </div></footer>
  );
}
