/* V13 homepage content. Every public line here is either shipped v11 copy
   or sourced from the Academy memo / current decks (see V13 handoff). */
import type { LucideIcon } from "lucide-react";
import { BookOpen, Wrench, BadgeCheck, Award, Cpu, Leaf, Boxes, ChartGantt, Compass, ShieldCheck } from "lucide-react";

export type Stat = { value: string; label: string };
export type Step = { title: string; line: string; detail?: string; Icon: LucideIcon };
export type Level = { n: number; name: string; does: string; scope?: string; year?: string; course?: { name: string; url: string } };
export type Theme = { name: string; Icon: LucideIcon; area: string; line?: string };

/* Numbers live in lib/site.js (one place for the whole site) */
import { STATS as SITE_STATS } from "./site";
export const STATS: Stat[] = SITE_STATS;

/* Titles and first lines unchanged from v11; details reuse the v11 FAQ and course-card copy */
export const STEPS: Step[] = [
  { title: "Short course", line: "One skill at a time", detail: "About 80 minutes per course.", Icon: BookOpen },
  { title: "Capstone project", line: "Built on your own work", detail: "A project from your work, reviewed by us.", Icon: Wrench },
  { title: "Verified badge", line: "Reviewed and shareable", detail: "Pass our review and you earn a verified badge.", Icon: BadgeCheck },
  { title: "Certification", line: "Stack 2 to 4 badges", detail: "Badges in one pathway stack into a certification.", Icon: Award },
];

/* Level names match the certifications. Lines from the final-1 brief (Dec 2026). */
export const LEVELS: Level[] = [
  { n: 1, name: "Associate", does: "New to AI? Use it in everyday work, faster and safely." },
  { n: 2, name: "Practitioner", does: "Already using AI? Build it into real workflows and projects." },
  { n: 3, name: "Specialist", does: "Go deep in one field, such as HR, banking, ESG risk or net zero." },
  { n: 4, name: "Enterprise Leader", does: "Leading teams? Shape AI strategy and governance." },
];

/* Theme names unchanged from v11. Lead-card lines from the catalogue (lib/courses.js) and the Academy memo */
export const THEMES: Theme[] = [
  { name: "AI & Digital Transformation", Icon: Cpu, area: "ai", line: "From everyday AI use to leading AI across the business." },
  { name: "Sustainability & Green Finance", Icon: Leaf, area: "sus", line: "ESG, carbon, net zero and green finance, from the fundamentals up." },
  { name: "Program & Delivery Excellence", Icon: ChartGantt, area: "prog" },
  { name: "High Performance & Leadership", Icon: Compass, area: "lead" },
  { name: "Cybersecurity & DevSecOps", Icon: ShieldCheck, area: "cyber" },
  { name: "Product Leadership", Icon: Boxes, area: "prod" },
];
