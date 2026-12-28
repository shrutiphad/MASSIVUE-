import "./globals.css";
import { Nav, ScrollProgress, GateProvider } from "../components/ui";
import Footer from "../components/Footer";

export const metadata = {
  title: "MASSIVUE Academy | AI training for the work your people already do",
  description: "Short courses, live masterclasses and team programmes in AI and sustainability, built by MASSIVUE consultants. Real projects, verified badges.",
  openGraph: { title: "MASSIVUE Academy", description: "We train your people to use AI in the work they already do.", type: "website" },
};
export const viewport = { width: "device-width", initialScale: 1, themeColor: "#F4F1EA" };

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400..800&family=Fraunces:ital,opsz,wght@1,9..144,500;1,9..144,600&display=swap" rel="stylesheet" />
        {/* without JavaScript the fade-ins never run: show their content as it is */}
        <noscript><style>{"[data-rv],[data-rv] .si{opacity:1!important;transform:none!important;filter:none!important}"}</style></noscript>
      </head>
      <body>
        <GateProvider>
          <ScrollProgress />
          <Nav />
          <main>{children}</main>
          <Footer />
        </GateProvider>
      </body>
    </html>
  );
}
