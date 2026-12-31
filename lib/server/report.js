/* The two-page report: real text, real links, A4. Someone who never took the test must understand it. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, PDFName, PDFString, rgb, degrees } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import qrcode from "qrcode-generator";
import { roleOf, workOf, LABEL, FORMATS } from "../engine";
import { BASE, CAL, COLOR, COURSES, HELLO } from "../site";

const hex = (h) => rgb(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
const INK = hex("#0E2A47"), BODY = hex("#33415A"), MUT = hex("#54677B"), BLUE = hex("#1F6FA8"), LINE = hex("#D5E0EA"), PALE = hex("#EAF3FA"), WHITE = rgb(1, 1, 1), DEEP = hex("#12283F"), SOFT = hex("#D6E2EE");
const W = 595.28, H = 841.89, M = 46, CW = W - 2 * M;
const FONTS = path.join(process.cwd(), "lib/server/fonts");
let files;
const fonts = () => (files ??= Promise.all([...["Inter-Regular.ttf", "Inter-SemiBold.ttf", "Fraunces-Italic.ttf"].map((f) => readFile(path.join(FONTS, f))), readFile(path.join(process.cwd(), "public/logo_black.png"))]));
/* letters our fonts don't have would print as empty boxes, so a name in another script is left out */
export const safeName = (n) => (/^[\u0020-\u007e\u00a0-\u00ff\u2019]*$/.test(n) ? n.trim() : "");

