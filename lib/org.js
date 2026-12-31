/* The result for people who lead others: it speaks about the team, company or institution, never about one person.
   Scores come from engine.js. No scoring here. */
import { COLOR } from "./profile.js";

/* unit: what they lead. people: who works there. kind: which wording and training plan fits */
export const LED = {
  dean: { unit: "department", people: "faculty", kind: "edu" }, institution: { unit: "institution", people: "faculty and staff", kind: "edu" },
  teamlead: { unit: "team", people: "team", kind: "team" }, depthead: { unit: "department", people: "people", kind: "work" },
  founder: { unit: "business", people: "team", kind: "small" }, ceo: { unit: "company", people: "people", kind: "work" },
};
export const STAGES = ["Starting", "Trying", "Working", "Leading"];
const STAGE = [
  { soft: "just starting with AI.", line: "Your answers show more gaps than habits today. That makes this the easiest time to set AI up well: one task, one rule, one group." },
  { soft: "trying AI in places.", line: "Some things are in place, others are left to each person. The next step is one shared way of working." },
  { soft: "putting AI to work.", line: "Most of the good habits are there. The next step is to close the last gaps and spread what works to everyone else." },
  { soft: "ready to lead with AI.", line: "AI is in daily work, with checks and owners in place. The next step is to keep it that way as more people and tools come in." },
];

/* what the answers say about the whole place. {u} = unit, {p} = people */
const SAY = {
  knowledge: { low: "Your {u} may be choosing AI tasks and tools without a clear view of where AI fails.", mid: "Your {u} knows the basics of what AI can and can't do. The gaps show when a new tool or idea has to be judged.", high: "Your {u} picks AI tasks with a clear view of what AI does well and where it fails." },
  daily: { low: "AI is not yet part of the main work in your {u}, or nobody can point to where it is.", mid: "AI is used for some real work in your {u}, but not yet in one agreed way.", high: "At least one main piece of work in your {u} now runs differently because of AI." },
  checking: { low: "AI work can leave your {u} without anyone having the job of checking it.", mid: "AI work gets checked, but which facts, and by whom, is not always clear.", high: "Your {u} asks where AI numbers come from before it relies on them." },
  safe: { low: "Your {p} may not know what can go into AI tools, and nobody clearly owns that question.", mid: "Your {u} is careful with data, but relies on good sense where a written rule is needed.", high: "Your {u} has clear limits on data and tools, and people who answer for them." },
  growth: { low: "Your {u} can't yet show what AI has improved, and training is not planned by role.", mid: "Training and trials are happening. What is missing is a starting point to compare with.", high: "Your {u} trains people by role and can show what changed." },
};
const COST = {
  knowledge: { edu: "A tool can get bought because of a good demo, and faculty stop trusting AI after the first bad answer.", work: "Money can go to the wrong first project, and people decide that AI doesn't work here.", },
  daily: { edu: "When each person works AI out alone, students get a different experience in every course.", work: "When everyone works AI out alone, quality depends on who did the job." },
  checking: { edu: "A wrong fact or mark can reach a whole class before anyone sees it.", work: "Errors can reach a client or a board paper because everyone thinks someone else checked." },
  safe: { edu: "Student data can end up in a tool nobody approved, and people learn the rule from the first mistake.", work: "Client data can end up in a tool nobody approved, and people learn the rule from the first leak." },
  growth: { edu: "Training can end when the session ends, and lessons stay the same.", work: "You could pay for tools and training, and not be able to say what got better." },
};
/* a strongest area that is only half there still deserves its good half */
const GOOD = {
  knowledge: "Your {u} already has a fair idea of what AI can and can't do.", daily: "AI already does some real work in your {u}.", checking: "Your {u} already questions what AI gives it.",
  safe: "Your {u} is already careful about what goes into AI tools.", growth: "Your {u} is already learning and trying things out.",
};
const MOVE = {
  knowledge: { title: "Agree where AI fits", edu: "List five tasks in teaching and administration. Mark where a wrong answer is easy to spot, and start only there.", work: "List your ten most frequent tasks. Mark where a wrong answer is easy to spot, and start only there." },
  daily: { title: "Choose one real task", edu: "Pick one task that many faculty share, such as building quizzes. Try it with AI together, then write down the best way.", work: "Pick one slow, frequent task. Compare how three people do it with AI, then make the best way the shared way." },
  checking: { title: "Give someone the check", edu: "Agree one short check for AI material before students see it: facts, level, bias, sources. Name who does it.", work: "Agree one short check for AI work before it goes out: names, numbers, claims. Name who does it." },
  safe: { title: "Write the one-page rule", edu: "Say what can and can't go into AI tools, with examples from teaching and admin. Name one person who answers questions.", work: "Say what can and can't go into AI tools, with examples from your own work. Name one person who answers questions." },
  growth: { title: "Note your starting point", edu: "Before any training, write down how two or three courses use AI today. You need this to see what changed.", work: "Before any training, write down the time and errors for one or two tasks. You need this to see what changed." },
};

