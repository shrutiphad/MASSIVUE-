// MASSIVUE Academy v4 interactions
// ── LEAD_WEBHOOK: paste the CRM / n8n / HubSpot webhook URL here (Ahemad). Until then leads fall back to email + this browser.
const LEAD_WEBHOOK = "";
(() => {
  const CAL = "https://calendly.com/ahemads-massivue/30min";
  const M = "https://massivue.com";
  const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
  const PAGE = document.body.dataset.page || "home";

  // ── attribution: keep first-touch UTMs + referrer
  const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign", "utm_content", "utm_term"];
  const utm = (() => {
    let saved = {}; try { saved = JSON.parse(localStorage.getItem("mv_utm") || "{}"); } catch (x) {}
    const p = new URLSearchParams(location.search); const fresh = {};
    UTM_KEYS.forEach(k => { if (p.get(k)) fresh[k] = p.get(k); });
    if (Object.keys(fresh).length && !saved.utm_source) { saved = { ...fresh, referrer: document.referrer || "", landing: location.pathname }; try { localStorage.setItem("mv_utm", JSON.stringify(saved)); } catch (x) {} }
    if (!saved.referrer && document.referrer && !document.referrer.includes(location.host)) saved.referrer = document.referrer;
    return saved;
  })();
  const track = (name, data = {}) => { try { window.va && window.va("event", { name, data: { page: PAGE, ...data } }); } catch (x) {} };
  const remember = (k, v) => { try { localStorage.setItem(k, typeof v === "string" ? v : JSON.stringify(v)); } catch (x) {} };
  // send a lead: webhook when set, else keep locally. Resolves "sent" | "local" | "error"
  const lead = async (type, fields) => {
    const payload = { type, page: PAGE, url: location.href, ts: new Date().toISOString(), ...utm, ...fields };
    remember("mv_" + type, payload);
    track(type + "_submit", { source: fields.source || type });
    if (!LEAD_WEBHOOK) return "local";
    try { const r = await fetch(LEAD_WEBHOOK, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) }); return r.ok ? "sent" : "error"; } catch (x) { return "error"; }
  };
  const calUrl = (aud) => {
    const u = new URL(CAL); const p = u.searchParams;
    UTM_KEYS.forEach(k => utm[k] && p.set(k, utm[k]));
    if (!utm.utm_source) { p.set("utm_source", "academy-site"); p.set("utm_medium", "website"); }
    p.set("utm_content", aud || PAGE);
    try { const e = localStorage.getItem("mv_email_addr"); if (e) p.set("email", e); } catch (x) {}
    return u.toString();
  };

  document.addEventListener("DOMContentLoaded", () => {
    // nav
    const menu = $(".menu");
    $(".burger")?.addEventListener("click", () => menu.classList.toggle("show"));
    $$(".menu>li>button").forEach(b => b.addEventListener("click", e => { const li = b.parentElement; const was = li.classList.contains("open"); $$(".menu>li").forEach(x => x.classList.remove("open")); if (!was) li.classList.add("open"); e.stopPropagation(); }));
    document.addEventListener("click", e => { if (!e.target.closest(".menu")) $$(".menu>li").forEach(x => x.classList.remove("open")); });
    $$(".menu a").forEach(a => a.addEventListener("click", () => menu.classList.remove("show")));
    // logos marquee: second copy hidden from screen readers
    $$(".mq .tr").forEach(t => { const c = t.innerHTML; t.insertAdjacentHTML("beforeend", `<span class="dup" aria-hidden="true" style="display:contents">${c}</span>`); });
    // Calendly links carry source + audience
    $$('a[href*="calendly.com"]').forEach(a => { a.href = calUrl(a.dataset.aud); a.addEventListener("click", () => track("book_call_click", { aud: a.dataset.aud || PAGE })); });
    // simple click events
    document.addEventListener("click", e => { const a = e.target.closest("[data-ev]"); if (a) track(a.dataset.ev); });
    // reveal
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("vis"); io.unobserve(e.target); } }), { threshold: .12 });
    $$(".rv").forEach(x => io.observe(x));
    // level tabs
    $$(".levels").forEach(L => { const b = $$(".lvtabs button", L), d = $$(".lvd", L), xp = $(".xp i", L); b.forEach((x, i) => x.addEventListener("click", () => { b.forEach(y => y.classList.remove("on")); x.classList.add("on"); d.forEach((y, j) => y.hidden = j !== i); xp.style.width = (i + 1) * 25 + "%"; })); });
    // counters: final value is in the HTML; animate only from 70% so a slow load never shows 0
    $$("[data-count]").forEach(el => { const end = +el.dataset.count, suf = el.dataset.suffix || ""; if (!end || matchMedia("(prefers-reduced-motion: reduce)").matches) return; const o = new IntersectionObserver(e => { if (!e[0].isIntersecting) return; o.disconnect(); let t0; const st = t => { t0 ??= t; const k = Math.min(1, (t - t0) / 700); el.textContent = Math.round(end * (.7 + .3 * k)).toLocaleString("en-US") + suf; if (k < 1) requestAnimationFrame(st); }; requestAnimationFrame(st); }, { threshold: .6 }); o.observe(el); });
    // steps light up in turn
    $$(".steps").forEach(st => { const c = $$(".card", st); let k = 0, t; const o = new IntersectionObserver(e => { if (e[0].isIntersecting && !t) { t = setInterval(() => { c.forEach(x => x.classList.remove("lit")); c[k % c.length].classList.add("lit"); k++; }, 1100); } }, { threshold: .4 }); o.observe(st); });

    // program pop-up (home)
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
        md.hidden = false; document.body.classList.add("noscroll"); track("program_open", { area });
      };
      const close = () => { md.hidden = true; document.body.classList.remove("noscroll"); };
      $$(".pcard").forEach(b => b.addEventListener("click", () => open(b)));
      md.addEventListener("click", e => { if (e.target === md || e.target.closest(".mx") || e.target.closest("[data-close]")) close(); });
      addEventListener("keydown", e => { if (e.key === "Escape") close(); });
      const h = location.hash.match(/^#prog-(\d)$/); if (h) setTimeout(() => open($("#prog-" + h[1])), 300);
      addEventListener("hashchange", () => { const m = location.hash.match(/^#prog-(\d)$/); if (m) open($("#prog-" + m[1])); });
    }

    // email gate: free cards, catalogue, assessment, scorecard, session plan
    const gm = $("#gmodal"); let dest = null;
    const go = d => {
      if (!d) return;
      if (d.interest) presetForm({ Interest: d.interest });
      if (d.blank) window.open(d.href, "_blank", "noopener"); else location.href = d.href;
    };
    if (gm) {
      const close = () => { gm.hidden = true; document.body.classList.remove("noscroll"); };
      document.addEventListener("click", e => {
        const a = e.target.closest("[data-gate] a, a[data-gate-link]"); if (!a) return;
        e.preventDefault(); dest = { href: a.getAttribute("href"), blank: a.target === "_blank", interest: a.dataset.interest };
        const known = (() => { try { return localStorage.getItem("mv_email_addr"); } catch (x) { return null; } })();
        if (known) { go(dest); return; }   // asked once only
        const pm = $("#pmodal"); if (pm) pm.hidden = true;
        $("#gtitle", gm).textContent = a.dataset.gateTitle || a.querySelector("h3")?.textContent || "Continue";
        gm.hidden = false; document.body.classList.add("noscroll"); setTimeout(() => $("input", gm).focus(), 50);
        track("gate_open", { item: $("#gtitle", gm).textContent });
      });
      gm.addEventListener("click", e => { if (e.target === gm || e.target.closest(".mx")) close(); });
      addEventListener("keydown", e => { if (e.key === "Escape" && !gm.hidden) close(); });
      $("#gform", gm).addEventListener("submit", async e => {
        e.preventDefault(); const email = $("input", gm).value.trim(); remember("mv_email_addr", email);
        await lead("gate", { email, source: $("#gtitle", gm).textContent });
        close(); go(dest);
      });
    }

    // newsletter
    $$("form.nl").forEach(f => f.addEventListener("submit", async e => {
      e.preventDefault(); const email = $("input", f).value.trim(); remember("mv_email_addr", email);
      const r = await lead("newsletter", { email, source: f.dataset.source });
      const box = f.parentElement; f.hidden = r === "error" ? false : true;
      $(".nlok", box).hidden = r === "error"; $(".nlerr", box).hidden = r !== "error";
    }));

    // enquiry form: webhook when set (success only on 2xx), else email app with an honest message
    function presetForm(vals) {
      const f = $("form.enquiry"); if (!f) return;
      Object.entries(vals).forEach(([k, v]) => { const el = f.querySelector(`[name="${k}"]`); if (!el) return;
        if (el.tagName === "SELECT") { if (![...el.options].some(o => o.value === v)) el.add(new Option(v, v)); } el.value = v; });
    }
    window.__presetForm = presetForm;
    $$("form.enquiry").forEach(f => {
      const fill = () => { const set = (n, v) => { const el = f.querySelector(`[name="${n}"]`); if (el && !el.value) el.value = v || ""; };
        set("page", location.pathname); set("referrer", utm.referrer || document.referrer); UTM_KEYS.forEach(k => set(k, utm[k])); };
      fill();
      f.addEventListener("submit", async e => {
        e.preventDefault(); fill();
        const bad = $$("[required]", f).find(i => !i.value.trim() || (i.type === "email" && !/^\S+@\S+\.\S+$/.test(i.value)));
        if (bad) { bad.focus(); bad.classList.add("err"); return; }
        const data = Object.fromEntries($$("[name]", f).map(i => [i.name, i.value]));
        remember("mv_email_addr", data.Email);
        const btn = $("button", f); btn.disabled = true; btn.textContent = "Sending…";
        const r = await lead("enquiry", { ...data, source: f.dataset.subject });
        btn.disabled = false; btn.textContent = "Send enquiry";
        if (r === "sent") { $(".ok", f).hidden = false; $(".mailfb", f).hidden = true; track("enquire_success"); return; }
        const body = Object.entries(data).filter(([k, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n");
        location.href = `mailto:hello@massivue.com?subject=${encodeURIComponent(f.dataset.subject + " · " + (data.Organisation || ""))}&body=${encodeURIComponent(body)}`;
        $(".mailfb", f).hidden = false; $(".ok", f).hidden = true;
      });
      $$("[required]", f).forEach(i => i.addEventListener("input", () => i.classList.remove("err")));
    });

    // team / department check → plan CTA first, courses second
    const REC = {
      Operations: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["AI Project Management", "courses/ai-project-management", "Micro-credential"], ["Certified Practitioner in AI & Digital Transformation", "certifications/certified-practitioner-ai-digital-transformation", "Certification"]],
      Sales: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["AI Business Strategy Canvas", "courses/ai-business-strategy-canvas", "Micro-credential"]],
      Marketing: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["Certified Practitioner in AI & Digital Transformation", "certifications/certified-practitioner-ai-digital-transformation", "Certification"]],
      HR: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["Applied AI HR Talent Management", "courses/applied-ai-hr-talent-management", "Micro-credential"], ["Certified AI HR Specialist", "certifications/certified-ai-hr-specialist", "Certification"]],
      Finance: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["AI-Powered Financial Advisory", "courses/ai-powered-financial-advisory", "Micro-credential"], ["Certified AI Finance Specialist", "certifications/certified-ai-finance-specialist", "Certification"]],
      Faculty: [["AI for Non-Tech Professionals", "courses/ai-for-non-tech-professionals", "Micro-credential"], ["Generative AI & Prompt Engineering", "courses/generative-ai-prompt-engineering", "Micro-credential"], ["ESG & Sustainability Fundamentals", "courses/esg-sustainability-fundamentals", "Micro-credential"]],
      Students: [["AI in Business & Work", "courses/ai-in-business-work", "Micro-credential"], ["Green Finance Fundamentals", "courses/green-finance-fundamentals", "Micro-credential"], ["Certified Associate in AI & Digital Transformation", "certifications/certified-associate-ai-digital-transformation", "Certification"]],
      Leadership: [["AI for Business Executives (AIBE)", "courses/ai-for-business-executives-aibe", "Micro-credential"], ["Digital Strategy for AI Business Success", "courses/digital-strategy-for-ai-business-success", "Micro-credential"], ["Certified Enterprise Leader in AI & Digital Transformation", "certifications/certified-enterprise-leader-ai-digital-transformation", "Certification"]]
    };
    $$(".tc").forEach(T => {
      const C = JSON.parse($("script[type='application/json']", T).textContent), st = $(".tcstage", T), steps = $$(".tcsteps li", T);
      let g = null, q = 0, sc = 0, ans = [];
      const mark = n => steps.forEach((li, i) => { li.classList.toggle("on", i <= n); li.classList.toggle("done", i < n); });
      const pick = () => { mark(0); st.innerHTML = `<div class="pop"><h3>${C.pick}</h3><div class="tcg">${C.groups.map((x, i) => `<button data-i="${i}"><b>${x[0]}</b><small>${x[1]}</small><i>→</i></button>`).join("")}</div></div>`;
        $$(".tcg button", st).forEach(b => b.onclick = () => { g = C.groups[+b.dataset.i]; q = 0; sc = 0; ans = []; track("check_start", { group: g[0] }); ask(); }); };
      const ask = () => { mark(1); const [qq, opts] = C.questions[q];
        st.innerHTML = `<div class="pop"><div class="tchead"><span class="tcchip">${g[0]}</span><span>Question ${q + 1} of ${C.questions.length}</span></div><div class="qbar"><i style="width:${q / C.questions.length * 100}%"></i></div><h3>${qq}</h3><div class="opts">${opts.map((o, i) => `<button data-i="${i}">${o}</button>`).join("")}</div><button class="qback">← ${q ? "Back" : "Change " + C.noun}</button></div>`;
        $$(".opts button", st).forEach(b => b.onclick = () => { sc += +b.dataset.i; ans[q] = opts[+b.dataset.i]; q++; q < C.questions.length ? ask() : done(); });
        $(".qback", st).onclick = () => { if (q) { q--; sc = ans.slice(0, q).reduce((s, a, i) => s + C.questions[i][1].indexOf(a), 0); ask(); } else pick(); }; };
      const done = () => { mark(2);
        const lv = sc <= 1 ? "Getting started" : sc <= 3 ? "Using AI in pockets" : "Ready to scale";
        const r = REC[g[0]] || REC.Operations, pickR = sc <= 1 ? [r[0], r[1]] : [r[1], r[2]];
        const ent = C.kind === "ent";
        track("check_complete", { group: g[0], level: lv }); remember("mv_check", { group: g[0], level: lv });
        st.innerHTML = `<div class="pop tcres"><div class="tchead"><span class="tcchip">${g[0]}</span><span>${lv}</span></div>
          <h3>${ent ? "Next step: a 10-person pilot for " + g[0] : "Next step: a plan for one department"}</h3>
          <p>${ent ? "We'll pick one workflow with you, measure it, train, and measure again." : "We'll agree the subject, faculty time and what to review at 30 and 60 days."}</p>
          <div class="tcbtns"><a class="btn p" data-ev="check_plan_click" href="#enquire" data-plan>${C.plan}</a></div>
          <h4 class="tch4">${ent ? "Courses this team would take" : "Courses this group would take"}</h4>
          <div class="tcrec">${pickR.map(c => `<a href="${M}/${c[1]}" target="_blank" rel="noopener"><small>${c[2]}</small><b>${c[0]}</b><i>↗</i></a>`).join("")}</div>
          <p class="tcmore"><a data-gate-link data-gate-title="Browse all 32 courses" href="catalogue.html">Browse all 32 courses</a> · <a data-gate-link data-gate-title="AI maturity assessment" href="${M}/assessment" target="_blank" rel="noopener">AI maturity assessment (15 questions) ↗</a></p>
          <button class="qback">↺ Start again</button></div>`;
        $("[data-plan]", st).onclick = e => { e.preventDefault();
          presetForm({ Interest: C.interest, [ent ? "Team" : "Group"]: g[0], "Check result": `${g[0]} · ${lv} · ${ans.join(" / ")}` });
          const f = $("#enquire"); f.scrollIntoView({ behavior: "smooth", block: "start" }); setTimeout(() => $("form.enquiry [name=Name]")?.focus({ preventScroll: true }), 600); };
        $(".qback", st).onclick = pick; };
      pick();
    });

    // quizzes (Find my path)
    $$(".quiz").forEach(initQuiz);

    // floater: only after Why MASSIVUE; hidden while another call to action is mid-screen; never after an email is given
    const m = $(".mcta"), why = $("#about");
    const ctas = ["#check", "#path", "#free", "#insights", "#enquire", ".final", "footer", "#pilot"].map(x => $(x)).filter(Boolean);
    const gave = () => { try { return !!localStorage.getItem("mv_email_addr"); } catch (x) { return false; } };
    if (m && why) addEventListener("scroll", () => {
      const past = why.getBoundingClientRect().bottom < innerHeight * .6;
      const busy = ctas.some(el => { const r = el.getBoundingClientRect(); return r.top < innerHeight * .55 && r.bottom > innerHeight * .45; });
      m.classList.toggle("show", past && !busy && !gave());
    }, { passive: true });

    // catalogue page
    if ($("#catGrid") && typeof COURSES !== "undefined") {
      const p = new URLSearchParams(location.search); const f = { area: p.get("area") || "", level: p.get("level") || "", type: "c", role: p.get("role") || "" };
      const setOn = (id, v) => $$(`#${id} button`).forEach(b => b.classList.toggle("on", b.dataset.v === v));
      const draw = () => {
        const src = f.type === "c" ? COURSES : (typeof CERTS !== "undefined" ? CERTS : []);
        let list = src.filter(c => (!f.area || c.area === f.area) && (!f.level || c.level === f.level));
        if (f.role && f.type === "c") { const r = list.filter(c => (c.roles || []).includes(f.role)); if (r.length) list = r; }
        $("#catCount").textContent = `${list.length} ${f.type === "c" ? "courses" : "certifications"}${f.role ? " matched to your answers" : ""}`;
        $("#catGrid").innerHTML = list.map(c => `<a class="catc" href="${c.url}" target="_blank" rel="noopener"><small>${c.area === "Standalone" ? "Product & Strategy" : c.area}</small><b>${c.name}</b><span>${c.level || ""}${c.mins ? " · " + c.mins + " min" : ""}</span><i>View ↗</i></a>`).join("") || `<p class="sub">Nothing matches. Try another filter.</p>`;
      };
      [["fArea", "area"], ["fLevel", "level"], ["fType", "type"]].forEach(([id, k]) => { setOn(id, f[k]); $$(`#${id} button`).forEach(b => b.onclick = () => { f[k] = b.dataset.v; if (k !== "type") f.role = ""; setOn(id, f[k]); draw(); }); });
      draw();
    }
  });

  function initQuiz(Q) {
    const cfg = JSON.parse($("script[type='application/json']", Q).textContent);
    const stage = $(".qstage", Q); let step = -1, ans = [];
    const draw = () => {
      if (step === -1) { stage.innerHTML = `<div class="qstart pop"><h3>${cfg.title}</h3><p>${cfg.intro}</p><button class="btn p" data-go>Start · ${cfg.questions.length} questions</button></div>`; $("[data-go]", stage).onclick = () => { step = 0; track("path_start"); draw(); }; return; }
      if (step === 1 && ans[0] === "buyer") { // buyer route
        stage.innerHTML = `<div class="qres pop"><span class="badge">Choosing for others</span><h3 style="margin-top:12px">Where should we take you?</h3><div class="list"><a href="/academy/enterprises">For a team or company<span>Enterprises →</span></a><a href="/academy/universities">For a department or campus<span>Universities →</span></a></div><button class="btn o" data-again>Back</button></div>`;
        $("[data-again]", stage).onclick = () => { step = 0; ans = []; draw(); }; return;
      }
      if (step < cfg.questions.length) {
        const q = cfg.questions[step];
        stage.innerHTML = `<div class="pop"><div class="qbar"><i style="width:${(step / cfg.questions.length) * 100}%"></i></div><span class="qstep">Question ${step + 1} of ${cfg.questions.length}</span><h3>${q.q}</h3><div class="opts">${q.o.map((o, i) => `<button data-i="${i}">${o[0]}</button>`).join("")}</div>${step ? '<button class="qback">← Back</button>' : ""}</div>`;
        $$(".opts button", stage).forEach(b => b.onclick = () => { ans[step] = q.o[+b.dataset.i][1]; step++; draw(); });
        const bk = $(".qback", stage); if (bk) bk.onclick = () => { step--; draw(); };
        return;
      }
      track("path_complete"); stage.innerHTML = window[cfg.result](ans);
      $("[data-again]", stage).onclick = () => { step = 0; ans = []; draw(); };
    };
    draw();
  }
  window.pathResult = a => {
    const [role, area, level] = a;
    const pool = COURSES.filter(c => c.area !== "Standalone" || area === "any");
    let list = pool.filter(c => (area === "any" || c.area === area) && c.level === level && c.roles.includes(role));
    if (list.length < 3) list = pool.filter(c => (area === "any" || c.area === area) && c.level === level);
    if (list.length < 3) list = pool.filter(c => (area === "any" || c.area === area) && c.roles.includes(role));
    if (list.length < 3) list = pool.filter(c => area === "any" || c.area === area);
    const q = new URLSearchParams(); if (area !== "any") q.set("area", area); q.set("level", level); q.set("role", role);
    return `<div class="qres pop"><div class="qbar"><i style="width:100%"></i></div><span class="badge">Your starting level: ${level}</span><div class="big">${list.length}</div><p>courses match your answers. Start with one of these:</p>
      <div class="list">${list.slice(0, 3).map(c => `<a href="${c.url}" target="_blank" rel="noopener">${c.name}<span>${c.level} · ${c.mins} min ↗</span></a>`).join("")}</div>
      <div class="btns" style="justify-content:center"><a class="btn p" data-gate-link data-gate-title="See all ${list.length} matching courses" href="catalogue.html?${q}">See all ${list.length} →</a><button class="btn o" data-again>Retake</button></div></div>`;
  };
})();
