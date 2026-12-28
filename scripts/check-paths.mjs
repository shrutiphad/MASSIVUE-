/* node scripts/check-paths.mjs : every list has four real courses, neighbours share one at most */
import { readFileSync } from "node:fs";
const load = (f) => import("data:text/javascript," + encodeURIComponent(readFileSync(new URL(f, import.meta.url), "utf8")));
const { FIELDS, ANYONE, STAGES, pickCourses } = await load("../lib/paths.js");
const ids = new Set((await load("../lib/courses.js")).default.C.map((c) => c.s));
let bad = 0; const fail = (m) => { bad++; console.log("FAIL", m); };
for (const [k, lists] of [...FIELDS.map((f) => [f.k, f.lists]), ["anyone", ANYONE]]) {
  const mix = pickCourses(k === "anyone" ? null : k, null);
  [...lists, mix].forEach((l, i) => {
    if (l.length !== 4 || new Set(l).size !== 4) fail(`${k} ${i}: needs four different courses`);
    l.forEach((s) => ids.has(s) || fail(`${k} ${i}: unknown ${s}`));
  });
  const same = (a, b) => a.filter((s) => b.includes(s)).length;
  for (let i = 0; i < 3; i++) for (let j = i + 1; j < 3; j++) if (same(lists[i], lists[j]) > 1) fail(`${k}: lists ${i} and ${j} share ${same(lists[i], lists[j])}`);
  lists.forEach((l, i) => same(l, mix) > 2 && fail(`${k}: first view is almost the same as ${STAGES[i].k}`));
}
console.log(bad ? `${bad} problem(s)` : "All course lists are fine");
process.exit(bad ? 1 : 0);
