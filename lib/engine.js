/* AI fluency test: questions, words that change, scoring, and what the result says. No design in here.
   Questions live in questions.json. Rules come from the "Result and PDF report" brief. Check with: npm run check
   Rule number one: every sentence about a person comes from an answer they gave. */
import data from "./questions.json" with { type: "json" };

export const SKILLS = data.skills;
export const LEVELS = data.levels;
export const ROLES = Object.entries(data.roles).map(([key, r]) => ({ key, ...r }));
export const roleOf = (key) => ROLES.find((r) => r.key === key);
export const EDUCATION = ["student", "faculty", "dean", "institution"];
const list = (o) => Object.entries(o).map(([key, x]) => ({ key, ...x }));

/* What we ask before the test. ctx = { stream } or { place } or { industry, field } or { industry } */
export const LISTS = { stream: list(data.streams), place: list(data.places), industry: list(data.industries), field: list(data.fields) };
export const asksOf = (role) => ({ student: ["stream"], faculty: ["place"], dean: ["place"], institution: ["place"], founder: ["industry"], ceo: ["industry"] })[role] ?? ["industry", "field"];
export const ready = (role, ctx) => asksOf(role).every((k) => LISTS[k].some((x) => x.key === ctx?.[k]));
export const nameOf = (kind, key) => LISTS[kind].find((x) => x.key === key)?.name;
/* "Manufacturing, operations or production" */
export const workOf = (role, ctx) => asksOf(role).map((k) => ctx[k] !== "other" && nameOf(k, ctx[k])).filter(Boolean).map((x, i) => (i && !/^(HR|IT)/.test(x) ? x[0].toLowerCase() + x.slice(1) : x)).join(", ");

/* ---------- the words that change with the person's work ---------- */
function wordsFor(role, ctx) {
  if (role === "student") return { work: data.streams[ctx.stream].work };
  if (EDUCATION.includes(role)) return {};
  const ind = data.industries[ctx.industry], own = data.fields[ctx.field];
  if (!own) return { ...ind, work: ind.founderWork };
  const w = { ...own, ...data.industryAndField[`${ctx.industry}+${ctx.field}`] };
  if (ind.privateReplacesField && !data.privateStays.includes(ctx.field)) w.private = ind.private;
  return w;
}
const cap = (s) => s[0].toUpperCase() + s.slice(1);
const SCHOOL = [[/each dean/g, "each senior teacher"], [/your deans/g, "your senior teachers"], [/Faculty/g, "Teachers"], [/faculty/g, "teachers"], [/one programme/g, "one subject"], [/most programmes/g, "most subjects"], [/AI wrong/g, "AI wrong"]];
export function fill(text, role, ctx) {
  const w = wordsFor(role, ctx);
  let t = text.replace(/\{(\w)(\w*)\}/g, (_, a, b) => { const v = w[a.toLowerCase() + b] ?? data.fields.other[a.toLowerCase() + b]; return a === a.toUpperCase() ? cap(v) : v; });
  if (ctx.place === "school") for (const [a, b] of SCHOOL) t = t.replace(a, b);
  return t;
}

/* the 10 questions, in the order of the brief. "short" = the five second questions, for the 60-day repeat */
export function questionsFor(role, ctx, short = false) {
  const r = roleOf(role), scene = r.scene && fill(r.scene, role, ctx);
  return r.questions.filter((q) => !short || q.number % 2 === 0).map((q) => {
    const question = fill(q.question, role, ctx);
    return { ...q, question, praise: fill(q.praise, role, ctx), scene: q.number === 1 && scene && !question.startsWith(scene) ? scene : null, answers: q.answers.map((a, i) => ({ ...a, i, text: fill(a.text, role, ctx), why: fill(a.why ?? q.why, role, ctx), next: fill(a.next ?? q.next, role, ctx) })) };
  });
}
/* only the answers are shuffled. Kept with the test, so the order never changes on Back */
export const shuffle = (n = 4, random = Math.random) => { const o = [...Array(n).keys()]; for (let i = n - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; } return o; };

