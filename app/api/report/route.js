/* Makes the PDF. The name comes in the message, never in the address. Accepts JSON (normal) and a plain form (browsers inside other apps) */
import { answersOf } from "../../../lib/server/clean";
import { tooMany, body, text, storeReady, RUN } from "../../../lib/server/store";
import { makeReport, safeName } from "../../../lib/server/report";
export const runtime = "nodejs";
export async function POST(req) {
  let b;
  if (req.headers.get("content-type")?.includes("json")) b = await body(req);
  else { try { b = JSON.parse(String((await req.formData()).get("data")).slice(0, 6000)); } catch { b = null; } }
  if (tooMany(req, "report", RUN.test(b?.id ?? "") ? b.id : null)) return Response.json({ ok: false }, { status: 429 });
  const a = answersOf(b);
  if (!a?.full) return Response.json({ ok: false }, { status: 400 });
  const site = process.env.VERCEL_ENV === "preview" ? `https://${process.env.VERCEL_URL}` : process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : new URL(req.url).origin;
  const name = safeName(text(b.name, 80) ?? ""), pdf = await makeReport({ ...a, name, site, again: storeReady() && RUN.test(b.id ?? "") ? b.id : null });
  const file = `AI fluency report${name ? ` - ${name.split(/\s+/)[0].replace(/[^\p{L}\p{N}-]/gu, "")}` : ""}.pdf`;
  return new Response(pdf, { headers: { "Content-Type": "application/pdf", "Content-Disposition": `attachment; filename="${file.replace(/[^\x20-\x7e]/g, "")}"; filename*=UTF-8''${encodeURIComponent(file)}`, "Cache-Control": "no-store" } });
}
