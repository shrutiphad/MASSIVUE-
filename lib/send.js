/* What leaves the browser: saving a step, the PDF and sharing. Nothing here ever holds the visitor up */
import { BASE } from "./site";
import { evaluate, asksOf } from "./engine";

let line = Promise.resolve();                       // one message at a time, so an old one never lands on a newer one
export function saveStep(d, step) {
  if (!d.role || !asksOf(d.role).every((k) => d.ctx[k])) return;
  const { trap, name, email, news } = d.person;
  const body = JSON.stringify({ id: d.run, step, code: d.code, first: d.first, source: d.source, title: d.title, role: d.role, ctx: d.ctx, picks: d.picks, last: d.last ?? 0, times: d.times, name: d.gave ? name : "", email: d.gave ? email : "", news, trap });
  const go = () => fetch(`${BASE}/api/run`, { method: "POST", keepalive: true, headers: { "Content-Type": "application/json" }, body }).catch(() => {});
  if (step === "left") go(); else line = line.then(go, go);
}

const reportData = (d) => ({ id: d.run, role: d.role, ctx: d.ctx, picks: d.picks, name: d.person.name });
/* Browsers inside LinkedIn, Instagram, Gmail and so on can't save a file made by a page, but they can open one the server sends */
const inApp = () => /FBAN|FBAV|Instagram|LinkedInApp|Line\/|GSA\/|; wv\)/.test(navigator.userAgent);
export async function download(d) {
  if (inApp()) {
    const f = document.createElement("form"), i = document.createElement("input");
    f.method = "post"; f.action = `${BASE}/api/report`; i.type = "hidden"; i.name = "data"; i.value = JSON.stringify(reportData(d));
    f.append(i); document.body.append(f); f.submit(); f.remove(); return;
  }
  const r = await fetch(`${BASE}/api/report`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(reportData(d)) });
  if (!r.ok) throw new Error();
  const url = URL.createObjectURL(await r.blob()), a = document.createElement("a"), first = d.person.name.trim().split(/\s+/)[0].replace(/[^\p{L}\p{N}-]/gu, "");
  a.href = url; a.download = `AI fluency report${first ? ` - ${first}` : ""}.pdf`; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/* always the public link, never a private one */
export const testLink = () => `${window.location.origin}${BASE}/?s=share`;
export function message(role, level) {
  if (role === "student") return `I got “${level}” on this test. What do you get?`;
  if (role === "faculty") return "I took this AI test for teachers. It shows where AI goes wrong in class material and what to change first. Could you take it, so we can compare before next term?";
  if (role === "employee" || role === "senior") return "I took a short AI test about my work and the report was useful. Page 2 has a question about our whole team. Could you take it too? I’d like to see if we get the same answer.";
  return "I took this AI test and I’d like us to do it too. Ten questions about your own work. Tell me what you think of your result.";
}
/* true = shared or copied, false = the person closed the share sheet */
export async function share(text) {
  const url = testLink();
  if (navigator.share && window.matchMedia("(pointer:coarse)").matches) { try { await navigator.share({ text, url }); return "shared"; } catch (e) { if (e.name === "AbortError") return null; } }
  try { await navigator.clipboard.writeText(`${text} ${url}`); return "copied"; } catch { return url; }
}
export { evaluate };
