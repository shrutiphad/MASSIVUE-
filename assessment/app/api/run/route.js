/* Saves one test. The browser sends everything it knows each time, so a lost message never leaves a hole.
   HubSpot (optional): set HUBSPOT_FORM_ID. The form needs exactly: email, firstname, lastname, jobtitle, message, and no CAPTCHA.
   GET ?again=<run> gives the earlier answers for the 60-day repeat, never a name or an email. */
import { after } from "next/server";
import { roleOf, workOf, noteFor, compare } from "../../../lib/engine";
import { EMAIL, SOURCES } from "../../../lib/site";
import { save, load, body, text, tooMany, CODE, RUN } from "../../../lib/server/store";
import { answersOf } from "../../../lib/server/clean";

const STEPS = ["opened", "role", "started", "finished", "lead", "downloaded", "shared", "booked"];
const no = (status) => Response.json({ ok: false }, { status });

async function hubspot(l) {
  const [first, ...rest] = l.name.split(/\s+/);
  const fields = { email: l.email, firstname: first, lastname: rest.join(" "), jobtitle: l.title || l.roleName, message: `AI fluency test. ${l.note}` };
  try {
    const r = await fetch(`https://api.hsforms.com/submissions/v3/integration/submit/${process.env.HUBSPOT_PORTAL_ID || "21606475"}/${process.env.HUBSPOT_FORM_ID}`, {
      method: "POST", headers: { "Content-Type": "application/json" }, signal: AbortSignal.timeout(8000),
      body: JSON.stringify({ fields: Object.entries(fields).filter(([, v]) => v).map(([name, value]) => ({ objectTypeId: "0-1", name, value })), context: { pageName: "AI fluency test" } }),
    });
    if (!r.ok) console.error(`HUBSPOT: answered ${r.status} ${await r.json().then((j) => (j.errors ?? []).map((e) => e.errorType).join(", ")).catch(() => "")}`);
  } catch { console.error("HUBSPOT: could not be reached"); }
}

export async function POST(req) {
  const b = await body(req), run = RUN.exec(b?.id ?? "");
  if (tooMany(req, "save", run?.[0])) return no(429);
  if (!run || !STEPS.includes(b.step) && b.step !== "left") return no(400);
  if (b.trap) return Response.json({ ok: true });                       // a bot: say yes, keep nothing
  const first = RUN.test(b.first ?? "") ? b.first : null, a = answersOf(b, !!first);
  if (!a) return no(400);

  const code = CODE.test(b.code ?? "") ? b.code : null, person = code ? await load(`links/${code}.json`) : null;
  const times = Object.fromEntries(STEPS.map((s) => [s, b.times?.[s]]).filter(([, t]) => typeof t === "string" && !Number.isNaN(Date.parse(t))).map(([s, t]) => [s, new Date(t).toISOString()]));
  const name = text(person?.name) ?? text(b.name), email = EMAIL.test(person?.email ?? "") ? person.email : EMAIL.test(b.email ?? "") ? text(b.email) : null;
  const r = a.result, before = first && a.full ? await load(`runs/${first.replace("_", "/")}.json`) : null;
  const change = before ? compare({ role: a.role, ctx: a.ctx, before: before.picks ?? {}, now: a.picks }) : null;
  const lead = {
    note: r ? noteFor({ role: a.role, ctx: a.ctx, r, name }) : null,
    name, email, courseNews: b.news === true, title: text(b.title, 80), role: a.role, roleName: roleOf(a.role).name, work: workOf(a.role, a.ctx), ctx: a.ctx,
    score: r?.main ?? null, team: r?.known ? r.team : null, notSure: r?.leader ? r.unsure : null, level: r?.level.name ?? null, weakest: r?.fix ? { question: r.fix.question, said: r.fix.said } : null,
    source: code ? "email" : SOURCES.includes(b.source) ? b.source : "website", code, repeatOf: first, ...(change ? { before: change.before, now: change.now } : {}),
    lastQuestion: Number.isInteger(b.last) && b.last >= 0 && b.last <= 10 ? b.last : null, times, picks: a.picks,
  };
  const saved = await save(`runs/${run[1]}/${run[2]}.json`, lead);
  if (process.env.HUBSPOT_FORM_ID && r && name && email && (b.step === "lead" || (code && b.step === "finished"))) after(() => hubspot(lead));
  return Response.json({ ok: true, saved });
}

export async function GET(req) {
  if (tooMany(req, "again")) return no(429);
  const run = RUN.exec(new URL(req.url).searchParams.get("again") ?? ""), old = run && (await load(`runs/${run[1]}/${run[2]}.json`));
  if (!old || !answersOf(old)?.full) return no(404);
  return Response.json({ role: old.role, ctx: old.ctx, picks: old.picks }, { headers: { "Cache-Control": "no-store" } });
}
