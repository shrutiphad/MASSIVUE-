// MASSIVUE Academy v3 interactions
(() => {
  const CAL = "https://calendly.com/ahemads-massivue/30min";
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  document.addEventListener("DOMContentLoaded", () => {
    // nav: burger + dropdowns (tap)
    const menu = $(".menu");
    $(".burger")?.addEventListener("click", () => menu.classList.toggle("show"));
    $$(".menu>li>button").forEach(b => b.addEventListener("click", e => { const li = b.parentElement; const was = li.classList.contains("open"); $$(".menu>li").forEach(x => x.classList.remove("open")); if (!was) li.classList.add("open"); e.stopPropagation(); }));
    document.addEventListener("click", e => { if (!e.target.closest(".menu")) $$(".menu>li").forEach(x => x.classList.remove("open")); });
    $$(".menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("show")));
    // free-to-try row loops on mobile
    if (matchMedia("(max-width:900px)").matches) $$(".row3.free").forEach(r => r.innerHTML += r.innerHTML);
    // logos marquee (one row, doubled for loop)
    $$(".mq .tr").forEach(t => t.innerHTML += t.innerHTML);
    // reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .15 });
    $$(".rv").forEach(x => io.observe(x));
    // chips tabs
    $$("[data-tabs]").forEach(w => { const b = $$(".chips button", w), p = $$(".panel", w); b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); p.forEach(y => y.classList.remove("on")); x.classList.add("on"); p[i].classList.add("on"); })); });
    // level-up game
    $$(".levels").forEach(L => { const b = $$(".lvtabs button", L), d = $$(".lvd", L), xp = $(".xp i", L); b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); x.classList.add("on"); d.forEach((y, j) => y.hidden = j !== i); xp.style.width = (i + 1) * 25 + "%"; })); });
    // programs: popup with blurred background
    const md = $("#pmodal");
    if (md && typeof COURSES !== "undefined") {
      const order = ["Associate", "Practitioner", "Specialist", "Enterprise", "Standalone"];
      const open = btn => {
        const area = btn.dataset.area, name = btn.querySelector("h3").textContent, meta = btn.querySelector(".meta").firstChild.textContent;
        const cs = COURSES.filter(c => c.area === area).sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
        const pick = []; order.forEach(l => cs.filter(c => c.level === l).slice(0, 2).forEach(c => pick.push(c)));
        const certs = (typeof CERTS !== "undefined" ? CERTS : []).filter(c => c.area === area).slice(0, 4);
        $(".mbody", md).innerHTML = `<h3>${name}</h3><div class="meta">${meta}</div><h4>Popular courses</h4><div class="cl">${pick.slice(0, 5).map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}<span>${c.level === "Standalone" ? c.mins + " min" : c.level}</span></a>`).join("")}</div>
          ${certs.length ? `<h4>Certifications you can earn</h4><div class="ce">${certs.map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}</a>`).join("")}</div>` : ""}
          <div class="btns"><a class="btn p" data-gate-link data-gate-title="See all ${cs.length} ${name} courses" href="catalogue.html?area=${encodeURIComponent(area)}">See all ${cs.length} courses</a><a class="btn o" href="/#path" data-close>Find my path</a></div>`;
        md.hidden = false; document.body.classList.add("noscroll");
      };
      const close = () => { md.hidden = true; document.body.classList.remove("noscroll"); };
      $$(".pcard").forEach(b => b.addEventListener("click", () => open(b)));
      md.addEventListener("click", e => { if (e.target === md || e.target.closest(".mx") || e.target.closest("[data-close]")) close(); });
      addEventListener("keydown", e => { if (e.key === "Escape") close(); });
      const h = location.hash.match(/^#prog-(\d)$/); if (h) setTimeout(() => open($("#prog-" + h[1])), 300);
      addEventListener("hashchange", () => { const m = location.hash.match(/^#prog-(\d)$/); if (m) open($("#prog-" + m[1])); });
    }
    // free-to-try cards: ask for email, then continue to the same destination
    const gm = $("#gmodal");
    if (gm) {
      let dest = null;
      const close = () => { gm.hidden = true; document.body.classList.remove("noscroll"); };
      document.addEventListener("click", e => {
        const a = e.target.closest("[data-gate] a, a[data-gate-link]"); if (!a) return;
        e.preventDefault(); dest = { href: a.getAttribute("href"), blank: a.target === "_blank" };
        const pm = $("#pmodal"); if (pm) pm.hidden = true;
        $("#gtitle", gm).textContent = a.dataset.gateTitle || a.querySelector("h3")?.textContent || "Continue";
        gm.hidden = false; document.body.classList.add("noscroll"); setTimeout(() => $("input", gm).focus(), 50);
      });
      gm.addEventListener("click", e => { if (e.target === gm || e.target.closest(".mx")) close(); });
      $("#gform", gm).addEventListener("submit", e => {
        e.preventDefault(); try { localStorage.setItem("mv_email", $("input", gm).value); } catch (x) {}
        close(); if (!dest) return;
        if (dest.blank) window.open(dest.href, "_blank", "noopener"); else location.href = dest.href;
      });
    }
    // footer newsletter (saved in this browser until a mailing tool is connected)
    $$("form.nl").forEach(f => f.addEventListener("submit", e => { e.preventDefault(); try { localStorage.setItem("mv_newsletter", $("input", f).value); } catch (x) {} f.hidden = true; f.parentElement.querySelector(".nlok").hidden = false; }));
    // number counters
    $$("[data-count]").forEach(el => { const end = +el.dataset.count, suf = el.dataset.suffix || ""; if (!end) return; const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); let t0; const st = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 1200); el.textContent = Math.round(end * k).toLocaleString("en-US") + suf; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }, { threshold: .6 }); o.observe(el); });
    // steps light up one after another, on loop, when visible
    $$(".steps").forEach(st => { const c = $$(".card", st); let k = 0, t; const o = new IntersectionObserver(e => { if (e[0].isIntersecting && !t) { t = setInterval(() => { c.forEach(x => x.classList.remove("lit")); c[k % c.length].classList.add("lit"); k++; }, 1100); } }, { threshold: .4 }); o.observe(st); });
    // awards stagger
    $$(".awards").forEach(a => { const o = new IntersectionObserver(e => { if (e[0].isIntersecting) { a.classList.add("vis"); o.disconnect(); } }, { threshold: .3 }); o.observe(a); });
    // team / department check (B2B lead magnet)
    $$(".tc").forEach(T => {
      const C = JSON.parse($("script[type='application/json']", T).textContent), st = $(".tcstage", T), steps = $$(".tcsteps li", T);
      let g = null, q = 0, sc = 0;
      const mark = n => steps.forEach((li, i) => { li.classList.toggle("on", i <= n); li.classList.toggle("done", i < n); });
      const pick = () => { mark(0); st.innerHTML = `<div class="pop"><h3>${C.pick}</h3><div class="tcg">${C.groups.map((x, i) => `<button data-i="${i}"><b>${x[0]}</b><small>${x[1]}</small><i>→</i></button>`).join("")}</div></div>`;
        $$(".tcg button", st).forEach(b => b.onclick = () => { g = C.groups[+b.dataset.i]; q = 0; sc = 0; ask(); }); };
      const ask = () => { mark(1); const [qq, opts] = C.questions[q];
        st.innerHTML = `<div class="pop"><div class="tchead"><span class="tcchip">${g[0]}</span><span>Question ${q + 1} of ${C.questions.length}</span></div><div class="qbar"><i style="width:${q / C.questions.length * 100}%"></i></div><h3>${qq}</h3><div class="opts">${opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join("")}</div><button class="qback">← ${q ? "Back" : "Change " + C.noun}</button></div>`;
        $$(".opts button", st).forEach(b => b.onclick = () => { sc += +b.dataset.i; q++; q < C.questions.length ? ask() : done(); });
        $(".qback", st).onclick = () => { if (q) { q--; ask(); } else pick(); }; };
      const M = "https://massivue.com";
      const REC = {
        Operations: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["AI Project Management", "courses/ai-project-management", "Micro-credential"], ["Certified Practitioner in AI & Digital Transformation", "certifications/certified-practitioner-ai-digital-transformation", "Certification"]],
        Sales: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["AI Business Strategy Canvas", "courses/ai-business-strategy-canvas", "Micro-credential"]],
        Marketing: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["Certified Practitioner in AI & Digital Transformation", "certifications/certified-practitioner-ai-digital-transformation", "Certification"]],
        HR: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["Applied AI HR Talent Management", "courses/applied-ai-hr-talent-management", "Micro-credential"], ["Certified AI HR Specialist", "certifications/certified-ai-hr-specialist", "Certification"]],
        Faculty: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["ESG & Sustainability Fundamentals", "courses/esg-sustainability-fundamentals", "Micro-credential"]],
        Students: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Green Finance Fundamentals", "courses/green-finance-fundamentals", "Micro-credential"], ["Certified Associate in AI & Digital Transformation", "certifications/certified-associate-ai-digital-transformation", "Certification"]],
        Leadership: [["AI for Business Executives (AIBE)", "courses/ai-for-business-executives-aibe", "Micro-credential"], ["Digital Strategy for AI Business Success", "courses/digital-strategy-for-ai-business-success", "Micro-credential"], ["Certified Enterprise Leader in AI & Digital Transformation", "certifications/certified-enterprise-leader-ai-digital-transformation", "Certification"]],
        Finance: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["AI-Powered Financial Advisory", "courses/ai-powered-financial-advisory", "Micro-credential"], ["Certified AI Finance Specialist", "certifications/certified-ai-finance-specialist", "Certification"]]
      };
      const done = () => { mark(2);
        const lv = sc <= 1 ? "Getting started" : sc <= 3 ? "Using AI in pockets" : "Ready to scale";
        const again = `<button class="qback">↺ Start again</button>`;
        const r = REC[g[0]] || REC.Operations, pickR = sc <= 1 ? [r[0], r[1]] : [r[1], r[2]];
        const ent = C.mode === "ent";
        const browse = `<a class="btn ${ent ? "p" : "o"}" data-gate-link data-gate-title="Browse all 32 courses" href="catalogue.html">Browse all 32 courses</a>`;
        const ready = `<a class="btn ${ent ? "o" : "p"}" data-gate-link data-gate-title="Free readiness check" href="${M}/assessment" target="_blank" rel="noopener">Take the free readiness check</a>`;
        st.innerHTML = `<div class="pop tcres"><div class="tchead"><span class="tcchip">${g[0]}</span><span>${lv}</span></div><h3>Recommended for your ${ent ? "team" : g[0].toLowerCase()}</h3>
          <div class="tcrec">${pickR.map(c => `<a href="${M}/${c[1]}" target="_blank" rel="noopener"><small>${c[2]}</small><b>${c[0]}</b><i>↗</i></a>`).join("")}</div>
          <div class="tcbtns">${ent ? `<a class="btn p" data-gate-link data-gate-title="Browse all 32 courses" href="catalogue.html">Browse all 32 courses →</a>` : `<a class="btn p" href="${location.pathname}#enquire">Book a call</a>`}</div>${again}</div>`;
        $(".qback", st).onclick = pick; };
      pick();
    });
    // quizzes
    $$(".quiz").forEach(initQuiz);
    // mobile CTA after first two sections
    // floater: only after Why MASSIVUE, never while another call to action is on screen, never after an email is given
    const m = $(".mcta"), why = $("#about");
    const ctas = ["#check", "#path", "#free", "#insights", "#enquire", ".final", "footer"].map(x => $(x)).filter(Boolean);
    const gave = () => { try { return ["mv_email", "mv_newsletter", "mv_check"].some(k => localStorage.getItem(k)); } catch (x) { return false; } };
    if (m && why) addEventListener("scroll", () => {
      const past = why.getBoundingClientRect().bottom < innerHeight * .6;
      const busy = ctas.some(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight * .55 && r.bottom > innerHeight * .45; });
      m.classList.toggle("show", past && !busy && !gave());
    }, { passive: true });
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
      <div class="btns" style="justify-content:center"><a class="btn p" data-gate-link data-gate-title="See all ${list.length} matching courses" href="catalogue.html?${q}">See all ${list.length} →</a><button class="btn o" data-again>Retake</button></div></div>`;
  };
  // B2B result: a starting point + CTA
  window.orgResult = a => {
    const score = a.reduce((s, x) => s + (+x), 0), max = 6;
    const lv = score <= 1 ? ["Getting started", "Begin with shared basics: a short workshop and Associate-level courses for one team."] : score <= 3 ? ["Using AI in pockets", "A 10-person pilot on one workflow will turn a few habits into a shared way of working."] : ["Ready to scale", "Role pathways and advisory can take what works in one team to the next."];
    return `<div class="qres pop"><div class="qbar"><i style="width:100%"></i></div><span class="badge">Your result</span><div class="big" style="font-size:1.8rem">${lv[0]}</div><p style="margin-top:10px">${lv[1]}</p>
      <div class="btns" style="justify-content:center"><a class="btn p" href="${location.pathname}#enquire">Get the free readiness check</a><button class="btn o" data-again>Retake</button></div></div>`;
  };
})();
