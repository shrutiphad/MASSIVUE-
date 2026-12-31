/* A picture of the result (1080 x 1350) to post or send. Phone: the share sheet. Laptop: a download.
   Only the first name, the type, the score and the level are on it. */
import { AREAS } from "./engine";
import { COLOR, SHORT } from "./profile";
import { petal } from "../components/Bloom";
import { BASE } from "./site";

export async function shareResult({ first, profile, result }) {
  const css = getComputedStyle(document.documentElement);
  const sans = css.getPropertyValue("--inter") || "sans-serif", serif = css.getPropertyValue("--fraunces") || "serif";
  await document.fonts.ready;
  const c = document.createElement("canvas"); c.width = 1080; c.height = 1350;
  const x = c.getContext("2d");
  const g = x.createLinearGradient(0, 0, 1080, 1350); g.addColorStop(0, "#1D4467"); g.addColorStop(0.55, "#12293F"); g.addColorStop(1, "#0E1F2F");
  x.fillStyle = g; x.fillRect(0, 0, 1080, 1350);
  x.textAlign = "center"; x.fillStyle = "#C9D6E4";
  x.font = `500 40px ${sans}`; x.fillText(first ? `${first} is` : "I am", 540, 130);
  x.fillStyle = "#fff"; let s = 112; do { x.font = `italic 500 ${s}px ${serif}`; s -= 4; } while (x.measureText(profile.type.name).width > 960);
  x.fillText(profile.type.name, 540, 245);
  x.save(); x.translate(540, 650); x.scale(2.75, 2.75);
  AREAS.forEach((a, i) => {
    x.save(); x.rotate((i * 72 * Math.PI) / 180);
    const p = new Path2D(petal(100)); x.fillStyle = "rgba(255,255,255,.07)"; x.fill(p);
    const k = Math.max(0.12, result.areas[i].score / result.areas[i].max); x.scale(k, k); x.fillStyle = COLOR[a.key]; x.fill(p); x.restore();
  });
  x.fillStyle = "#fff"; x.beginPath(); x.arc(0, 0, 5, 0, 7); x.fill();
  x.font = `600 13px ${sans}`; x.fillStyle = "#C9D6E4";
  [[0, -110, "center"], [102, -33, "left"], [66, 102, "left"], [-66, 102, "right"], [-102, -33, "right"]].forEach(([px, py, al], i) => { x.textAlign = al; x.fillText(SHORT[AREAS[i].key], px, py); });
  x.restore();
  x.textAlign = "center"; x.fillStyle = "#fff"; x.font = `700 92px ${sans}`; x.fillText(`${profile.score}`, 540, 1110);
  x.font = `500 38px ${sans}`; x.fillStyle = "#C9D6E4"; x.fillText(`out of 100 · ${result.level.name}`, 540, 1170);
  x.font = `600 34px ${sans}`; x.fillStyle = "#fff"; x.fillText("MASSIVUE Academy AI fluency test", 540, 1275);

  const blob = await new Promise((ok) => c.toBlob(ok, "image/png"));
  const file = new File([blob], "my-ai-fluency.png", { type: "image/png" });
  const url = window.location.origin + BASE;
  const phone = window.matchMedia("(pointer: coarse)").matches;
  if (phone && navigator.canShare?.({ files: [file] })) {
    try { await navigator.share({ files: [file], text: `I got "${profile.type.name}" on the AI fluency test. What do you get? ${url}` }); } catch (e) { if (e.name !== "AbortError") throw e; }
    return "shared";
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = file.name; a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 5000);
  return "saved";
}