/* an example training plan by group. works = the areas this group moves most */
const GROUPS = {
  edu: [
    { who: "Leadership", how: "One live masterclass", what: "Agree the goals, the rules and who owns them.", works: ["safe", "knowledge"] },
    { who: "Faculty", how: "Hands-on workshops, one each term", what: "Rework their own lessons and assessments with AI, and check the results.", works: ["daily", "checking", "growth"] },
    { who: "Students", how: "Short online courses, open all year", what: "Learn to use AI well, check it and finish a project.", works: [] },
  ],
  work: [
    { who: "Leaders", how: "One live masterclass", what: "Decide where AI is worth the money, set the rules and name the owners.", works: ["safe", "knowledge"] },
    { who: "Managers", how: "A workshop every quarter, by role", what: "Bring AI into the team's work, check it and measure what changed.", works: ["checking", "growth"] },
    { who: "Everyone", how: "Short online courses, open all year", what: "Use AI on daily tasks and finish one project our team reviews.", works: ["daily"] },
    { who: "New joiners", how: "A boot camp", what: "Learn your way of working with AI from the first weeks.", works: [] },
  ],
  team: [
    { who: "You, and managers like you", how: "One live masterclass", what: "Learn to choose the right tasks, set limits and guide people through the change.", works: ["safe", "knowledge"] },
    { who: "The whole team", how: "A hands-on sprint on one skill", what: "Work on one real task together until there is one shared way to do it.", works: ["daily", "checking", "growth"] },
    { who: "Each person", how: "Short online courses", what: "Learn at their own pace, then finish one project our team reviews.", works: [] },
  ],
  small: [
    { who: "You and your co-founders", how: "Advisory sessions with an expert", what: "Choose one or two uses worth your time, and set simple rules.", works: ["safe", "knowledge"] },
    { who: "The whole team", how: "A hands-on sprint on one skill", what: "Put AI on your slowest weekly task together, with a check before it goes out.", works: ["daily", "checking", "growth"] },
    { who: "Each person", how: "Short online courses", what: "Learn at their own pace, then finish one project our team reviews.", works: [] },
  ],
};
const ORDER = ["safe", "checking", "knowledge", "daily", "growth"];       // on a tie, the riskier area comes first, as in engine.js

export function getOrg({ result: r, role, level, best: bestKey }) {
  const led = LED[role.key], alt = led.kind === "edu" ? "edu" : "work";
  const fill = (t) => t.replaceAll("{u}", led.unit).replaceAll("{p}", led.people);
  const areas = r.areas.map((a) => ({ ...a, meaning: fill(SAY[a.key][a.band]), next: MOVE[a.key][alt] }));
  const rank = [...areas].sort((a, b) => a.score - b.score || ORDER.indexOf(a.key) - ORDER.indexOf(b.key));
  const lowest = areas.find((a) => a.key === r.lowest.key), second = rank.find((a) => a.key !== lowest.key), best = areas.find((a) => a.key === bestKey);
  return {
    ...led, areas, lowest, best, stage: STAGE[level], stageName: STAGES[level],
    good: best.band === "low" ? { title: "Where you are furthest", text: `${best.name} is where your answers were strongest. Build from there.` } : { title: "What already works", text: best.band === "mid" ? fill(GOOD[best.key]) : best.meaning },
    gap: r.strongAll ? { title: "What to watch", text: "You scored high in all five areas. The risk now is that it depends on a few people. Write it down, so it still works when they are away." }
      : { title: "What to fix first", text: COST[lowest.key][alt] },
    groups: GROUPS[led.kind].map((g) => ({ ...g, fits: !r.strongAll && g.works.includes(lowest.key) })),
    plan: [
      { when: "Weeks 1 and 2", area: lowest.key, title: MOVE[lowest.key].title, text: MOVE[lowest.key][alt] },
      { when: "Weeks 3 and 4", area: second.key, title: MOVE[second.key].title, text: MOVE[second.key][alt] },
      { when: "Month 2", area: "daily", title: "Train the first group", text: `You choose who joins first and how many. They practise on their own ${alt === "edu" ? "courses" : "work"}, with your approved tools.` },
      { when: "Month 3", area: "growth", title: "Review and decide", text: "Look at confidence, AI use and lessons after 30 to 60 days. Then decide who joins next." },
    ].map((s) => ({ ...s, color: COLOR[s.area] })),
  };
}
