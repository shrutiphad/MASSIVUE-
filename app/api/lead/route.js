/* Takes a lead twice with the same id ("start", then "done") and forwards it to LEAD_WEBHOOK_URL.
   Never log a name or an email here. */
import { AREAS, roleOf, ownList } from "../../../lib/engine";
import data from "../../../lib/content.json";
import { EMAIL } from "../../../lib/site";

const text = (x, max = 150) => (typeof x === "string" && x.trim() && x.length <= max ? x.trim() : null);
const whole = (x, min, max) => Number.isInteger(x) && x >= min && x <= max;

function clean(b) {
  if (!b || typeof b !== "object") return null;
  const role = typeof b.role === "string" ? roleOf(b.role) : null;
  const lead = { id: text(b.id, 36), stage: b.stage, name: text(b.name), email: text(b.email), designation: text(b.designation) };
  if (!role || !/^[0-9a-f-]{36}$/.test(lead.id ?? "") || !["start", "done"].includes(b.stage) || !lead.name || !lead.designation || !EMAIL.test(lead.email ?? "")) return null;
  const list = ownList(role);
  if (list ? !list.some((x) => x.key === b.own) : b.own != null) return null;
  Object.assign(lead, { role: role.key, own: b.own ?? null, total: null, level: null, areas: null, lowest: null, courses: null });
  if (b.stage === "done") {
    const areas = Object.fromEntries(AREAS.map((a) => [a.key, b.areas?.[a.key]]));
    const sum = Object.values(areas).reduce((n, x) => n + x, 0);
    const level = data.levels.find((l) => b.total >= l.min && b.total <= l.max);
    if (!whole(b.total, 10, 40) || !Object.values(areas).every((x) => whole(x, 2, 8)) || sum !== b.total || b.level !== level?.name) return null;
    if (!AREAS.some((a) => a.key === b.lowest)) return null;
    if (!Array.isArray(b.courses) || b.courses.length !== 3 || !b.courses.every((c) => typeof c === "string" && Object.hasOwn(data.courses.list, c))) return null;
    Object.assign(lead, { total: b.total, level: b.level, areas, lowest: b.lowest, courses: b.courses });
  }
  const time = typeof b.time === "string" && !Number.isNaN(Date.parse(b.time)) ? new Date(b.time) : new Date();
  return { ...lead, page: text(b.page, 200), time: time.toISOString() };
}

const notSaved = (why) => { console.error(`LEAD NOT SAVED: ${why}`); return Response.json({ ok: true, saved: false }); };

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

  const url = process.env.LEAD_WEBHOOK_URL;
  if (!url) return notSaved("LEAD_WEBHOOK_URL is not set");
  try {
    const r = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(lead), signal: AbortSignal.timeout(8000) });
    if (!r.ok) return notSaved(`the webhook answered ${r.status}`);
  } catch { return notSaved("the webhook could not be reached"); }
  return Response.json({ ok: true, saved: true });
}
