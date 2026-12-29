/* npm run check : proves the questions and the results hold together for every role */
import data from "../lib/content.json" with { type: "json" };
import { getProfile } from "../lib/profile.js";
import { ROLES, AREAS, ownList, questionsFor, mixAnswers, getResult } from "../lib/engine.js";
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
    if (q.type === "habit") ok(q.a.map((x) => x.s).join() === "1,2,3,4", `${q.id}: habit scores`);
    ok(mixAnswers([q])[0].a.length === 4, q.id);
  }
  for (let n = 0; n < 4000; n++) {
    const lean = n % 4, answers = Object.fromEntries(qs.map((q) => { const s = q.a.map((x) => x.s).sort(); return [q.id, n < 4 ? s[n] : s[Math.random() < 0.6 ? lean : Math.floor(Math.random() * 4)]]; }));
    const r = getResult({ role, own, questions: qs, answers }); runs++;
    ok(r.total >= 10 && r.total <= 40 && r.total >= r.level.min && r.total <= r.level.max, `${id}: level for ${r.total}`);
    ok(r.areas.reduce((x, a) => x + a.score, 0) === r.total && r.areas.every((a) => a.meaning && a.next), `${id}: areas`);
    ok(r.courses.length === 3 && new Set(r.courses.map((c) => c.slug)).size === 3 && r.courses.every((c) => c.url && c.name), `${id}: courses ${r.courses.map((c) => c.slug)}`);
    ok(r.total < 25 || r.courses.every((c) => !data.courses.beginner.includes(c.slug)), `${id}: beginner course at ${r.total}`);
    const q2 = mixAnswers(qs), f = getProfile({ result: r, role, questions: q2, answers });
    ok(f.type.name && f.type.line && f.strength.text && f.risk.text && f.plan.length === 4 && f.plan.every((x) => x.title && x.text) && f.plan[0].title !== f.plan[1].title, `${id}: profile`);
    ok(f.score >= 25 && f.score <= 100 && !JSON.stringify(f).includes("undefined"), `${id}: profile text`);
    seen.add(f.type.name);
    ok(r.certification, `${id}: certification`);
  }
}
console.log(bad ? `${bad} problem(s)` : `All good: ${runs} test runs, ${seen.size} AI types (${[...seen].join(", ")})`); process.exit(bad ? 1 : 0);