/* ---------- the result ---------- */
const WELL = ["growth", "checking", "daily", "safe", "knowledge"], FIX = ["safe", "checking", "knowledge", "daily", "growth"];
export const LABEL = { high: "Strong", mid: "Getting there", low: "Work on this", none: "Not known yet" };
const both = (s) => (s >= 15 ? "high" : s >= 10 ? "mid" : "low"), single = (p) => (p === 10 ? "high" : p === 5 ? "mid" : "low");
export const levelOf = (s) => LEVELS.find((l) => s <= l.max);
const sum = (l) => l.reduce((n, x) => n + x.points, 0);

const UNIT = { teamlead: "team", depthead: "department", founder: "business", ceo: "company" };
export const unitOf = (role, ctx) => UNIT[role] ?? (role === "institution" ? data.places[ctx.place].unit : ctx.place === "school" ? "teachers" : "faculty");

function headline(role, ctx, leader, a, b, unsure) {
  const hi = (x) => x >= 60, tech = ctx.industry === "it-gcc";
  if (!leader) {
    if (hi(a) && hi(b)) return ["You know it, and you do it.", "Your choices and your habits match. Your next step is to help someone else get here."];
    if (hi(a)) return ["You know more than you use.", "You make good choices on paper. They haven’t reached your daily work yet."];
    if (hi(b)) return ["You use AI well, with a few blind spots.", "Your habits are good. A few of your choices could still catch you out."];
    return [tech ? "There are a few gaps to close." : "You’re at the start.", "That’s a good time to build the right habits. One is enough for this week."];
  }
  const u = unitOf(role, ctx), many = role === "dean", isnt = many ? "aren’t" : "isn’t";
  if (unsure >= 3) return ["There’s a lot you can’t see yet.", `You answered “I’m not sure” to ${unsure} of 5 questions about your ${u}. Finding out is your first step.`];
  if (hi(a) && hi(b) && Math.abs(a - b) < 20) return [`You and your ${u} are close together.`, "You describe good habits on both sides. Would your people describe them the same way?"];
  if (hi(a) && hi(b)) return a > b ? [`You’re ahead of your ${u}.`, `You describe good habits on both sides. By your own answers, your ${u} still ${many ? "have" : "has"} more to do.`] : [`Your ${u} may be ahead of you.`, `You describe good habits on both sides. Your own answers still show a few gaps.`];
  if (hi(a) !== hi(b) && Math.abs(a - b) < 20) return [`You and your ${u} are close together.`, "Some good habits are in place on both sides, and so are some gaps."];
  if (hi(a)) return [`You’re ahead of your ${u}.`, `You know what good AI use looks like. By your own answers, your ${u} ${isnt} there yet.`];
  if (hi(b)) return [`Your ${u} may be ahead of you.`, `You describe good habits in your ${u}. Your own answers show gaps, which makes their work harder to judge.`];
  return [tech ? `You and your ${u} can close these gaps together.` : `You and your ${u} can start together.`, "There are gaps on both sides. One task, one rule and one person to look after it is enough to begin."];
}

