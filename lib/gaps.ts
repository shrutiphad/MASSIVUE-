/* The gap, in three statements (GAP-SECTION-V2-PROMPT.md, 22 Dec 2026).
   1 what they lack · 2 why now, and what we do about it · 3 why us.
   Say who and what in every line. No statistics, no promised results, no button here. */
export type GapSet = { from: string; to: string; beats: { say: string; turn: string }[] };

export const GAPS: Record<"ent" | "uni", GapSet> = {
  ent: {
    from: "AI tools", to: "Daily work",
    beats: [
      { say: "Your teams have AI tools.", turn: "Most people still work the way they always did." },
      { say: "Old habits get harder to change every month.", turn: "We train your people on the tasks they do every day." },
      { say: "Anyone can teach the tools.", turn: "We teach what our consultants do on real client projects." },
    ],
  },
  uni: {
    from: "Syllabus", to: "Industry",
    beats: [
      { say: "Your students use AI every day.", turn: "The syllabus hasn't caught up." },
      { say: "This batch graduates with the old syllabus.", turn: "Let's give the next one industry AI courses." },
      { say: "Anyone can teach AI.", turn: "We teach how companies really use it." },
    ],
  },
};
