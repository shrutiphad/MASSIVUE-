/* University page content (final-1 brief, Dec 2026).
   Never: campus, classroom, placement, job-ready, industry-ready, "real industry projects".
   Faculty sessions are general AI. Students get exposure to industry AI courses. */
import { ScanSearch, Users, Gauge, Building2 } from "lucide-react";
import type { Step, Level } from "./home";
import MV from "./courses";
import type { Offer } from "./enterprise";

export const UNI_WAYS: Offer[] = [
  { title: "Upskill your faculty", line: "Live sessions that help faculty use AI well in teaching, research and everyday work.", tone: "blue",
    formats: ["Monthly masterclass series", "Department sprint", "Multi-day bootcamp", "Train-the-trainer"] },
  { title: "Upskill your students", line: "Industry-led AI courses that give students exposure to how AI is used at work.", tone: "green",
    formats: ["Course access for a batch", "Masterclasses alongside your programme", "Short bootcamp", "Credit course, where your rules allow"] },
  { title: "Refresh your curriculum", line: "Add industry AI tracks to your programmes without building them from scratch.", tone: "amber",
    formats: ["Co-branded tracks", "Licence under your brand", "Referral"] },
];

export const UNI_STEPS: Step[] = [
  { title: "Check", line: "A free AI fluency check with one department.", Icon: ScanSearch },
  { title: "Pilot", line: "Faculty sessions, a student batch, or both.", Icon: Users },
  { title: "Review", line: "Results reviewed at 30 and 60 days.", Icon: Gauge },
  { title: "Expand", line: "More departments, more batches, co-branded tracks.", Icon: Building2 },
];

/* Learning path for students, by year of study (UNI-LEVELS brief, Dec 2026).
   Faculty are covered in UNI_WAYS, not here. Each example course links to its massivue.com page. */
const course = (name: string) => {
  const c = (MV.C as unknown as { n: string; url: string }[]).find((x) => x.n === name);
  if (!c) throw new Error(`Unknown course: ${name}`);
  return { name: c.n, url: c.url };
};
export const UNI_LEVELS: Level[] = [
  { n: 1, name: "Associate", year: "1st–2nd year", does: "New to AI? Use it well in coursework and everyday tasks.", course: course("AI for Non-Tech Professionals") },
  { n: 2, name: "Practitioner", year: "Final year", does: "Apply AI to projects and case work.", course: course("Generative AI & Prompt Engineering") },
  { n: 3, name: "Specialist", year: "Master's", does: "Go deep in one field: finance, HR, banking or ESG.", course: course("AI-Powered Financial Advisory") },
  { n: 4, name: "Enterprise Leader", year: "MBA", does: "Lead AI strategy and governance.", course: course("AI for Business Executives (AIBE)") },
];
