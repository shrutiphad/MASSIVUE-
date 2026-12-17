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
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=Instrument+Serif:ital@0;1&display=swap" rel="stylesheet" />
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
