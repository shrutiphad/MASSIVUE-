/* AI fluency test: questions, scoring and course choice. No design in here.
   All words and numbers live in content.json. Check with: npm run check */
import data from "./content.json" with { type: "json" };

export const AREAS = data.areas;
export const ROLES = data.roles;
export const roleOf = (key) => ROLES.find((r) => r.key === key);
/* the second choice: students pick a stream, employees and managers a field, others nothing */
export const ownList = (role) => role.ask === "stream" ? data.streams : role.ask === "field" ? data.fields : null;

/* Always 10 questions, two for each area, in area order */
export function questionsFor(role, own) {
  const extra = role.ask ? ownList(role).find((x) => x.key === own).questions : [];
  const all = [...role.questions, ...extra];
  return AREAS.flatMap((a) => all.filter((q) => q.area === a.key));
}

/* Situation answers are shown in mixed order, habit answers in the written order.
   Call once when the test starts and keep the result, so the order never changes on Back. */
export function mixAnswers(questions, random = Math.random) {
  return questions.map((q) => {
    const a = q.a.map((x, i) => ({ ...x, i }));
    if (q.type === "situation") for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return { ...q, a };
  });
}

/* If two areas are equally low, the one that carries more risk comes first */
const RISK = ["safe", "checking", "knowledge", "daily", "growth"];
const band = (s) => (s <= 4 ? "low" : s <= 6 ? "mid" : "high");

/* answers: { questionId: score } */
export function getResult({ role, own, questions, answers }) {
  const areas = AREAS.map((a) => {
    const score = questions.filter((q) => q.area === a.key).reduce((n, q) => n + answers[q.id], 0);
    const b = band(score);
    return { ...a, score, max: 8, band: b, meaning: data.advice[a.key][b], next: data.advice[a.key].next[role.group] };
  });
  const total = areas.reduce((n, a) => n + a.score, 0);
  const li = data.levels.findIndex((l) => total <= l.max);
  const min = Math.min(...areas.map((a) => a.score));
  const lowest = areas.find((a) => a.key === RISK.find((k) => areas.some((x) => x.key === k && x.score === min)));
  /* situation answers that scored 1 or 2, lowest first, three at most */
  const review = questions.filter((q) => q.type === "situation" && answers[q.id] <= 2)
    .sort((a, b) => answers[a.id] - answers[b.id]).slice(0, 3)
    .map((q) => ({ id: q.id, area: q.area, q: q.q, best: q.a.find((x) => x.s === 4).t }));
  const c = data.courses, own_ = c.byOwn[role.ask ? `${role.ask}-${own}` : `role-${role.key}`];
  const taken = [];
  const take = (list, why) => {
    const s = [...list, ...c.spare[role.journey]].find((x) => !taken.includes(x) && !(total >= 25 && c.beginner.includes(x)));
    taken.push(s); return { slug: s, why, ...c.list[s] };
  };
  const courses = [
    take([c.byLevel[role.key][li]], "For your level"),
    take([own_.course], role.ask ? "For your field" : "For your role"),
    take(c.byArea[role.journey][lowest.key], `For ${lowest.name}`),
  ];
  return { total, max: 40, level: data.levels[li], areas, lowest, strongAll: min >= 7, review, courses, certification: own_.certification, journey: role.journey };
}
