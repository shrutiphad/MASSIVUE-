/* Checks what the browser sent and works the result out again here, so a saved score is always a real one */
import { roleOf, asksOf, ready, questionsFor, evaluate } from "../engine";

/* role, ctx and picks, or null */
export function answersOf(b, short = false) {
  const role = typeof b?.role === "string" ? roleOf(b.role)?.key : null;
  if (!role || !ready(role, b.ctx)) return null;
  const ctx = Object.fromEntries(asksOf(role).map((k) => [k, b.ctx[k]]));
  const qs = questionsFor(role, ctx, short), picks = Object.fromEntries(qs.filter((q) => Number.isInteger(b.picks?.[q.id]) && b.picks[q.id] >= 0 && b.picks[q.id] < q.answers.length).map((q) => [q.id, b.picks[q.id]]));
  const full = Object.keys(picks).length === qs.length;
  return { role, ctx, picks, full, result: full && !short ? evaluate({ role, ctx, picks }) : null };
}
