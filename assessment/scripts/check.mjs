/* Proves the test holds together: words, scoring, the two cases of the brief, titles. Run: npm run check */
import { ROLES, LISTS, LEVELS, asksOf, questionsFor, evaluate, noteFor, compare } from "../lib/engine.js";
import { readTitle, suggest } from "../lib/titles.js";
let bad = 0; const ok = (x, m) => { if (!x) { bad++; if (bad < 25) console.error("✗", m); } };
const all = (role) => asksOf(role).reduce((cs, k) => cs.flatMap((c) => LISTS[k].map((x) => ({ ...c, [k]: x.key }))), [{}]);
const picksOf = (role, pts) => Object.fromEntries(ROLES.find((r) => r.key === role).questions.map((q, i) => [q.id, q.answers.findIndex((a) => a.points === pts[i])]));

/* every question, for every field, industry, stream and place */
let long = new Set(), n = 0;
for (const r of ROLES) for (const ctx of all(r.key)) for (const q of questionsFor(r.key, ctx)) {
  n++; const t = JSON.stringify(q); ok(!/[{}]\w+[}]|undefined/.test(t.replace(/"[^"]*":/g, "")) && !/\{\w+\}/.test(t), `${q.id} ${JSON.stringify(ctx)}: a word is missing`);
  if (q.question.length > 125) long.add(q.question);
  ok(q.answers.every((a) => a.text.length <= 62) && /^10,5,1,0(,0)?$/.test(q.answers.map((a) => a.points).join()) && q.praise, `${q.id}: answers`);
}
/* test cases of the brief */
const tl = evaluate({ role: "teamlead", ctx: { industry: "manufacturing", field: "operations" }, picks: picksOf("teamlead", [10, 5, 5, 5, 10, 5, 5, 0, 10, 5]) });
ok(tl.main === 80 && tl.team === 40 && tl.level.name === "AI Accelerator" && tl.title === "You’re ahead of your team." && tl.well.n === 9 && tl.fix.n === 8 && tl.then.n === 3 && tl.month.startsWith("Decide now who your team calls"), "case 1: team leader " + JSON.stringify([tl.main, tl.team, tl.title, tl.well.n, tl.fix.n, tl.then.n]));
const fa = evaluate({ role: "faculty", ctx: { place: "college" }, picks: picksOf("faculty", [5, 0, 1, 5, 5, 1, 1, 5, 5, 1]) });
ok(fa.main === 29 && fa.level.name === "AI Explorer" && fa.title === "You’re at the start." && fa.fix.n === 2 && fa.week.startsWith("Collect three wrong") && fa.then.n === 3 && fa.well.head === "Your best area so far", "case 2: faculty " + JSON.stringify([fa.main, fa.title, fa.fix.n, fa.then.n, fa.well.head]));

/* any set of answers: every part comes from an answer that was given */
let runs = 0; const rand = {};
for (const r of ROLES) { let s = 0, lv = {}; const cs = all(r.key);
  for (let k = 0; k < 4000; k++) {
    const ctx = cs[k % cs.length], picks = Object.fromEntries(r.questions.map((q) => [q.id, k < 4 ? k : Math.floor(Math.random() * q.answers.length)]));
    const x = evaluate({ role: r.key, ctx, picks }), id = `${r.key} ${k}`, given = questionsFor(r.key, ctx).map((q) => q.answers[picks[q.id]].text);
    runs++; if (k > 3) { s += x.main; lv[x.level.name] = (lv[x.level.name] ?? 0) + 1; }
    ok(!/undefined|\{/.test([x.title, x.line, x.around, x.possible, x.week, x.month, noteFor({ role: r.key, ctx, r: x, name: "A B" })].join()), `${id}: text`);
    ok([x.well, x.fix, x.then].every((p) => !p || given.includes(p.said)), `${id}: says something nobody answered`);
    ok(!(x.well && x.fix && x.well.skill === x.fix.skill) && !(x.then && x.then.skill === x.fix.skill), `${id}: the same thing twice`);
    ok(!/close together/.test(x.title) || Math.abs(x.main - x.team) < 20, `${id}: close, with a gap of ${x.main - x.team}`);
    ok(x.leader || !x.fix || x.skills.find((s) => s.key === x.fix.skill).you !== "high", `${id}: the skill to fix is called strong`);
    ok(!x.leader || x.level.name !== "AI Native" || picks[`${r.key}-5`] < 2, `${id}: AI Native without using AI`);
    ok(x.leader === (x.team !== null) && (!x.course || !(x.main >= 60 && /Non-Tech|Business & Work/.test(x.course.name))), `${id}: course`);
    const c = compare({ role: r.key, ctx, before: picks, now: picks }); ok(c.before === c.now, `${id}: repeat`);
  }
  rand[r.key] = [Math.round(s / 3996), Math.round((100 * (lv["AI Explorer"] ?? 0)) / 3996) + "%"].join(" / ");
  const longest = evaluate({ role: r.key, ctx: cs[0], picks: Object.fromEntries(r.questions.map((q) => [q.id, q.answers.reduce((b, a, i) => (a.text.length > q.answers[b].text.length ? i : b), 0)])) });
  ok(longest.main < 60, `${r.key}: always choosing the longest answer gives ${longest.main}`);
}
/* job titles */
const T = { "Doctor": "senior healthcare", "Nurse": "employee healthcare", "Medical superintendent": "ceo healthcare", "TPO": "dean", "Service advisor": "employee automobile sales", "Trustee": "institution", "Partner": "founder", "Startup head": "founder startup", "HR manager": "teamlead hr", "Head of HR": "depthead hr", "CFO": "ceo", "Principal": "institution", "Principal engineer": "senior it", "Sales executive": "employee sales", "Accountant": "employee finance", "Vice-Chancellor": "institution university", "B.Tech student": "student engineering", "Co-founder": "founder", "Assistant professor": "faculty", "Executive assistant to CEO": "employee", "Relationship manager": "senior sales", "HOD": "dean", "VP Sales": "depthead sales", "Branch manager": "teamlead bfsi operations", "Plant head": "depthead manufacturing operations", "GCC head": "ceo it-gcc", "Site leader": "ceo", "Agency owner": "founder startup", "Dealer principal": "founder automobile", "Hospital administrator": "depthead healthcare operations", "School principal": "institution school", "College principal": "institution college", "Delivery head": "depthead it", "Data analyst": "employee it", "Claims manager": "teamlead bfsi operations", "Loan officer": "employee bfsi", "HR business partner": "senior hr", "MBA student": "student business", "BBA": "student business", "B.Com": "student commerce", "MBA finance": "student business", "Managing director": "ceo", "Dean of engineering": "dean", "Director of business school": "institution business-school", "Training and placement officer": "dean", "Product designer": "employee product", "Scrum master": "teamlead it", "Compliance officer": "employee risk" };
for (const [t, want] of Object.entries(T)) { const x = readTitle(t), got = x && [x.role, ...Object.values(x.ctx)].join(" "); ok(got === want, `title "${t}": wanted ${want}, got ${got}`); }
ok(suggest("zzqq").length === 0, "an unknown title must show the full list");
console.log(`${n} questions with their words, ${runs} results, ${Object.keys(T).length} titles`); console.log("random tapping, average / share at the lowest level:", rand); console.log("longer than 125:", [...long]);
if (bad) { console.error(`${bad} problems`); process.exit(1); } console.log("All good");
