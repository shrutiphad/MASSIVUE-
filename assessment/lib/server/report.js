/* The two-page report: real text, real links, A4. Someone who never took the test must understand it.
   Same look as the screens: each skill has its colour, italic is only for the person's own words. */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { PDFDocument, PDFName, PDFString, rgb, degrees, pushGraphicsState, popGraphicsState, moveTo, lineTo, closePath, clip, endPath } from "pdf-lib";
import fontkit from "@pdf-lib/fontkit";
import qrcode from "qrcode-generator";
import { roleOf, workOf, LABEL, LEVELS, SKILLS } from "../engine";
import { BASE, CAL, COLOR, COURSES, HELLO, SHORT, TINT } from "../site";
import { petal } from "../petal";

const hex = (h) => rgb(...[1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255));
const INK = hex("#0E2A47"), BODY = hex("#30415A"), MUT = hex("#506479"), BLUE = hex("#1F6FA8"), WHITE = rgb(1, 1, 1), NIGHT = hex("#12304D"), SOFT = hex("#D3E0EC"), GHOST = hex("#26415C"), GREY = hex("#E9EEF3");
const W = 595.28, H = 841.89, M = 44, CW = W - 2 * M;
const FONTS = path.join(process.cwd(), "lib/server/fonts"), PUBLIC = path.join(process.cwd(), "public");
let files;
const load = () => (files ??= Promise.all([...["Inter-Regular.ttf", "Inter-SemiBold.ttf", "Inter-Bold.ttf", "Fraunces-Italic.ttf"].map((f) => readFile(path.join(FONTS, f))), ...["logo_black.png", "logo_white.png"].map((f) => readFile(path.join(PUBLIC, f)))]));
/* letters our fonts don't have would print as empty boxes, so a name in another script is left out */
export const safeName = (n) => (/^[\u0020-\u007e\u00a0-\u00ff\u2019]*$/.test(n) ? n.trim() : "");

