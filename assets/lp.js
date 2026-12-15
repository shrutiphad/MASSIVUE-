// MASSIVUE Academy ICP pages: reveal, rotating word, steps/ladder light-up, tabs, mix builder, calculator, counters, sticky CTA, enquiry form
(() => {
  const RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  document.addEventListener("DOMContentLoaded", () => {
    // reveal + light-up on scroll
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis", "lit"); io.unobserve(e.target); } }), { threshold: .25 });
    $$(".rv, .steps, .ladder, .cmp").forEach(el => io.observe(el));
    // rotating word
    $$(".rot").forEach(el => {
      const words = el.dataset.words.split("|"); let i = 0;
      if (RM) return;
      setInterval(() => { el.classList.add("out"); setTimeout(() => { i = (i + 1) % words.length; el.textContent = words[i]; el.classList.remove("out"); el.classList.add("in"); }, 260); }, 2200);
    });
    // gap hub: draw lines from the circle's centre to each card's centre
    const hubDraw = () => $$(".hub").forEach(h => {
      const sv = h.querySelector("svg"), c = h.querySelector(".core"); if (!sv || !c || getComputedStyle(sv).display === "none") return;
      const R = h.getBoundingClientRect(), cr = c.getBoundingClientRect(), cx = cr.left + cr.width / 2 - R.left, cy = cr.top + cr.height / 2 - R.top;
      sv.setAttribute("viewBox", `0 0 ${R.width} ${R.height}`); sv.setAttribute("preserveAspectRatio", "none");
      sv.innerHTML = $$(".node", h).map(n => { const r = n.getBoundingClientRect(); return `<line x1="${cx}" y1="${cy}" x2="${r.left + r.width / 2 - R.left}" y2="${r.top + r.height / 2 - R.top}"/>`; }).join("");
    });
    hubDraw(); addEventListener("resize", hubDraw); addEventListener("scroll", hubDraw, { passive: true }); setTimeout(hubDraw, 900);
    // smooth rolling word (scrolls upward, loops)
    $$(".roll").forEach(el => {
      const words = el.dataset.words.split("|");
      el.innerHTML = '<span class="rl">' + [...words, words[0]].map(w => `<span>${w}</span>`).join("") + "</span>";
      const rl = el.firstChild; let i = 0;
      if (RM) return;
      setInterval(() => {
        i++; rl.style.transition = ""; rl.style.transform = `translateY(-${i * 1.12}em)`;
        if (i === words.length) setTimeout(() => { rl.style.transition = "none"; rl.style.transform = "translateY(0)"; i = 0; }, 650);
      }, 2200);
    });
    // steps: rolling highlight that loops
    $$(".steps").forEach(st => {
      const s = $$(".s", st); let k = 0;
      const tick = () => { s.forEach(x => x.classList.remove("cur")); s[k % s.length].classList.add("cur"); k++; };
      tick(); if (!RM) setInterval(tick, 1600);
    });
    // flip cards on tap
    $$(".flip").forEach(f => f.addEventListener("click", () => f.classList.toggle("on")));
    // tabs
    $$(".tabs-ui").forEach(ui => {
      const b = $$(".tb button", ui), p = $$(".pn", ui);
      b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); p.forEach(y => y.classList.remove("on")); x.classList.add("on"); p[i].classList.add("on"); }));
    });
    // build your mix
    $$(".mix").forEach(m => {
      const out = m.querySelector(".summary ul"), field = document.querySelector("#mixField");
      const draw = () => {
        const on = $$("input:checked", m).map(i => i.value);
        $$("label", m).forEach(l => l.classList.toggle("on", l.querySelector("input").checked));
        out.innerHTML = on.length ? on.map(v => `<li>${v}</li>`).join("") : '<li class="empty" style="list-style:none">Pick one or more options</li>';
        if (field) field.value = on.join(", ");
        const c = m.querySelector(".cnt"); if (c) c.textContent = on.length;
      };
      $$("input", m).forEach(i => i.addEventListener("change", draw)); draw();
    });
    // calculator (enterprise)
    const calc = document.querySelector(".calc2");
    if (calc) {
      const g = id => +calc.querySelector("#" + id).value;
      const draw = () => {
        ["c_people", "c_tasks", "c_min"].forEach(id => calc.querySelector(`[data-for=${id}]`).textContent = g(id));
        const hrs = Math.round(g("c_people") * g("c_tasks") * 4.3 * g("c_min") / 60);
        calc.querySelector("#c_out").textContent = hrs.toLocaleString("en-IN");
      };
      $$("input", calc).forEach(i => i.addEventListener("input", draw)); draw();
    }
    // counters
    $$("[data-count]").forEach(el => {
      const end = +el.dataset.count, suf = el.dataset.suffix || "";
      const run = () => { if (RM) { el.textContent = end + suf; return; } let t0; const step = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * k) + suf; if (k < 1) requestAnimationFrame(step); }; requestAnimationFrame(step); };
      const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { run(); o.disconnect(); } }, { threshold: .5 }); o.observe(el);
    });
    // months to batch graduation (universities)
    $$("[data-grad]").forEach(el => { const [y, m] = el.dataset.grad.split("-").map(Number), n = new Date(); el.textContent = Math.max(0, (y - n.getFullYear()) * 12 + (m - 1 - n.getMonth())); });
    // sticky CTA after 40% scroll, hidden near the form
    // sticky CTA: appears once the reader is through the gap section, hides at the form
    const st = document.querySelector(".sticky"), form = document.querySelector("#enquire"), gap = document.querySelector("#problem");
    if (st) addEventListener("scroll", () => {
      const pastGap = gap ? gap.getBoundingClientRect().bottom < innerHeight * .75 : scrollY > 600;
      const nearForm = form && form.getBoundingClientRect().top < innerHeight;
      st.classList.toggle("show", pastGap && !nearForm);
    }, { passive: true });
    // enquiry: opens a prefilled email to the Academy team (demo until a CRM is connected)
    $$("form.enquiry").forEach(f => f.addEventListener("submit", e => {
      e.preventDefault();
      const data = $$("[name]", f).map(i => `${i.name}: ${i.value || "-"}`).join("\n");
      const subj = encodeURIComponent(`${f.dataset.subject} · ${f.querySelector("[name='Organisation']").value}`);
      const body = data + "\n\nPage: " + location.href;
      location.href = `mailto:hello@massivue.com?subject=${subj}&body=${encodeURIComponent(body)}`;
      f.querySelector(".ok").style.display = "block";
      const fb = f.querySelector(".fallback");
      if (fb) { fb.style.display = "block"; const b = fb.querySelector("button"); if (b) b.onclick = () => { try { navigator.clipboard.writeText(body); b.textContent = "Copied ✓"; } catch (x) {} }; }
    }));
  });
})();
