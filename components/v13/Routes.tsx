import Link from "next/link";
import { Building2, GraduationCap, ArrowRight } from "lucide-react";

/* Two compact buyer routes, high on the page. Labels and destinations from v11. */
export default function Routes() {
  return (
    <nav className="v13-routes" aria-label="For organisations"><div className="wrap">
      <Link href="/academy/enterprises" className="v13-route">
        <span className="v13-route-i"><Building2 size={20} strokeWidth={1.75} aria-hidden /></span>
        <span className="v13-route-t">Startups and enterprises</span>
        <ArrowRight className="v13-route-a" size={18} strokeWidth={2} aria-hidden />
      </Link>
      <Link href="/academy/universities" className="v13-route">
        <span className="v13-route-i"><GraduationCap size={20} strokeWidth={1.75} aria-hidden /></span>
        <span className="v13-route-t">Universities and colleges</span>
        <ArrowRight className="v13-route-a" size={18} strokeWidth={2} aria-hidden />
      </Link>
    </div></nav>
  );
}
