/* A private outreach link (/?c=code). Gives the first name and the work, never the email. */
import { load, tooMany, CODE } from "../../../lib/server/store";
import { roleOf, asksOf, LISTS } from "../../../lib/engine";
export async function GET(req) {
  const c = new URL(req.url).searchParams.get("c") ?? "";
  if (tooMany(req, "link")) return Response.json({ ok: false }, { status: 429 });
  const p = CODE.test(c) ? await load(`links/${c}.json`) : null;
  if (!p) return Response.json({ ok: false }, { status: 404 });
  const role = roleOf(p.role)?.key ?? null;
  const ctx = role ? Object.fromEntries(asksOf(role).filter((k) => LISTS[k].some((x) => x.key === p[k])).map((k) => [k, p[k]])) : {};
  return Response.json({ ok: true, name: String(p.name ?? "").trim().split(/\s+/)[0].slice(0, 30), role, ctx }, { headers: { "Cache-Control": "no-store" } });
}
