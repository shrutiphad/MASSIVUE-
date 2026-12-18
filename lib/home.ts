/* V13 homepage content. Every public line here is either shipped v11 copy
   or sourced from the Academy memo / current decks (see V13 handoff). */
import type { LucideIcon } from "lucide-react";
import { BookOpen, Wrench, BadgeCheck, Award, Cpu, Leaf, Boxes, ChartGantt, Compass, ShieldCheck } from "lucide-react";

export type Stat = { value: string; label: string };
export type Step = { title: string; line: string; detail: string; Icon: LucideIcon };
export type Level = { n: number; name: string; does: string; scope?: string };
export type Theme = { name: string; Icon: LucideIcon; area: string; line?: string };

/* Unchanged from v11 */
export const STATS: Stat[] = [
  { value: "5,000+", label: "professionals trained" },
  { value: "32", label: "micro-credentials" },
  { value: "14", label: "certifications" },
  { value: "3", label: "industry awards" },
];

/* Titles and first lines unchanged from v11; details reuse the v11 FAQ and course-card copy */
export const STEPS: Step[] = [
  { title: "Short course", line: "One skill at a time", detail: "About 80 minutes per course.", Icon: BookOpen },
  { title: "Capstone project", line: "Built on your own work", detail: "A project from your work, reviewed by us.", Icon: Wrench },
  { title: "Verified badge", line: "Reviewed and shareable", detail: "Pass our review and you earn a verified badge.", Icon: BadgeCheck },
  { title: "Certification", line: "Stack 2 to 4 badges", detail: "Badges at one level stack into a certification.", Icon: Award },
];

/* Level names and lines from the v11 enterprise page, made audience-neutral */
export const LEVELS: Level[] = [
  { n: 1, name: "Associate", does: "Everyday tasks done faster, better and safely." },
  { n: 2, name: "Practitioner", does: "AI built into real workflows and projects." },
  { n: 3, name: "Specialist", does: "Deeper skill in one domain, such as HR, banking, ESG risk or net zero." },
  { n: 4, name: "Enterprise Leader", does: "Lead how AI is used across your domain, strategy and governance." },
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