/* always a question, never a claim: [high score, low score] */
const AROUND = {
  student: ["You’re doing well here. Is your project group? Your marks depend on their part too.", "Someone in your group may already know this. Take the test together and find out."],
  faculty: ["Your students also learn from your colleagues. Do they hear the same thing about AI in every class?", "Would the colleague who teaches your students next hour get the same result? Students need the same standard from both of you."],
  dean: ["You know what good AI use looks like. Would a student see it in every course you run?", "Do you know which of your faculty are already ahead? They could help you start."],
  institution: ["If a parent asked how your faculty use AI, would every department give the same answer?", "Which of your departments is furthest ahead? That’s where your plan can begin."],
  employee: ["Does your manager know you can do this? Show them this page.", "Who in your team uses AI well? Ask them to show you one task."],
  senior: ["Your method works for you. Could someone else follow it on Monday?", "Your juniors may copy how you use AI. What would you like them to copy?"],
  teamlead: ["You know what good looks like. Do you know which people in your team do it every day?", "Someone in your team may be ahead of you on this. Do you know who?"],
  depthead: ["Do all your managers work with AI the same way? If you aren’t sure, start there.", "Which of your managers would you ask to show you how it’s done?"],
  founder: ["You see where AI saves time. Could each person who leads work for you say the same?", "Is anyone in your business already using AI well? Ask, before you buy another tool."],
  ceo: ["You answered for the whole company. Would your department heads give the same answers?", "Which of your leaders could show the others how it’s done?"],
};
const POSSIBLE = {
  knowledge: ["You can tell which parts of an assignment to give AI, and which to keep.", "Faculty can explain to students why AI gets things wrong, with examples from their own subject.", "You can choose the right task for AI before time and money go into the wrong one.", "You can back the AI ideas worth paying for and say no to the rest early."],
  safe: ["You can say openly how you used AI, and stand behind it.", "Students can get the same clear rule in every course.", "People can use AI without having to guess what is allowed.", "Everyone can know what is allowed, and you can know who answers for it."],
  daily: ["You can spend your study time on what you don’t know yet.", "Time spent on first drafts can go back into teaching.", "A task that depends on one person can be done the same way by others.", "Good AI use can spread past the few people who started it."],
  checking: ["You can hand in work and know that every source is real.", "Material can reach students after someone has gone through it.", "Mistakes can be caught before a client or a manager finds them.", "You can put your name to AI work because you know who went through it."],
  growth: ["You can show an interviewer one finished piece of work and explain your choices.", "You can show what changed in lessons and assessments, not only who attended.", "You can show what AI changed, with a before and an after.", "You can decide what to fund next from results, not from opinions."],
};

/* One course for the skill to fix. "why" uses only what the course page says (read on 31 Dec 2026). null = no course page matches, so we show the full list */
const C = {
  nontech: { name: "AI for Non-Tech Professionals", minutes: 80, url: "https://massivue.com/courses/ai-for-non-tech-professionals" },
  business: { name: "AI in Business & Work", minutes: 80, url: "https://massivue.com/courses/ai-in-business-work" },
  genai: { name: "Generative AI & Prompt Engineering", minutes: 90, url: "https://massivue.com/courses/generative-ai-prompt-engineering" },
  build: { name: "Building AI Projects & Real-World AI Solutions", minutes: 80, url: "https://massivue.com/courses/building-ai-projects-real-world-ai-solutions" },
};
/* [under 60, 60 and more]: beginner courses are never suggested from 60 up */
const COURSE = {
  knowledge: [{ ...C.nontech, why: "It covers what AI can and can’t do, and where it goes wrong." }, { ...C.build, why: "It covers how to frame a problem and judge if it is ready for AI." }],
  safe: [{ ...C.business, why: "It covers privacy, bias and responsible use at work." }, { ...C.build, why: "It has a module on AI safety and governance." }],
  daily: [{ ...C.genai, why: "It covers clear prompts and workflows with several steps." }, { ...C.genai, why: "It covers clear prompts and workflows with several steps." }],
  checking: [{ ...C.nontech, why: "It covers how to check AI output for invented facts and bias." }, { ...C.build, why: "It covers how to evaluate what AI gives you." }],
  growth: [null, null],
};
export const FORMATS = "Teams can learn through a masterclass, a boot camp, a capability sprint, short courses or advisory. You choose what fits.";