/* seen: for the check script, collects how low each page goes */
export async function makeReport({ role, ctx, result: r, name, site, again, date = new Date(), seen = {} }) {
  const [reg, semi, bold, fra, dark, light] = await load();
  const doc = await PDFDocument.create(); doc.registerFontkit(fontkit);
  const [R, B, X, F] = await Promise.all([reg, semi, bold, fra].map((x) => doc.embedFont(x, { subset: true }))), black = await doc.embedPng(dark), white = await doc.embedPng(light);
  const first = name.split(/\s+/)[0], home = site + BASE, test = `${home}/?s=share`;
  doc.setTitle(`AI fluency report${first ? ` - ${first}` : ""}`, { showInWindowTitleBar: true }); doc.setAuthor("MASSIVUE Academy"); doc.setLanguage("en");
  const day = date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });
  let p, y;

  const wrap = (t, f, s, w) => t.replaceAll("₹", "Rs ").split(" ").reduce((ls, x) => { const l = ls.at(-1), n = l ? `${l} ${x}` : x; if (l && f.widthOfTextAtSize(n, s) > w) ls.push(x); else ls[ls.length - 1] = n; return ls; }, [""]);   // the font has no rupee sign
  const high = (t, { f = R, s = 10.5, w = CW, lh = 1.42 } = {}) => wrap(t, f, s, w).length * s * lh;
  const wide = (t, { f = R, s = 10.5, w = CW } = {}) => Math.max(...wrap(t, f, s, w).map((l) => f.widthOfTextAtSize(l, s)));
  /* text from a top edge; gives back the new top edge */
  const put = (t, { x = M, top = y, f = R, s = 10.5, w = CW, c = BODY, lh = 1.42, mid = false } = {}) => { for (const l of wrap(t, f, s, w)) { p.drawText(l, { x: mid ? x - f.widthOfTextAtSize(l, s) / 2 : x, y: top - s * (0.5 + lh / 2) + s * 0.13, size: s, font: f, color: c }); top -= s * lh; } return top; };
  /* a box with its own corners: top left, top right, bottom right, bottom left */
  const box = (x, top, w, h, color, [a, b, c, d] = [16, 16, 16, 16]) => p.drawSvgPath(`M${a} 0H${w - b}Q${w} 0 ${w} ${b}V${h - c}Q${w} ${h} ${w - c} ${h}H${d}Q0 ${h} 0 ${h - d}V${a}Q0 0 ${a} 0Z`, { x, y: top, color });
  const link = (x, bottom, w, h, url) => { const a = doc.context.register(doc.context.obj({ Type: "Annot", Subtype: "Link", Rect: [x, bottom, x + w, bottom + h], Border: [0, 0, 0], A: { Type: "Action", S: "URI", URI: PDFString.of(url) } })); const l = p.node.Annots(); if (l) l.push(a); else p.node.set(PDFName.of("Annots"), doc.context.obj([a])); };
  const leaf = (x, bottom, l, color, turn = 0, opacity = 1) => p.drawSvgPath(petal(l), { x, y: bottom, color, rotate: degrees(-turn), opacity });
  const flower = (x, mid, l, v, ghost) => { SKILLS.forEach((s, i) => { if (ghost) leaf(x, mid, l, ghost, i * 72); }); SKILLS.forEach((s, i) => leaf(x, mid, l * Math.max(0.14, v(s.key, i)), hex(COLOR[s.key]), i * 72)); p.drawCircle({ x, y: mid, size: l * 0.05, color: WHITE }); };
  const inside = (x, top, w, h, draw) => { p.pushOperators(pushGraphicsState(), moveTo(x, top), lineTo(x + w, top), lineTo(x + w, top - h), lineTo(x, top - h), closePath(), clip(), endPath()); draw(); p.pushOperators(popGraphicsState()); };
  const skill = (k) => r.skills.find((s) => s.key === k);

  /* ---------- page 1: where you stand ---------- */
  p = doc.addPage([W, H]);
  const lw = r.leader ? 268 : 290, ts = r.title.length > 34 ? 27 : 31, about = [roleOf(role).name, workOf(role, ctx)].filter(Boolean).join(", "), ah = high(about, { s: 9.5, w: lw }), bandH = Math.max(292, 98 + ah + high(r.title, { f: X, s: ts, w: lw, lh: 1.04 }) + 10 + high(r.line, { s: 10.5, w: lw }) + 24 + 30 + 26);
  p.drawRectangle({ x: 0, y: H - bandH, width: W, height: bandH, color: NIGHT });
  p.drawImage(white, { x: M, y: H - 58, height: 28, width: (28 * white.width) / white.height });
  p.drawText("Academy", { x: M + (28 * white.width) / white.height + 10, y: H - 49, size: 11.5, font: B, color: WHITE });
  p.drawText(day, { x: W - M - R.widthOfTextAtSize(day, 9.5), y: H - 48, size: 9.5, font: R, color: SOFT });
  put(`AI fluency report${name ? ` for ${name}` : ""}`, { top: H - 72, f: B, s: 10.5, c: WHITE });
  put(about, { top: H - 87, s: 9.5, w: lw, c: SOFT });
  let t = put(r.title, { top: H - 99 - ah, f: X, s: ts, w: lw, c: WHITE, lh: 1.04 }); put(r.line, { top: t - 8, w: lw, c: SOFT });
  LEVELS.forEach((l, i) => { const w = 63, x = M + i * 67, at = l.name === r.level.name, by = H - bandH + 40; p.drawRectangle({ x, y: by, width: w, height: 5, color: at ? WHITE : GHOST }); p.drawText(l.name.replace("AI ", ""), { x, y: by - 13, size: 8.5, font: at ? B : R, color: at ? WHITE : SOFT }); });
  const cy = H - 62 - (bandH - 62 - 92) / 2;
  if (r.leader) for (const [x, k, n, label] of [[M + 334, "v", r.main, "You"], [M + 454, "t", r.known ? r.team : "?", `Your ${r.unit}, ${r.known ? "as you see it" : "not known yet"}`]]) {
    flower(x, cy - 14, 56, (s) => skill(s)[k], GHOST); put(String(n), { x, top: cy - 74, f: X, s: 38, c: WHITE, lh: 1, mid: true }); put(label, { x, top: cy - 116, f: B, s: 9.5, w: 96, c: WHITE, lh: 1.25, mid: true });
  } else {
    const x = M + 400, mid = cy - 10; flower(x, mid, 68, (s) => skill(s).v, GHOST);
    SKILLS.forEach((s, i) => { const [dx, dy, al] = [[0, 75, 0.5], [72, 29, 0], [50, -70, 0], [-50, -70, 1], [-72, 29, 1]][i], w = B.widthOfTextAtSize(SHORT[s.key], 8.5); p.drawText(SHORT[s.key], { x: x + dx - w * al, y: mid + dy, size: 8.5, font: B, color: WHITE }); });
    const nw = X.widthOfTextAtSize(String(r.main), 42), all = nw + 8 + B.widthOfTextAtSize("out of 100", 10); put(String(r.main), { x: x - all / 2, top: mid - 82, f: X, s: 42, c: WHITE, lh: 1 }); p.drawText("out of 100", { x: x - all / 2 + nw + 8, y: mid - 113, size: 10, font: B, color: WHITE });
  }
  y = H - bandH - 18;

  /* two cards side by side, each in the colour of its skill, with what was said in a bubble */
  const cards = [r.well, r.fix].filter(Boolean), gap = 12, cw = cards.length === 2 ? [CW * 0.45 - gap / 2, CW * 0.55 - gap / 2] : [CW];
  const parts = (q, w) => { const iw = w - 36, bw = iw - (w > 260 ? 22 : 6), fixing = q === r.fix, good = fixing || q.points < 10;
    const Q = { f: B, s: 9.5, w: iw - 26, lh: 1.38 }, S = { f: F, s: 14, w: bw - 26, lh: 1.22 }, G = { f: B, s: 12, w: bw - 26, lh: 1.28 }, T = { s: 10, w: iw, lh: 1.42 }, why = !fixing && q.praise ? q.praise : q.why;
    const hq = high(q.question, { ...Q, f: R }), hs = 32 + high(q.said, S), hg = good ? 32 + high(q.good, G) : 0;
    return { iw, bw, good, Q, S, G, T, why, hq, hs, hg, h: 18 + 22 + 6 + hq + 10 + hs + (good ? 6 + hg : 0) + 10 + high(why, T) + 14 }; };
  if (cards.length) {
    const ps = cards.map((q, i) => parts(q, cw[i])), ch = Math.max(...ps.map((x) => x.h)); let x = M;
    cards.forEach((q, i) => {
      const a = ps[i], w = cw[i], tint = hex(TINT[q.skill]); box(x, y, w, ch, tint, [18, 18, 18, 18]);
      inside(x, y, w - 0.5, ch, () => leaf(x + w - 24, y - 42, 74, hex(COLOR[q.skill]), 42)); // the corner petal
      p.drawSvgPath(`M-1 -1H19V18H18Q18 0 -1 0Z`, { x: x + w - 18, y, color: WHITE });              // keeps the card's round corner
      let z = put(q.head, { x: x + 18, top: y - 16, f: X, s: 16, c: INK, lh: 1.2 }) - 6; z = put(q.question, { ...a.Q, f: R, x: x + 18, top: z, c: BODY }) - 10;
      const sw = Math.max(wide(q.said, a.S), 60) + 28; box(x + 18, z, sw, a.hs, WHITE, [13, 13, 13, 3]); put("You said", { x: x + 32, top: z - 8, f: B, s: 8.5, c: MUT }); put(q.said, { ...a.S, x: x + 32, top: z - 21, c: INK }); z -= a.hs + 6;
      if (a.good) { const gw = Math.max(wide(q.good, a.G), 100) + 28, gx = x + w - 18 - gw; box(gx, z, gw, a.hg, INK, [13, 13, 3, 13]); put("What good looks like", { x: gx + 14, top: z - 8, f: B, s: 8.5, c: hex("#B7D3EA") }); put(q.good, { ...a.G, x: gx + 14, top: z - 21, c: WHITE }); z -= a.hg + 6; }
      put(a.why, { ...a.T, x: x + 18, top: z - 4, c: INK }); x += w + gap;
    });
    y -= ch + 20;
  }
  if (!r.fix) { y = put("Where to go next", { f: X, s: 16, c: INK, lh: 1.25 }); y = put("Teach one person how you do it.", { s: 12 }) - 16; }

  /* five skills as five petals */
  if (r.leader) put(`This is one person’s view. Ask your ${["teamlead", "founder"].includes(role) ? "team" : role === "dean" ? r.unit : "people"} to take the test for the full picture.`, { x: M + 146, top: y - 5, s: 9, w: CW - 146, c: MUT });
  y = put("Your five skills", { f: X, s: 16, c: INK, lh: 1.25 }) - 6;
  const sw = CW / 5, big = r.leader ? 48 : 60;
  r.skills.forEach((s, i) => {
    const x = M + i * sw, two = r.leader, l = two ? 46 : big, mid = two ? [x + 21, x + 21 + 43] : [x + 30];
    mid.forEach((m, k) => { leaf(m, y - big, l, GREY); leaf(m, y - big, l * Math.max(0.12, k ? s.t : s.v), hex(COLOR[s.key]), 0, k ? 0.55 : 1); });
    let z = put(s.name, { x, top: y - big - 6, f: B, s: 9.5, w: sw - 6, c: INK, lh: 1.25 });
    if (two) { z = put(`You: ${LABEL[s.you]}`, { x, top: z - 2, s: 8.5, w: sw - 4, lh: 1.35 }); put(`Your ${r.unit}: ${LABEL[s.team]}`, { x, top: z, s: 8.5, w: sw - 6, lh: 1.3 }); } else put(LABEL[s.you], { x, top: z - 2, s: 9.5, w: sw - 4 });
  });
  y -= big + (r.leader ? 56 : 34); seen.one = y;

  /* ---------- page 2: what to do ---------- */
  p = doc.addPage([W, H]);
  p.drawImage(black, { x: M, y: H - 58, height: 28, width: (28 * black.width) / black.height }); p.drawText("Academy", { x: M + (28 * black.width) / black.height + 10, y: H - 49, size: 11.5, font: B, color: INK });
  y = H - 86; const main = r.fix?.skill ?? r.well?.skill ?? "growth", next = r.then?.skill ?? main;
  const lw2 = r.possible ? CW * 0.54 : CW, rw = CW - lw2 - 24, big2 = { f: X, s: 21, c: INK, lh: 1.12 };
  const a = put(r.around, { top: put("The people around you", { ...big2, w: lw2 }) - 8, s: 12.5, w: lw2, c: INK, lh: 1.45 }); let b = a;
  if (r.possible) { const ph = 34 + high("What becomes possible", { f: X, s: 14, w: rw - 36, lh: 1.2 }) + 6 + high(r.possible, { s: 11, w: rw - 36 }); box(M + lw2 + 24, y, rw, ph, hex(TINT[main]), [18, 18, 18, 18]); put(r.possible, { x: M + lw2 + 42, top: put("What becomes possible", { x: M + lw2 + 42, top: y - 16, f: X, s: 14, w: rw - 36, c: INK, lh: 1.2 }) - 6, s: 11, w: rw - 36, c: INK }); b = y - ph; }
  y = Math.min(a, b) - 32;

  y = put("Your next steps", big2) - 12;
  const steps = [["This week", r.week], r.month && ["This month", r.month], ["In 60 days", again ? "Answer five short questions again and see what moved." : "Take the test again and see what moved.", again ? `${home}/?again=${again}` : test]].filter(Boolean), stw = (CW - 24 * (steps.length - 1)) / steps.length;
  let low = y;
  steps.forEach(([when, what, url], i) => {
    const x = M + i * (stw + 24); if (url) flower(x + 34, y - 40, 34, () => 1); else leaf(x + 17 + i * 10, y - 72, i ? 60 : 36, hex(COLOR[i ? next : main]));
    let z = put(when, { x, top: y - 82, f: X, s: 14, c: INK }); const top = z; z = put(what, { x, top: z - 2, w: stw, s: 11, c: url ? BLUE : BODY }); if (url) link(x, z, stw, top - z, url); low = Math.min(low, z);
  });
  y = low - 32;

  y = put(r.leader || !r.course ? "How we can help" : "A course that fits", big2) - 8;
  if (r.leader) {
    y = put("Teams can learn in any of these ways. You choose what fits.", { s: 11.5 }) - 8; let x = M;
    for (const f of ["Masterclass", "Boot camp", "Capability sprint", "Short courses", "Advisory"]) { const w = B.widthOfTextAtSize(f, 10) + 22; box(x, y, w, 26, GREY, [8, 8, 8, 8]); p.drawText(f, { x: x + 11, y: y - 16.6, size: 10, font: B, color: INK }); x += w + 7; }
    y -= 26 + 30;
  } else {
    const c = r.course, top = y; y = put(c ? c.name : "MASSIVUE Academy courses", { f: B, s: 13, c: BLUE }); link(M, y, CW, top - y, c ? c.url : COURSES);
    y = put(c ? `${c.why} ${c.minutes} minutes, at your own pace.` : "32 short courses, at your own pace. Choose one that fits your work.", { s: 11.5 }) - 28;
  }
  /* the last box: test, call, contact */
  const bh = 172, q = qrcode(0, "M"); q.addData(test); q.make(); const n = q.getModuleCount(), qs = 96, m = qs / n;
  box(M, y, CW, bh, NIGHT, [22, 22, 22, 22]);
  const ask = r.leader ? "Would your people get the same result?" : "Know someone who should take it?"; put(ask, { x: M + 24, top: y - 24, w: CW - 190, f: X, s: 22, c: WHITE, lh: 1.1 });
  const act = (x, top, label, url, solid) => { const w = B.widthOfTextAtSize(label, 10.5) + 30; p.drawSvgPath(`M15 0H${w - 15}A15 15 0 0 1 ${w - 15} 30H15A15 15 0 0 1 15 0Z`, { x, y: top, color: solid ? WHITE : NIGHT, borderColor: WHITE, borderWidth: 1 }); p.drawText(label, { x: x + 15, y: top - 18.8, size: 10.5, font: B, color: solid ? INK : WHITE }); link(x, top - 30, w, 30, url); return x + w + 10; };
  const nx = act(M + 24, y - 90, r.leader ? "Open the test link" : "Take the test", test, true); act(nx, y - 90, r.leader ? "Book a call" : "See all courses", r.leader ? CAL : COURSES);
  p.drawText(HELLO, { x: M + 24, y: y - 148, size: 10.5, font: R, color: SOFT }); link(M + 24, y - 152, R.widthOfTextAtSize(HELLO, 10.5), 16, `mailto:${HELLO}`);
  const qx = W - M - qs - 34, qy = y - 38; box(qx - 10, qy + 10, qs + 20, qs + 20, WHITE, [12, 12, 12, 12]);
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (q.isDark(i, j)) p.drawRectangle({ x: qx + j * m, y: qy - (i + 1) * m, width: m + 0.15, height: m + 0.15, color: INK });
  y = put(`The test has 10 questions about one real situation at work or in class. ${r.leader ? "Five are about the person, five about the people they lead. Each side" : "Each answer earns 10, 5, 1 or 0 points, and the total"} is scored out of 100. It shows what the person says they do. It is a starting point, not an exam.`, { top: y - bh - 14, s: 9, c: MUT }); seen.two = y;
  return doc.save();
}
