/* University page content (final-1 brief, Dec 2026).
   Never: campus, classroom, placement, job-ready, industry-ready, "real industry projects".
   Faculty sessions are general AI. Students get exposure to industry AI courses. */
import { ScanSearch, Users, Gauge, Building2 } from "lucide-react";
import type { Step, Level } from "./home";
import type { Offer } from "./enterprise";

export const UNI_WAYS: Offer[] = [
  { title: "Upskill your faculty", line: "Live sessions that help faculty use AI well in teaching, research and everyday work.", tone: "blue" },
  { title: "Upskill your students", line: "Industry-led AI courses that give students exposure to how AI is used at work.", tone: "green" },
  { title: "Refresh your curriculum", line: "Add industry AI tracks to your programmes without building them from scratch.", tone: "amber" },
];

export const UNI_STEPS: Step[] = [
  { title: "Check", line: "A free AI fluency check with one department.", Icon: ScanSearch },
  { title: "Pilot", line: "Faculty sessions, a student batch, or both.", Icon: Users },
  { title: "Review", line: "Results reviewed at 30 and 60 days.", Icon: Gauge },
  { title: "Expand", line: "More departments, more batches, co-branded tracks.", Icon: Building2 },
];

/* Learning path by year of study, with faculty at the top (Shruti, 21 Dec 2026).
   No level names and no course links here: the Browse button below the path leads to all courses. */
export const UNI_LEVELS: Level[] = [
  { n: 1, name: "1st–2nd year", does: "New to AI? Use it well in coursework and everyday tasks." },
  { n: 2, name: "Final year", does: "Apply AI to projects and case work." },
  { n: 3, name: "Master's & MBA", does: "Go deep in one field, such as finance, HR, banking or ESG, and lead AI work." },
  { n: 4, name: "AI-ready faculty", does: "Bring AI into teaching, research and everyday academic work." },
];
