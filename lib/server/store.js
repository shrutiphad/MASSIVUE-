/* Private file storage on Vercel (Blob). Works as soon as a private Blob store is connected to the project.
   runs/2026-12-31/<id>.json   one file per test, with a plain note for whoever makes the call
   links/<code>.json           one file per outreach contact: { name, email, role, industry, field, stream, place }
   Never log a name or an email. */
import { get, put } from "@vercel/blob";

export const storeReady = () => !!(process.env.BLOB_READ_WRITE_TOKEN || process.env.BLOB_STORE_ID);
export async function save(path, value) {
  if (!storeReady()) { console.error("NOT SAVED: no Blob store is connected"); return false; }
  try { await put(path, JSON.stringify(value, null, 1), { access: "private", contentType: "application/json", allowOverwrite: true, cacheControlMaxAge: 60 }); return true; }
  catch (e) { console.error(`NOT SAVED: ${e.name}`); return false; }
}
export async function load(path) {
  if (!storeReady()) return null;
  try { const f = await get(path, { access: "private", useCache: false }); return f?.statusCode === 200 ? await new Response(f.stream).json() : null; }
  catch (e) { console.error(`NOT READ: ${e.name}`); return null; }
}

/* Slows down abuse, no more than that (it counts per server instance). kind keeps saves, reports and links apart.
   One test may ask 20 times a minute. A whole class or office shares one address, so that limit is far higher. */
const seen = new Map();
export const tooMany = (req, kind, test) => (test ? over(`${kind} ${test}`, 20) : false) || over(`${kind} ${req.headers.get("x-forwarded-for")?.split(",")[0] ?? "?"}`, 600);
function over(who, max) {
  const now = Date.now(), hits = (seen.get(who) ?? []).filter((t) => now - t < 60000);
  hits.push(now); seen.set(who, hits); if (seen.size > 20000) seen.clear();
  return hits.length > max;
}
export async function body(req, max = 6000) { try { const t = await req.text(); return t.length > max ? null : JSON.parse(t); } catch { return null; } }
export const text = (x, max = 150) => (typeof x === "string" && x.trim() && x.length <= max ? x.trim() : null);
export const CODE = /^[a-z0-9]{8,24}$/, RUN = /^(\d{4}-\d{2}-\d{2})_([0-9a-f-]{36})$/;
