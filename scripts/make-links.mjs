/* Makes private outreach links (no form for the contact). Needs the Blob store connected and its keys in .env.local (npx vercel env pull .env.local).
   Run: node --env-file=.env.local scripts/make-links.mjs contacts.csv > links.csv
   contacts.csv has a first line with: name,email,role,industry,field,stream,place. Only name and email are needed. Never commit either file. */
import { readFileSync } from "node:fs";
import { randomBytes } from "node:crypto";
import { put } from "@vercel/blob";
import { roleOf, LISTS } from "../lib/engine.js";
const SITE = process.env.SITE || "https://massivue-assessment.vercel.app";
const cells = (l) => [...l.matchAll(/(?:^|,)(?:"((?:[^"]|"")*)"|([^,]*))/g)].map((m) => (m[1]?.replaceAll('""', '"') ?? m[2] ?? "").trim());
const [head, ...rows] = readFileSync(process.argv[2], "utf8").replace(/^\uFEFF/, "").trim().split(/\r?\n/).map(cells);
console.log("name,email,link");
for (const r of rows) {
  const p = Object.fromEntries(head.map((h, i) => [h.toLowerCase(), r[i]]).filter(([, v]) => v));
  if (!p.name || !/@/.test(p.email ?? "")) { console.error(`skipped: ${r.join(" ")}`); continue; }
  if (p.role && !roleOf(p.role)) { console.error(`${p.email}: unknown role "${p.role}", left out`); delete p.role; }
  for (const k of Object.keys(LISTS)) if (p[k] && !LISTS[k].some((x) => x.key === p[k])) { console.error(`${p.email}: unknown ${k} "${p[k]}", left out`); delete p[k]; }
  const code = randomBytes(8).toString("hex").slice(0, 12);
  await put(`links/${code}.json`, JSON.stringify(p), { access: "private", contentType: "application/json" });
  console.log([p.name, p.email, `${SITE}/?c=${code}`].map((x) => `"${x.replaceAll('"', '""')}"`).join(","));
}