/* picks: { questionId: index of the answer in questions.json, 0 = best } */
export function evaluate({ role, ctx, picks }) {
  const r = roleOf(role), leader = r.group === "leader";
  const said = questionsFor(role, ctx).map((q) => { const a = q.answers[picks[q.id]]; return { id: q.id, n: q.number, skill: q.skill, second: q.number % 2 === 0, question: q.question, said: a.text, praise: a.points === 10 ? q.praise : null, points: a.points, unsure: !!a.notSure, why: a.why, next: a.next, good: q.answers[0].text }; });
  const a = 2 * sum(said.filter((x) => !x.second)), b = 2 * sum(said.filter((x) => x.second));
  const main = leader ? a : sum(said), low = Math.min(...said.map((x) => x.points));
  const pick = (pool, order, seconds) => [...pool].sort((x, y) => (seconds ? y.second - x.second : 0) || order.indexOf(x.skill) - order.indexOf(y.skill) || x.n - y.n)[0];
  const fix = low === 10 ? null : pick(said.filter((x) => x.points === low), FIX);
  /* never the same skill on both cards */
  const others = said.filter((x) => x.skill !== fix?.skill), most = Math.max(...others.map((x) => x.points));
  const well = most < 5 ? null : pick(others.filter((x) => x.points === most), WELL, true);
  const unsure = said.filter((x) => x.unsure).length;
  const rest = said.filter((x) => fix && x.skill !== fix.skill && x.points < 10), least = Math.min(...rest.map((x) => x.points));
  const then = rest.length ? pick(rest.filter((x) => x.points === least), FIX) : null;
  const [title, line] = headline(role, ctx, leader, a, b, unsure);
  const kind = role === "student" ? 0 : EDUCATION.includes(role) ? 1 : ["depthead", "founder", "ceo"].includes(role) ? 3 : 2, course = fix && COURSE[fix.skill][main >= 60 ? 1 : 0];
  const say = (t) => (ctx.place === "school" ? fill(t, role, ctx) : t);
  return {
    leader, main, team: leader ? b : null, unsure, known: leader && unsure < 3, know: a, do: b, level: levelOf(main), title, line, said,
    unit: leader ? unitOf(role, ctx) : null,
    skills: SKILLS.map((s) => { const [x, y] = said.filter((z) => z.skill === s.key); return { key: s.key, name: s.name, ...(leader ? { you: single(x.points), team: y.unsure ? "none" : single(y.points), v: x.points / 10, t: y.points / 10 } : { you: fix?.skill === s.key && both(x.points + y.points) === "high" ? "mid" : both(x.points + y.points), v: (x.points + y.points) / 20 }) }; }),
    well: well && { ...well, head: most === 10 ? "What you do well" : "Your best area so far" },
    fix: fix && { ...fix, head: low === 5 ? "Where you can gain most" : "What to fix first" },
    then, around: say(AROUND[role][main >= 60 ? 0 : 1]),
    possible: fix && say(POSSIBLE[fix.skill][kind]),
    week: fix ? fix.next : "Teach one person how you do it, from start to end.",
    month: then?.next ?? null, course,
  };
}
/* the 60-day repeat: the same five second questions, before and now */
export function compare({ role, ctx, before, now }) {
  const rows = questionsFor(role, ctx, true).map((q) => ({ id: q.id, skill: q.skill, question: q.question, then: q.answers[before[q.id]], now: q.answers[now[q.id]] }));
  const total = (k) => 2 * rows.reduce((n, x) => n + x[k].points, 0);
  const weak = [...rows].sort((x, y) => x.now.points - y.now.points || FIX.indexOf(x.skill) - FIX.indexOf(y.skill))[0];
  return { rows, before: total("then"), now: total("now"), weak: weak.now.points < 10 ? weak : null };
}

/* one or two lines for whoever makes the call */
export function noteFor({ role, ctx, r, name }) {
  const w = r.fix ?? r.then;
  return `${[name?.split(/\s+/)[0], roleOf(role).name.toLowerCase(), workOf(role, ctx).toLowerCase()].filter(Boolean).join(", ")}. ${r.leader ? `You ${r.main}, ${r.unit} ${r.known ? r.team : `not known (${r.unsure} of 5 “not sure”)`}` : `Score ${r.main}`} (${r.level.name}).${w ? ` Weakest: “${w.question}” They said: “${w.said}”. Open with that question.` : " No weak answer."}`;
}
