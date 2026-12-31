/* npm run check : proves the questions and the results hold together for every role */
import data from "../lib/content.json" with { type: "json" };
import { getProfile } from "../lib/profile.js";
import { getOrg } from "../lib/org.js";
import { readTitle, suggest } from "../lib/titles.js";
import { ROLES, AREAS, ownList, questionsFor, mixAnswers, getResult, POINTS } from "../lib/engine.js";
const seen = new Set();
let bad = 0, runs = 0; const ok = (c, m) => { if (!c) { bad++; if (bad < 20) console.log("FAIL", m); } };
ok(ROLES.length === 10, "10 roles");
for (const role of ROLES) for (const own of ownList(role)?.map((x) => x.key) ?? [null]) {
  const qs = questionsFor(role, own), id = `${role.key}/${own}`;
  ok(qs.length === 10, `${id}: ${qs.length} questions`);
  ok(new Set(qs.map((q) => q.id)).size === 10, `${id}: ids repeat`);
  for (const a of AREAS) ok(qs.filter((q) => q.area === a.key).length === 2, `${id}: ${a.key} needs two`);
  for (const q of qs) {
    ok(q.a.length === 4 && q.a.filter((x) => x.s === 4).length === 1, `${q.id}: four answers, one best`);
    ok(q.why?.length > 40 && q.a.some((x) => x.s === 1), `${q.id}: needs a reason and a weakest answer`);
    ok(mixAnswers([q])[0].a.length === 4, q.id);
  }
  for (let n = 0; n < 4000; n++) {
    const lean = n % 4, answers = Object.fromEntries(qs.map((q) => { const s = q.a.map((x) => x.s).sort(); return [q.id, n < 4 ? s[n] : s[Math.random() < 0.6 ? lean : Math.floor(Math.random() * 4)]]; }));
    const r = getResult({ role, own, questions: qs, answers }); runs++;
    ok(r.total >= 0 && r.total <= 100 && r.total >= r.level.min && r.total <= r.level.max, `${id}: level for ${r.total}`);
    ok(r.areas.reduce((x, a) => x + a.score, 0) === r.total && r.areas.every((a) => a.meaning && a.next), `${id}: areas`);
    ok(r.courses.length === 3 && new Set(r.courses.map((c) => c.slug)).size === 3 && r.courses.every((c) => c.url && c.name), `${id}: courses ${r.courses.map((c) => c.slug)}`);
    ok(r.total < 60 || r.courses.every((c) => !data.courses.beginner.includes(c.slug)), `${id}: beginner course at ${r.total}`);
    const q2 = mixAnswers(qs), f = getProfile({ result: r, role, questions: q2, answers });
    ok(f.type.name && f.type.line && f.strength.text && f.risk.text && f.plan.length === 4 && f.plan.every((x) => x.title && x.text) && f.plan[0].title !== f.plan[1].title, `${id}: profile`);
    ok(f.score >= 0 && f.score <= 100 && !JSON.stringify(f).includes("undefined"), `${id}: profile text`);
    seen.add(f.type.name);
    if (role.journey === "organisation") {
      const o = getOrg({ result: r, role, level: data.levels.indexOf(r.level), best: f.best.key }), all = JSON.stringify(o);
      ok(o.stage && o.plan.length === 4 && new Set(o.plan.map((x) => x.title)).size === 4 && o.groups.length > 2 && !/undefined|\{u\}|\{p\}/.test(all), `${id}: organisation result`);
      ok(o.best.key !== o.lowest.key || r.strongAll, `${id}: best and weakest are the same`);
    }
    ok(r.certification, `${id}: certification`);
  }
}
/* the test must not reward guessing: play tricks 20 times on every role and field, and average the score out of 100 */
const L = (a) => a.t.length, trick = {
  "always the first": (a) => a[0], "always the last": (a) => a[3], "always the longest": (a) => a.reduce((x, y) => (L(y) > L(x) ? y : x)),
  "always the shortest": (a) => a.reduce((x, y) => (L(y) < L(x) ? y : x)), "at random": (a) => a[Math.floor(Math.random() * 4)] };
for (const [name, pick] of Object.entries(trick)) {
  let sum = 0, n = 0;
  for (const role of ROLES) for (const own of ownList(role)?.map((x) => x.key) ?? [null]) for (let i = 0; i < 20; i++) { sum += mixAnswers(questionsFor(role, own)).reduce((t, q) => t + POINTS[pick(q.a).s], 0); n++; }
  console.log(`  ${name}: ${Math.round(sum / n)}/100`); ok(sum / n < 35, `guessing pays: ${name}`);
}
/* typed job titles land on the right role and field */
for (const [t, role, own] of [["HR manager", "teamlead", "hr"], ["Head of HR", "depthead", "hr"], ["CFO", "ceo"], ["Principal", "institution"], ["Principal engineer", "senior", "it"], ["Sales executive", "employee", "sales"], ["Accountant", "employee", "finance"], ["Vice-Chancellor", "institution"], ["B.Tech student", "student", "engineering"], ["Co-founder", "founder"], ["Assistant professor", "faculty"], ["Executive assistant to CEO", "employee"], ["Relationship manager", "senior"], ["HOD", "dean"], ["VP Sales", "depthead", "sales"], ["Branch manager", "teamlead", "banking"]]) { const x = readTitle(t); ok(x?.role === role && (x.own ?? undefined) === own, `title: ${t} gave ${JSON.stringify(x)}`); }
ok(readTitle("nurse") === null && suggest("nurse").length === 0, "an unknown title must show the full list");
/* roles must really differ */
const texts = ROLES.flatMap((r) => r.questions.map((q) => q.q)); ok(new Set(texts).size === texts.length, "a question repeats between roles");
console.log(bad ? `${bad} problem(s)` : `All good: ${runs} test runs, ${seen.size} AI types (${[...seen].join(", ")})`); process.exit(bad ? 1 : 0);
