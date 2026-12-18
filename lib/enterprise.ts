/* V13 enterprise page content. Lines reuse the v11 enterprise copy, shortened. */
import type { LucideIcon } from "lucide-react";
import { ScanSearch, Users, Gauge, Building2 } from "lucide-react";
import type { Step } from "./home";

export const TEAMS = ["sales", "finance", "HR", "operations"];

export const OFFERS: string[] = [
  "Courses by role and level",
  "Live workshops and masterclasses",
  "Advisory for leaders",
];

export const ENT_STEPS: Step[] = [
  { title: "Diagnose", line: "Know where people stand", detail: "A free AI fluency check on one team.", Icon: ScanSearch },
  { title: "Pilot", line: "Ten people, one workflow", detail: "Trained on your own tools: a workshop, courses, or both.", Icon: Users },
  { title: "Measure", line: "Before and after", detail: "Time and quality on that workflow, tracked with your team.", Icon: Gauge },
  { title: "Expand", line: "Team by team", detail: "More seats and more functions, plus advisory for department heads.", Icon: Building2 },
];

export const GAP_SETUP = "Most teams already have AI in their workflow.";
export const GAP_LINE = "We help your people use it well, so everyday work gets done better and faster.";
