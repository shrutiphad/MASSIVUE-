// V5 (meeting 16 Dec): auto-changing levels, newsletter pop-up once per visitor
document.addEventListener("DOMContentLoaded", () => {
  // levels card
  document.querySelectorAll(".lvrot").forEach(c => {
    const lv = [...c.querySelectorAll(".lv")], d = [...c.querySelectorAll(".lvdots button")]; let i = 0, t;
    const show = n => { i = n; lv.forEach((x, k) => x.classList.toggle("on", k === n)); d.forEach((x, k) => x.classList.toggle("on", k === n)); };
    const run = () => { clearInterval(t); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) t = setInterval(() => show((i + 1) % lv.length), 2600); };
    d.forEach((b, k) => b.addEventListener("click", () => { show(k); run(); }));
    run();
  });
  // levels card v7: levels listed bottom to top, highlight climbs, line on the right changes
  document.querySelectorAll(".lv7").forEach(c => {
    const L = [...c.querySelectorAll(".l7")], T = [...c.querySelectorAll(".t7")]; let i = 0, t;
    const show = n => { i = n; L.forEach(b => b.classList.toggle("on", +b.dataset.i === n)); T.forEach(x => x.classList.toggle("on", +x.dataset.i === n)); };
    const run = () => { clearInterval(t); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) t = setInterval(() => show((i + 1) % T.length), 2600); };
    L.forEach(b => b.addEventListener("click", () => { show(+b.dataset.i); run(); }));
    show(0); run();
  });
  // enterprise / university hero cards: one point pops at a time
  document.querySelectorAll(".pop7").forEach(c => {
    const P = [...c.querySelectorAll(".p7")]; let i = 0;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setInterval(() => { P[i].classList.remove("on"); i = (i + 1) % P.length; P[i].classList.add("on"); }, 2200);
  });
  // newsletter pop-up
  const pop = document.getElementById("nlpop"); if (!pop) return;
  const seen = () => { try { return ["mv_nlpop", "mv_newsletter", "mv_email"].some(k => localStorage.getItem(k)); } catch (x) { return true; } };
  const mark = () => { try { localStorage.setItem("mv_nlpop", "1"); } catch (x) {} };
  const close = () => { pop.hidden = true; document.body.classList.remove("noscroll"); mark(); };
  let shown = false;
  const open = () => { if (shown || seen()) return; const other = [...document.querySelectorAll(".modal")].some(m => m !== pop && !m.hidden); if (other) return;
    shown = true; pop.hidden = false; };
  setTimeout(open, 15000);
  addEventListener("scroll", () => { if (scrollY > (document.body.scrollHeight - innerHeight) * .45) open(); }, { passive: true });
  pop.addEventListener("click", e => { if (e.target === pop || e.target.closest(".mx") || e.target.closest(".nlno")) close(); });
  addEventListener("keydown", e => { if (e.key === "Escape" && !pop.hidden) close(); });
  const f = document.getElementById("nlform");
  f && f.addEventListener("submit", () => { mark(); setTimeout(close, 1600); });
});
