// MASSIVUE Academy v3 interactions
(() => {
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  document.addEventListener("DOMContentLoaded", () => {
    // nav: burger + dropdowns (tap)
    const menu = $(".menu");
    $(".burger")?.addEventListener("click", () => menu.classList.toggle("show"));
    $$(".menu>li>button").forEach(b => b.addEventListener("click", e => { const li = b.parentElement; const was = li.classList.contains("open"); $$(".menu>li").forEach(x => x.classList.remove("open")); if (!was) li.classList.add("open"); e.stopPropagation(); }));
    document.addEventListener("click", e => { if (!e.target.closest(".menu")) $$(".menu>li").forEach(x => x.classList.remove("open")); });
    $$(".menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("show")));
    // logos marquee (one row, doubled for loop)
    $$(".mq .tr").forEach(t => t.innerHTML += t.innerHTML);
    // reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .15 });
    $$(".rv").forEach(x => io.observe(x));
    // chips tabs
    $$("[data-tabs]").forEach(w => { const b = $$(".chips button", w), p = $$(".panel", w); b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); p.forEach(y => y.classList.remove("on")); x.classList.add("on"); p[i].classList.add("on"); })); });
    // level-up game
    $$(".levels").forEach(L => { const b = $$(".lvtabs button", L), d = $$(".lvd", L), xp = $(".xp i", L); b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); x.classList.add("on"); d.forEach((y, j) => y.hidden = j !== i); xp.style.width = (i + 1) * 25 + "%"; })); });
    // programs: show courses in place
    const pp = $("#ppanel");
    if (pp && typeof COURSES !== "undefined") {
      const order = ["Associate", "Practitioner", "Specialist", "Enterprise", "Standalone"];
      const show = (btn, scroll) => {
        $$(".pcard").forEach(b => b.classList.toggle("on", b === btn));
        const area = btn.dataset.area, name = btn.querySelector("h3").textContent;
        const cs = COURSES.filter(c => c.area === area).sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
        const pick = []; order.forEach(l => cs.filter(c => c.level === l).slice(0, 2).forEach(c => pick.push(c)));
        const certs = (typeof CERTS !== "undefined" ? CERTS : []).filter(c => c.area === area).slice(0, 4);
        pp.innerHTML = `<div class="slidein"><h3 style="margin-bottom:14px">${name}</h3><div class="pg"><div class="cl"><h4>Popular courses</h4>${pick.slice(0, 5).map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}<span>${c.level === "Standalone" ? c.mins + " min" : c.level}</span></a>`).join("")}</div>
          <div class="ce"><h4>${certs.length ? "Certifications you can earn" : "Good to know"}</h4>${certs.length ? certs.map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}</a>`).join("") : '<p style="color:var(--mut)">Short standalone courses. No prerequisites, no certification track needed.</p>'}</div></div>
          <div class="btns"><a class="btn p" href="catalogue.html?area=${encodeURIComponent(area)}">See all ${cs.length} courses</a><a class="btn o" href="/#path">Not sure? Find my path</a></div></div>`;
        if (scroll) pp.scrollIntoView({ behavior: "smooth", block: "nearest" });
      };
      $$(".pcard").forEach(b => b.addEventListener("click", () => show(b, true)));
      const h = location.hash.match(/^#prog-(\d)$/); const start = h ? $("#prog-" + h[1]) : $(".pcard");
      show(start, false); if (h) setTimeout(() => $("#programs").scrollIntoView({ behavior: "smooth" }), 200);
      addEventListener("hashchange", () => { const m = location.hash.match(/^#prog-(\d)$/); if (m) { show($("#prog-" + m[1]), false); $("#programs").scrollIntoView({ behavior: "smooth" }); } });
    }
    // number counters
    $$("[data-count]").forEach(el => { const end = +el.dataset.count, suf = el.dataset.suffix || ""; if (!end) return; const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); let t0; const st = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * k).toLocaleString("en-US") + suf; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }, { threshold: .6 }); o.observe(el); });
    // steps light up one after another, on loop, when visible
    $$(".steps").forEach(st => { const c = $$(".card", st); let k = 0, t; const o = new IntersectionObserver(e => { if (e[0].isIntersecting && !t) { t = setInterval(() => { c.forEach(x => x.classList.remove("lit")); c[k % c.length].classList.add("lit"); k++; }, 1100); } }, { threshold: .4 }); o.observe(st); });
    // awards stagger
    $$(".awards").forEach(a => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { a.classList.add("vis"); o.disconnect(); } }, { threshold: .3 }); o.observe(a); });
    // quizzes
    $$(".quiz").forEach(initQuiz);
    // mobile CTA after first two sections
    const m = $(".mcta"), mark = $("[data-cta-after]"), form = $("#enquire");
    if (m && mark) addEventListener("scroll", () => { const past = mark.getBoundingClientRect().bottom < 0; const nearEnd = form && form.getBoundingClientRect().top < innerHeight; m.classList.toggle("show", past && !nearEnd); }, { passive: true });
    // enquiry (mailto until a form tool is connected)
    $$("form.enquiry").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); const body = $$("[name]", f).map(i => `${i.name}: ${i.value || "-"}`).join("\n") + "\n\nPage: " + location.href; location.href = `mailto:hello@massivue.com?subject=${encodeURIComponent(f.dataset.subject + " · " + ($("[name=Organisation]", f)?.value || ""))}&body=${encodeURIComponent(body)}`; $(".ok", f).style.display = "block"; }));
  });
  function initQuiz(Q) {
    const cfg = JSON.parse($("script[type='application/json']", Q).textContent);
    const stage = $(".qstage", Q); let step = -1, ans = [];
    const draw = () => {
      if (step === -1) { stage.innerHTML = `<div class="qstart pop"><h3>${cfg.title}</h3><p>${cfg.intro}</p><button class="btn p" data-go>Start · ${cfg.questions.length} questions</button></div>`; $("[data-go]", stage).onclick = () => { step = 0; draw(); }; return; }
      if (step < cfg.questions.length) {
        const q = cfg.questions[step];
        stage.innerHTML = `<div class="pop"><div class="qbar"><i style="width:${(step / cfg.questions.length) * 100}%"></i></div><span class="qstep">Question ${step + 1} of ${cfg.questions.length}</span><h3>${q.q}</h3><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${o[0]}</button>`).join("")}</div>${step ? '<button class="qback">← Back</button>' : ""}</div>`;
        $$(".opts button", stage).forEach(b => b.onclick = () => { ans[step] = q.o[+b.dataset.i][1]; step++; draw(); });
        const bk = $(".qback", stage); if (bk) bk.onclick = () => { step--; draw(); };
        return;
      }
      stage.innerHTML = window[cfg.result](ans);
      $("[data-again]", stage).onclick = () => { step = 0; ans = []; draw(); };
    };
    draw();
  }
  // B2C result: real courses from data.js
  window.pathResult = a => {
    const [role, area, level] = a;
    const pool = COURSES.filter(c => c.area !== "Standalone" || area === "any");
    let list = pool.filter(c => (area === "any" || c.area === area) && c.level === level && c.roles.includes(role));
    if (list.length < 3) list = pool.filter(c => (area === "any" || c.area === area) && c.level === level);
    if (list.length < 3) list = pool.filter(c => (area === "any" || c.area === area) && c.roles.includes(role));
    if (list.length < 3) list = pool.filter(c => area === "any" || c.area === area);
    const q = new URLSearchParams(); if (area !== "any") q.set("area", area); q.set("role", role);
    return `<div class="qres pop"><div class="qbar"><i style="width:100%"></i></div><span class="badge">Your starting level: ${level}</span><div class="big">${list.length}</div><p>courses match your answers. Start with one of these:</p>
      <div class="list">${list.slice(0, 3).map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}<span>${c.level} · ${c.mins} min ↗</span></a>`).join("")}</div>
      <div class="btns" style="justify-content:center"><a class="btn p" href="catalogue.html?${q}">See all ${list.length} →</a><button class="btn o" data-again>Retake</button></div></div>`;
  };
  // B2B result: a starting point + CTA
  window.orgResult = a => {
    const score = a.reduce((s, x) => s + (+x), 0), max = 6;
    const lv = score <= 1 ? ["Getting started", "Begin with shared basics: a short workshop and Associate-level courses for one team."] : score <= 3 ? ["Using AI in pockets", "A 10-person pilot on one workflow will turn a few habits into a shared way of working."] : ["Ready to scale", "Role pathways and advisory can take what works in one team to the next."];
    return `<div class="qres pop"><div class="qbar"><i style="width:100%"></i></div><span class="badge">Your result</span><div class="big" style="font-size:1.8rem">${lv[0]}</div><p style="margin-top:10px">${lv[1]}</p>
      <div class="btns" style="justify-content:center"><a class="btn p" href="${location.pathname}#enquire">Get the free readiness check</a><button class="btn o" data-again>Retake</button></div></div>`;
  };
})();
