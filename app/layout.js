import { Inter, Fraunces } from "next/font/google";
import { ACADEMY, BASE, PRIVACY, STORE } from "../lib/site";
import "./base.css";
import "./test.css";
import "./result.css";

const inter = Inter({ subsets: ["latin"], variable: "--inter", display: "swap" });
const fraunces = Fraunces({ subsets: ["latin"], style: "italic", axes: ["opsz"], variable: "--fraunces", display: "swap" });

export const metadata = {
  title: "AI fluency test | MASSIVUE Academy",
  description: "Ten questions about your own work or studies. See where you stand, what to fix first and what to do this week. Free, with a two-page report.",
  /* preview when the link is shared (picture: app/opengraph-image.jpg) */
  metadataBase: new URL(process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000"),
  openGraph: { type: "website", siteName: "MASSIVUE Academy", title: "How fluent are you in AI?", description: "Ten questions about your own work or studies. See where you stand, what to fix first and what to do this week." },
  twitter: { card: "summary_large_image" },
  robots: { index: false, follow: false },
};
export const viewport = { width: "device-width", initialScale: 1, viewportFit: "cover", themeColor: "#12304D" };

/* A refresh or a special link opens another screen: keep the first one hidden until we know which */
const wait = `try{if(sessionStorage.getItem("${STORE}")||/[?&](role|c|again)=/.test(location.search))document.documentElement.classList.add("wait")}catch(e){}`;

export default function Layout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${fraunces.variable}`} suppressHydrationWarning>
      <head><script dangerouslySetInnerHTML={{ __html: wait }} /></head>
      <body>
        <header className="top">
          <div className="wrap">
            <a className="logo" href={ACADEMY} aria-label="MASSIVUE Academy">
              <img className="dark" src={`${BASE}/logo_black.png`} alt="" width="117" height="38" /><img className="light" src={`${BASE}/logo_white.png`} alt="" width="117" height="38" /><span>ACADEMY</span>
            </a>
          </div>
        </header>
        <main className="wrap">
          <noscript><p className="noscript">This test needs JavaScript. Please turn it on and open the page again.</p></noscript>
          {children}
        </main>
        <footer className="foot"><div className="wrap"><span>© 2026 MASSIVUE</span><a href={PRIVACY}>Privacy</a></div></footer>
      </body>
    </html>
  );
}
