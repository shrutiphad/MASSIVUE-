/* University page content (final-1 brief, Dec 2026).
   Never: campus, classroom, placement, job-ready, industry-ready, "real industry projects".
   Faculty sessions are general AI. Students get exposure to industry AI courses. */
import { ScanSearch, Users, Gauge, Building2 } from "lucide-react";
import type { Step } from "./home";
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
