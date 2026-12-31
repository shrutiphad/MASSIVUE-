/* Takes a lead twice with the same id ("start", then "done").
   HubSpot: set HUBSPOT_FORM_ID (and HUBSPOT_PORTAL_ID if it isn't MASSIVUE's). The form needs exactly these fields:
   email, firstname, lastname, jobtitle, message. All five exist in every HubSpot account. The contact is matched by email.
   Anything else (a sheet, Zapier): set LEAD_WEBHOOK_URL and it gets the full record as JSON. Both can be on.
   Never log a name or an email here. */
import { AREAS, roleOf, ownList, AREA_MAX } from "../../../lib/engine";
import data from "../../../lib/content.json";
import { EMAIL } from "../../../lib/site";

const text = (x, max = 150) => (typeof x === "string" && x.trim() && x.length <= max ? x.trim() : null);
const whole = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;

function clean(b) {
  if (!b || typeof b !== "object") return null;
  const role = typeof b.role === "string" ? roleOf(b.role) : null;
  const lead = { id: text(b.id, 36), stage: b.stage, name: text(b.name), email: text(b.email) };
  if (!role || !/^[0-9a-f-]{36}$/.test(lead.id ?? "") || !["start", "done"].includes(b.stage) || !lead.name || !EMAIL.test(lead.email ?? "")) return null;
  const list = ownList(role);
  if (list ? !list.some((x) => x.key === b.own) : b.own != null) return null;
  Object.assign(lead, { designation: role.name, role: role.key, own: b.own ?? null, title: text(b.title, 80), total: null, level: null, areas: null, lowest: null, courses: null });
  if (b.stage === "done") {
    const areas = Object.fromEntries(AREAS.map((a) => [a.key, b.areas?.[a.key]]));
    const sum = Object.values(areas).reduce((n, x) => n + x, 0);
    const level = data.levels.find((l) => b.total >= l.min && b.total <= l.max);
    if (!whole(b.total, 0, 100) || !Object.values(areas).every((x) => whole(x, 0, AREA_MAX)) || sum !== b.total || b.level !== level?.name) return null;
    if (!AREAS.some((a) => a.key === b.lowest)) return null;
    if (!Array.isArray(b.courses) || b.courses.length !== 3 || !b.courses.every((c) => typeof c === "string" && Object.hasOwn(data.courses.list, c))) return null;
    Object.assign(lead, { total: b.total, level: b.level, areas, lowest: b.lowest, courses: b.courses });
  }
  const time = typeof b.time === "string" && !Number.isNaN(Date.parse(b.time)) ? new Date(b.time) : new Date();
  return { ...lead, page: text(b.page, 200), time: time.toISOString() };
}

const notSaved = (why) => { console.error(`LEAD NOT SAVED: ${why}`); return Response.json({ ok: true, saved: false }); };

async function send(name, url, body) {
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body), signal: AbortSignal.timeout(8000) });
    if (r.ok) return true;
    const why = await r.json().then((j) => (j.errors ?? []).map((e) => e.errorType).join(", ")).catch(() => "");   // types only, never the values
    console.error(`LEAD NOT SAVED: ${name} answered ${r.status} ${why}`);
  } catch { console.error(`LEAD NOT SAVED: ${name} could not be reached`); }
  return false;
}

function toHubSpot(l) {
  const [first, ...rest] = l.name.split(/\s+/), area = (k) => AREAS.find((a) => a.key === k).name;
  const field = l.own ? ownList(roleOf(l.role)).find((x) => x.key === l.own).name : null;
  const who = `${l.title ? `${l.title} (${l.designation})` : l.designation}${field ? `, ${field}` : ""}`;
  const message = l.stage === "start" ? `AI fluency test started. Role: ${who}.`
    : `AI fluency test finished. Role: ${who}. Score: ${l.total}/100 (${l.level}). Weakest skill: ${area(l.lowest)}. Courses to suggest: ${l.courses.map((c) => data.courses.list[c].name).join("; ")}.`;
  const fields = { email: l.email, firstname: first, lastname: rest.join(" "), jobtitle: l.title || l.designation, message };
  return send("HubSpot", `https://api.hsforms.com/submissions/v3/integration/submit/${process.env.HUBSPOT_PORTAL_ID || "21606475"}/${process.env.HUBSPOT_FORM_ID}`, {
    fields: Object.entries(fields).filter(([, v]) => v).map(([name, value]) => ({ objectTypeId: "0-1", name, value })),
    context: { pageName: "AI fluency test" },
  });
}

export async function POST(req) {
  let body;
  try {
    const raw = await req.text();
    if (raw.length > 8000) throw new Error();
    body = JSON.parse(raw);
  } catch { return Response.json({ ok: false }, { status: 400 }); }
  if (body?.trap) return Response.json({ ok: true });          // a bot: say yes, keep nothing
  const lead = clean(body);
  if (!lead) return Response.json({ ok: false }, { status: 400 });

  const jobs = [];
  if (process.env.HUBSPOT_FORM_ID) jobs.push(toHubSpot(lead));
  if (process.env.LEAD_WEBHOOK_URL) jobs.push(send("the webhook", process.env.LEAD_WEBHOOK_URL, lead));
  if (!jobs.length) return notSaved("neither HUBSPOT_FORM_ID nor LEAD_WEBHOOK_URL is set");
  const saved = (await Promise.all(jobs)).some(Boolean);
  return Response.json({ ok: true, saved });
}
