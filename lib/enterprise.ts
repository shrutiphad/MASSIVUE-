/* Enterprise page content (final-1 brief, Dec 2026). */
import { ScanSearch, Users, Gauge, Building2 } from "lucide-react";
import type { Step } from "./home";

/* Rotating hero word, each with its own accent colour */
export const TEAMS: { word: string; color: string }[] = [
  /* Order and colours from Shruti (Dec 2026): orange, green, yellow, red */
  { word: "HR", color: "#D9731F" },
  { word: "finance", color: "#2F8559" },
  { word: "operations", color: "#B58300" },
  { word: "leadership", color: "#C8402F" },
];

export type Tone = "blue" | "green" | "amber" | "coral";
export type Offer = { title: string; line: string; tone: Tone; formats?: string[] };

export const OFFERS: Offer[] = [
  { title: "Courses for every role", line: "Self-paced micro-credentials, each with a capstone on your team's own work.", tone: "blue" },
  { title: "Live workshops and masterclasses", line: "Hands-on sessions on the AI tools your teams already use.", tone: "green" },
  { title: "Advisory for leaders", line: "Help department heads decide where AI fits and how to roll it out.", tone: "amber" },
];

export const ENT_STEPS: Step[] = [
  { title: "Diagnose", line: "A free AI fluency check on one team.", Icon: ScanSearch },
  { title: "Pilot", line: "Ten people, one workflow, trained on your own tools.", Icon: Users },
  { title: "Measure", line: "Time and quality, before and after.", Icon: Gauge },
  { title: "Expand", line: "Team by team, with advisory for leaders.", Icon: Building2 },
];

export const DEPARTMENTS: { title: string; line: string; tone: Tone }[] = [
  { title: "Sales", line: "Research accounts and draft outreach in less time.", tone: "blue" },
  { title: "Finance", line: "Summarise reports and check figures faster.", tone: "green" },
  { title: "HR", line: "Draft policies, job posts and onboarding material.", tone: "amber" },
  { title: "Operations", line: "Document processes and turn updates into clear reports.", tone: "coral" },
];

/* Kept for GapLine.tsx (no longer on the page) */
export const GAP_SETUP = "Most teams already have AI in their workflow.";
export const GAP_LINE = "We help your people use it well, so everyday work gets done better and faster.";
