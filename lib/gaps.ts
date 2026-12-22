/* The gap, in three statements (GAP-SECTION-V3-PROMPT.md). Final copy chosen by Shruti, 22 Dec 2026.
   1 the gap · 2 why now, and what we do · 3 why us. No statistics, no promised results, no button here.
   "reach" shapes the threads in statement 1: how far across each one gets before it stops. */
export type GapSet = { from: string; to: string; reach: "tangled" | "short"; beats: { say: string; turn: string }[] };

export const GAPS: Record<"ent" | "uni", GapSet> = {
  ent: {
    from: "AI tools", to: "Daily work", reach: "tangled",
    beats: [
      { say: "Everyone on your team might use AI differently,", turn: "but nobody knows which way works." },
      { say: "AI is already changing how your teams should work.", turn: "Let's teach them the right way on their real work." },
      { say: "You don't need another tool or AI course.", turn: "You need people who have done this inside companies." },
    ],
  },
  uni: {
    from: "Syllabus", to: "Industry", reach: "short",
    beats: [
      { say: "Your students use AI every day.", turn: "Very few have used it on real work." },
      { say: "This batch graduates with an old syllabus that hasn't caught up with AI.", turn: "Let's train them and your faculty with one industry-led course at a time." },
      { say: "Anyone can teach AI theoretically.", turn: "We teach what we see inside companies." },
    ],
  },
};