export async function makeReport({ role, ctx, result: r, name, site, again, date = new Date() }) {
  const [reg, semi, fra, logo] = await fonts();
  const doc = await PDFDocument.create(); doc.registerFontkit(fontkit);
  const [R, B, F] = await Promise.all([reg, semi, fra].map((x) => doc.embedFont(x, { subset: true }))), mark = await doc.embedPng(logo);
  const first = name.split(/\s+/)[0], home = site + BASE, test = `${home}/?s=share`, who = [name, roleOf(role).name, workOf(role, ctx)].filter(Boolean).join("  ·  ");
  doc.setTitle(`AI fluency report${first ? ` - ${first}` : ""}`, { showInWindowTitleBar: true }); doc.setAuthor("MASSIVUE Academy"); doc.setLanguage("en");
  let p, y;

  const wrap = (t, f, s, w) => t.replaceAll("₹", "Rs ").split(" ").reduce((ls, x) => { const l = ls.at(-1), n = l ? `${l} ${x}` : x; if (l && f.widthOfTextAtSize(n, s) > w) ls.push(x); else ls[ls.length - 1] = n; return ls; }, [""]);
  const high = (t, f, s, w, lh = 1.42) => wrap(t, f, s, w).length * s * lh;
  /* text from a top edge; gives back the new top edge */
  const put = (t, { x = M, top = y, f = R, s = 10.5, w = CW, c = BODY, lh = 1.42 } = {}) => { for (const l of wrap(t, f, s, w)) { p.drawText(l, { x, y: top - s, size: s, font: f, color: c }); top -= s * lh; } return top; };
  const box = (x, top, w, h, color, border) => { const k = 10; p.drawSvgPath(`M${k} 0H${w - k}Q${w} 0 ${w} ${k}V${h - k}Q${w} ${h} ${w - k} ${h}H${k}Q0 ${h} 0 ${h - k}V${k}Q0 0 ${k} 0Z`, { x, y: top, color, ...(border ? { borderColor: border, borderWidth: 1 } : {}) }); };
  const link = (x, bottom, w, h, url) => { const a = doc.context.register(doc.context.obj({ Type: "Annot", Subtype: "Link", Rect: [x, bottom, x + w, bottom + h], Border: [0, 0, 0], A: { Type: "Action", S: "URI", URI: PDFString.of(url) } })); const l = p.node.Annots(); if (l) l.push(a); else p.node.set(PDFName.of("Annots"), doc.context.obj([a])); };
  const h2 = (t, top, x = M, w = CW) => put(t, { x, top, w, f: B, s: 14, c: INK, lh: 1.3 });
  const page = () => {
    p = doc.addPage([W, H]); p.drawImage(mark, { x: M, y: H - 34 - 26, height: 26, width: (26 * mark.width) / mark.height });
    const x = M + (26 * mark.width) / mark.height + 10; p.drawText("Academy", { x, y: H - 52, size: 11, font: B, color: INK });
    const d = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" }); p.drawText(d, { x: W - M - R.widthOfTextAtSize(d, 9.5), y: H - 51, size: 9.5, font: R, color: MUT }); y = H - 78;
  };

  /* ---------- page 1: where you stand ---------- */
  page();
  y = put("AI fluency report", { f: B, s: 19, c: INK, lh: 1.25 }); y = put(who, { s: 10.5, c: MUT, top: y - 1 });
  y -= 10;
  const left = r.leader ? CW - 230 : CW - 180, hs = 24, heroH = 34 + wrap(r.title, F, hs, left - 36).length * hs * 1.12 + 12 + high(r.line, R, 10.5, left - 36);
  const hh = Math.max(heroH, 112); box(M, y, CW, hh, DEEP);
  let t = put(r.title, { x: M + 18, top: y - 16, f: F, s: hs, w: left - 36, c: WHITE, lh: 1.12 }); put(r.line, { x: M + 18, top: t - 12, w: left - 36, c: SOFT });
  const score = (x, w, label, n, sub) => { const tx = put(label, { x, top: y - 18, w, s: 9.5, c: SOFT, lh: 1.25 }); const by = Math.min(tx, y - 18 - 24) - 32; p.drawText(String(n), { x, y: by, size: 36, font: B, color: WHITE }); if (n !== "?") p.drawText("out of 100", { x: x + B.widthOfTextAtSize(String(n), 36) + 5, y: by + 1, size: 8.5, font: R, color: SOFT }); if (sub) p.drawText(sub, { x, y: by - 17, size: 10, font: B, color: WHITE }); };
  if (r.leader) { score(M + left, 105, "You", r.main, r.level.name); score(M + left + 118, 100, `Your ${r.unit}, ${r.known ? "as you see it" : "not known yet"}`, r.known ? r.team : "?"); } else score(M + left + 10, 150, "Your score", r.main, r.level.name);
  y -= hh + 18;

  y = h2("Five skills", y) - 3;
  if (r.leader) { put("You", { x: M + 158, top: y + 15, s: 9.5, c: MUT }); put(`Your ${r.unit}`, { x: M + 338, top: y + 15, s: 9.5, c: MUT }); }
  for (const s of r.skills) {
    const bar = (x, w, v, label) => { p.drawRectangle({ x, y: y - 11, width: w, height: 6, color: hex("#E6ECF1") }); if (v) p.drawRectangle({ x, y: y - 11, width: w * v, height: 6, color: hex(COLOR[s.key]) }); p.drawText(label, { x: x + w + 8, y: y - 11.5, size: 9.5, font: R, color: BODY }); };
    p.drawText(s.name, { x: M, y: y - 12, size: 10.5, font: B, color: INK });
    if (r.leader) { bar(M + 158, 84, s.v, LABEL[s.you]); bar(M + 338, 84, s.t, LABEL[s.team]); } else bar(M + 158, 250, s.v, LABEL[s.you]);
    y -= 20;
  }
  y -= 12;
  const card = (q, good, pale) => {
    if (!q) return; const w = CW - 36, parts = [[q.question, { s: 10, c: MUT }], [`You said: “${q.said}”`, { s: 11, f: B, c: INK }], [!good && q.praise ? q.praise : q.why, { s: 10.5, c: BODY }], ...(good ? [["What good looks like", { s: 10, f: B, c: BLUE }, 5], [q.good, { s: 11, f: B, c: INK }]] : [])];
    const h = 14 + 14 * 1.3 + 4 + parts.reduce((n, [x, o, g = 0]) => n + high(x, o.f ?? R, o.s, w) + 3 + g, 0) + 11;
    box(M, y, CW, h, pale ? PALE : WHITE, pale ? null : LINE); let z = h2(q.head, y - 14, M + 18, w) - 4; for (const [x, o, g = 0] of parts) z = put(x, { x: M + 18, top: z - g, w, ...o }) - 3; y -= h + 12;
  };
  card(r.well, r.well && r.well.points < 10, false); card(r.fix, true, true);
  if (!r.fix) { y = h2("Where to go next", y); y = put("Teach one person how you do it.", { top: y - 2 }); }
  if (r.leader) put(`This is one person’s view. Ask your ${["teamlead", "founder"].includes(role) ? "team" : ["dean"].includes(role) ? r.unit : "people"} to take the test for the full picture.`, { top: 62, s: 9.5, c: MUT });

  /* ---------- page 2: what to do ---------- */
  page();
  y = h2("The people around you", y); y = put(r.around, { top: y - 2, s: 13, c: INK, lh: 1.45 }) - 20;
  if (r.possible) { y = h2("What becomes possible", y); y = put(r.possible, { top: y - 2, s: 11 }) - 20; }
  y = h2("Your next steps", y) - 6;
  const steps = [["This week", r.week], r.month && ["This month", r.month], ["In 60 days", again ? "Answer five short questions again and see what moved." : "Take the test again and see what moved.", again ? `${home}/?again=${again}` : test]].filter(Boolean);
  for (const [when, what, url] of steps) {
    const h = Math.max(high(what, R, 11, CW - 150), 16) + 22; p.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1, color: LINE });
    p.drawText(when, { x: M, y: y - 23, size: 11, font: B, color: INK }); put(what, { x: M + 110, top: y - 12, w: CW - 150, s: 11, c: url ? BLUE : BODY }); if (url) link(M + 110, y - h + 6, CW - 150, h - 10, url); y -= h;
  }
  p.drawLine({ start: { x: M, y }, end: { x: W - M, y }, thickness: 1, color: LINE }); y -= 24;
  y = h2("How we can help", y);
  if (r.leader) y = put(FORMATS, { top: y - 2, s: 11 }) - 20;
  else {
    const c = r.course; y = put(c ? c.name : "MASSIVUE Academy courses", { top: y - 2, f: B, s: 12, c: BLUE }); link(M, y, CW, 18, c ? c.url : COURSES);
    y = put(c ? `${c.why} ${c.minutes} minutes, at your own pace.` : "32 short courses, at your own pace. Choose one that fits your work.", { s: 11 }) - 20;
  }
  /* the last box: test, call, contact */
  const bh = 150, q = qrcode(0, "M"); q.addData(test); q.make(); const n = q.getModuleCount(), qs = 92, m = qs / n;
  box(M, y, CW, bh, DEEP); put(r.leader ? "Would your people get the same result?" : "Know someone who should take it?", { x: M + 20, top: y - 20, w: CW - 170, f: F, s: 19, c: WHITE, lh: 1.15 });
  const act = (x, top, label, url, solid) => { const w = B.widthOfTextAtSize(label, 10.5) + 28; p.drawSvgPath(`M14 0H${w - 14}A14 14 0 0 1 ${w - 14} 28H14A14 14 0 0 1 14 0Z`, { x, y: top, color: solid ? WHITE : DEEP, borderColor: WHITE, borderWidth: 1 }); p.drawText(label, { x: x + 14, y: top - 17.8, size: 10.5, font: B, color: solid ? INK : WHITE }); link(x, top - 28, w, 28, url); return x + w + 10; };
  const nx = act(M + 20, y - 78, r.leader ? "Open the test link" : "Take the test", test, true); act(nx, y - 78, r.leader ? "Book a call" : "See all courses", r.leader ? CAL : COURSES);
  p.drawText(HELLO, { x: M + 20, y: y - 130, size: 10.5, font: R, color: SOFT }); link(M + 20, y - 134, R.widthOfTextAtSize(HELLO, 10.5), 14, `mailto:${HELLO}`);
  const qx = W - M - qs - 24, qy = y - 20; p.drawRectangle({ x: qx - 7, y: qy - qs - 7, width: qs + 14, height: qs + 14, color: WHITE });
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) p.drawRectangle({ x: qx + j * m, y: qy - (i + 1) * m, width: m + 0.15, height: m + 0.15, color: INK });
  y -= bh + 16;
  put(`The test has 10 questions about one real situation at work or in class. ${r.leader ? "Five are about the person, five about the people they lead. Each side" : "Each answer earns 10, 5, 1 or 0 points, and the total"} is scored out of 100. It shows what the person says they do. It is a starting point, not an exam.`, { top: y, s: 9, c: MUT });
  return doc.save();
}
