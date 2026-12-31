/* AI fluency test: questions, scoring and course choice. No design in here.
   All words and numbers live in content.json. Check with: npm run check */
import data from "./content.json" with { type: "json" };

export const AREAS = data.areas;
export const ROLES = data.roles;
export const roleOf = (key) => ROLES.find((r) => r.key === key);
/* the second choice: students pick a stream, employees and managers a field, others nothing */
export const ownList = (role) => role.ask === "stream" ? data.streams : role.ask === "field" ? data.fields : null;

/* Always 10 questions, two for each area, in area order.
   Students: 8 for students + 2 for their stream. Employees and leaders: 8 for the role + 2 for their field,
   and the field questions differ for people who do the work ("own") and people who lead it ("lead"). Others: 10 for the role. */
export function questionsFor(role, own) {
  const x = role.ask ? ownList(role).find((o) => o.key === own).questions : [];
  const extra = Array.isArray(x) ? x : x[role.group === "leader" ? "lead" : "own"];
  const all = [...role.questions, ...extra];
  return AREAS.flatMap((a) => all.filter((q) => q.area === a.key));
}

/* Every question's answers are mixed, so the place of an answer never gives it away.
   Call once when the test starts and keep the result, so the order never changes on Back. */
export function mixAnswers(questions, random = Math.random) {
  return questions.map((q) => {
    const a = q.a.map((x, i) => ({ ...x, i }));
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return { ...q, a };
  });
}

/* What an answer earns. content.json ranks answers 1 (weakest) to 4 (best). A so-so answer earns very little,
   so guessing lands around 30 out of 100 and only good judgement gets high.
   10 questions x 10 points = a score out of 100. One area = two questions = 20 points. */
export const POINTS = { 1: 0, 2: 1, 3: 5, 4: 10 };
export const AREA_MAX = 20;

/* If two areas are equally low, the one that carries more risk comes first */
const RISK = ["safe", "checking", "knowledge", "daily", "growth"];
const band = (s) => (s < 10 ? "low" : s < 15 ? "mid" : "high");

/* answers: { questionId: rank 1 to 4 } */
export function getResult({ role, own, questions, answers }) {
  const areas = AREAS.map((a) => {
    const score = questions.filter((q) => q.area === a.key).reduce((n, q) => n + POINTS[answers[q.id]], 0);
    const b = band(score);
    return { ...a, score, max: AREA_MAX, band: b, meaning: data.advice[a.key][b], next: data.advice[a.key].next[role.group] };
  });
  const total = areas.reduce((n, a) => n + a.score, 0);
  const li = data.levels.findIndex((l) => total <= l.max);
  const min = Math.min(...areas.map((a) => a.score));
  const lowest = areas.find((a) => a.key === RISK.find((k) => areas.some((x) => x.key === k && x.score === min)));
  const c = data.courses, own_ = c.byOwn[role.ask ? `${role.ask}-${own}` : `role-${role.key}`];
  const taken = [];
  const take = (list, why) => {
    const s = [...list, ...c.spare[role.journey]].find((x) => !taken.includes(x) && !(total >= 60 && c.beginner.includes(x)));
    taken.push(s); return { slug: s, why, ...c.list[s] };
  };
  const courses = [
    take([c.byLevel[role.key][li]], "For your level"),
    take([own_.course], role.ask ? "For your field" : "For your role"),
    take(c.byArea[role.journey][lowest.key], `For ${lowest.name}`),
  ];
  return { total, max: 100, level: data.levels[li], areas, lowest, strongAll: min >= 15, courses, certification: own_.certification, journey: role.journey };
}
