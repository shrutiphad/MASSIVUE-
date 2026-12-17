/* MASSIVUE Academy V7 — interactions */
(function () {
  const $ = (s, r) => (r || document).querySelector(s), $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
  const store = { get(k) { try { return localStorage.getItem(k) } catch (e) { return null } }, set(k, v) { try { localStorage.setItem(k, v) } catch (e) {} } };
  const ROOT = document.body.dataset.root || "";

  /* Nav */
  const nav = $(".nav");
  if (nav) {
    const b = $(".burger", nav);
    b && b.addEventListener("click", () => { nav.classList.toggle("open"); b.setAttribute("aria-expanded", nav.classList.contains("open")); });
    $$(".drawer a", nav).forEach(a => a.addEventListener("click", () => nav.classList.remove("open")));
    const sc = () => nav.classList.toggle("sc", scrollY > 8); sc(); addEventListener("scroll", sc, { passive: true });
  }

  /* Reveal on scroll */
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { rootMargin: "0px 0px -8% 0px" }) : null;
  $$(".rv").forEach(el => io ? io.observe(el) : el.classList.add("in"));

  /* Tabs */
  $$("[data-tabs]").forEach(t => {
    const btns = $$("button", t), panels = $$(t.dataset.tabs);
    btns.forEach((b, i) => b.addEventListener("click", () => {
      btns.forEach(x => { x.classList.toggle("on", x === b); x.setAttribute("aria-selected", x === b); });
      panels.forEach((p, j) => p.classList.toggle("on", j === i));
    }));
  });

  /* Email gate */
  const modal = $("#gate");
  let after = null;
  function openGate(title, cb) {
    if (store.get("mv7_email")) { cb && cb(); return; }
    after = cb || null;
    if (!modal) return cb && cb();
    $("h3", modal).textContent = title || "See every course";
    modal.classList.add("show"); setTimeout(() => $("input", modal).focus(), 60);
  }
  if (modal) {
    const close = () => modal.classList.remove("show");
    $(".mx", modal).addEventListener("click", close);
    modal.addEventListener("click", e => { if (e.target === modal) close(); });
    addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    $("form", modal).addEventListener("submit", e => {
      e.preventDefault(); const v = $("input", modal).value.trim();
      if (!/^\S+@\S+\.\S+$/.test(v)) { $("input", modal).focus(); return; }
      store.set("mv7_email", v); close(); after && after(); after = null;
    });
  }
  $$("[data-gate]").forEach(a => a.addEventListener("click", e => {
    if (store.get("mv7_email")) return; e.preventDefault();
    openGate(a.dataset.gate, () => { location.href = a.href; });
  }));

  /* Newsletter */
  $$("form.nlf").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); const i = $("input", f);
    if (!/^\S+@\S+\.\S+$/.test(i.value.trim())) { i.focus(); return; }
    f.outerHTML = '<p class="ok">Thanks. You are on the list.</p>';
  }));

  /* Certification each course stacks into */
  const CERT = {
    "ai-for-non-tech-professionals": "Certified Associate in AI & Digital Transformation", "ai-in-business-work": "Certified Associate in AI & Digital Transformation",
    "ai-change-management-upskilling-reskilling": "Certified Associate in AI & Digital Transformation", "ai-enabled-innovation-green-skills": "Certified Associate in AI & Digital Transformation",
    "generative-ai-prompt-engineering": "Certified Practitioner in AI & Digital Transformation", "building-ai-projects-real-world-ai-solutions": "Certified Practitioner in AI & Digital Transformation",
    "ai-business-consulting": "Certified Practitioner in AI & Digital Transformation", "ai-project-management": "Certified Practitioner in AI & Digital Transformation",
    "ai-powered-program-delivery-management": "Certified AI HR Specialist", "applied-ai-hr-talent-management": "Certified AI HR Specialist",
    "ai-powered-banking-operations": "Certified AI Banking Specialist", "ai-powered-financial-advisory": "Certified AI Finance Specialist",
    "ai-powered-service-professionals-financial-services": "Certified AI Finance Specialist", "ai-for-business-executives-aibe": "Certified Enterprise Leader in AI & Digital Transformation",
    "digital-strategy-for-ai-business-success": "Certified Enterprise Leader in AI & Digital Transformation", "digital-transformation-lead": "Certified Enterprise Leader in AI & Digital Transformation",
    "esg-sustainability-fundamentals": "Certified Associate in Sustainability & Green Finance", "green-finance-fundamentals": "Certified Associate in Sustainability & Green Finance",
    "ai-driven-sustainability-esg": "Certified Associate in Sustainability & Green Finance", "ghg-carbon-management-professional": "Certified Practitioner in Sustainability & Green Finance",
    "sustainability-insurance-reinsurance": "Certified Practitioner in Sustainability & Green Finance", "sustainable-investment-in-practice": "Certified Practitioner in Sustainability & Green Finance",
    "certified-esg-risk-professional": "Certified ESG Risk Specialist", "certified-ai-powered-net-zero-consultant": "Certified Net Zero Specialist",
    "systems-thinking-circular-product-design": "Certified Net Zero Specialist", "net-zero-maritime-operations": "Certified Maritime Net Zero Specialist",
    "sustainable-lending-instruments-structuring": "Certified Sustainable Finance Specialist"
  };
  const pickHTML = (p, i, cs) => `<a class="pick" style="animation-delay:${i * 0.12}s" href="${p.c.url}" target="_blank" rel="noopener">
      <div class="pt"><b>${esc(p.c.n)}</b><span class="lv">${esc(p.c.l)}</span></div>
      <p>${esc(MV.why(p, cs))} ${esc(p.c.d)}</p>
      <div class="meta">About ${p.c.m} min · self-paced${CERT[p.c.s] ? " · counts toward " + esc(CERT[p.c.s]) : ""}</div></a>`;

  /* Team planner content (enterprise) */
  const FN = {
    ops: { name: "operations", work: "reports, documents and repeat tasks", measure: "time per task, before and after", c: ["ai-in-business-work", "generative-ai-prompt-engineering"] },
    sales: { name: "sales", work: "account research, call prep and proposal drafts", measure: "prep time per account", c: ["generative-ai-prompt-engineering", "ai-in-business-work"] },
    marketing: { name: "marketing", work: "content drafts and campaign variants", measure: "time per piece", c: ["generative-ai-prompt-engineering", "ai-in-business-work"] },
    hr: { name: "HR", work: "screening, onboarding and people questions", measure: "time per hire step and response time", c: ["applied-ai-hr-talent-management", "ai-change-management-upskilling-reskilling"] },
    finance: { name: "finance", work: "analysis, reporting and business cases", measure: "time per report and rework", c: ["total-economic-impact-of-ai", "ai-in-business-work"] },
    bank: { name: "banking operations", work: "KYC checks, alert triage and case notes", measure: "time per case, with human review", c: ["ai-powered-banking-operations", "ai-powered-service-professionals-financial-services"] },
    insurance: { name: "insurance", work: "underwriting notes, claims summaries and customer replies", measure: "time per case and quality checks", c: ["ai-powered-service-professionals-financial-services", "sustainability-insurance-reinsurance"] },
    service: { name: "customer service", work: "replies, case summaries and knowledge look-ups", measure: "handling time and quality checks", c: ["ai-powered-service-professionals-financial-services", "generative-ai-prompt-engineering"] },
    project: { name: "delivery and PMO", work: "status reports, risk logs and stakeholder updates", measure: "reporting time and early risk flags", c: ["ai-powered-program-delivery-management", "ai-project-management"] },
    exec: { name: "leadership", work: "AI priorities, governance and business cases", measure: "decisions taken and use cases approved", c: ["ai-for-business-executives-aibe", "digital-strategy-for-ai-business-success"] },
    esg: { name: "sustainability", work: "ESG data, emissions tracking and reporting", measure: "reporting effort per cycle", c: ["ai-driven-sustainability-esg", "ghg-carbon-management-professional"] }
  };
  const byS = s => MV.C.find(c => c.s === s);

  /* University track content */
  const DEPT = [
    { k: ["computer", "cse", "it", "information technology", "software", "mca", "bca", "data science", "ai", "ml", "artificial intelligence"], name: "computing", c: ["generative-ai-prompt-engineering", "building-ai-projects-real-world-ai-solutions", "ai-project-management"] },
    { k: ["engineering", "mechanical", "civil", "chemical", "electrical", "electronics", "production", "b.tech", "btech", "m.tech", "polytechnic"], name: "engineering", c: ["generative-ai-prompt-engineering", "ai-enabled-innovation-green-skills", "systems-thinking-circular-product-design"] },
    { k: ["commerce", "b.com", "bcom", "m.com", "account", "finance", "banking", "economics", "cfa", "ca"], name: "commerce and finance", c: ["ai-in-business-work", "green-finance-fundamentals", "total-economic-impact-of-ai"] },
    { k: ["mba", "bba", "management", "business", "pgdm", "marketing", "hr"], name: "management", c: ["ai-in-business-work", "ai-business-consulting", "ai-for-business-executives-aibe"] },
    { k: ["maritime", "shipping", "nautical", "marine"], name: "maritime", c: ["net-zero-maritime-operations", "ai-for-non-tech-professionals", "esg-sustainability-fundamentals"] },
    { k: ["environment", "science", "chemistry", "biology", "physics", "energy", "sustainab", "esg", "climate", "agriculture"], name: "science and sustainability", c: ["esg-sustainability-fundamentals", "ai-driven-sustainability-esg", "ai-enabled-innovation-green-skills"] },
    { k: ["arts", "humanities", "law", "media", "design", "education", "b.ed", "language", "social", "journalism"], name: "arts, law and humanities", c: ["ai-for-non-tech-professionals", "ai-in-business-work", "generative-ai-prompt-engineering"] }
  ];

  function runFinder(f, q) {
    const mode = f.dataset.mode || "learner", out = $(".fres", f);
    q = (q || "").trim(); if (!q) { $("textarea", f).focus(); return; }
    out.classList.add("show");
    out.innerHTML = '<div class="think"><span class="dots"><i></i><i></i><i></i></span> Reading what you wrote…</div>';
    const ql = " " + q.toLowerCase() + " ";
    setTimeout(() => {
      if (mode === "team") {
        const cs = MV.concepts(q);
        const key = ["bank", "insurance", "hr", "sales", "marketing", "finance", "service", "project", "esg", "exec", "ops"].find(k => cs.includes(k)) || "ops";
        const fn = FN[key];
        const nm = (q.match(/\b(\d{1,5})\b/) || [])[1];
        const tool = (ql.match(/copilot|chatgpt|claude|gemini|bedrock|openai/) || [])[0];
        const toolTxt = tool ? tool.replace(/^\w/, c => c.toUpperCase()).replace("Chatgpt", "ChatGPT").replace("Openai", "OpenAI") : "the tools you already use";
        out.innerHTML = `<p class="fsay">Here is a first pilot for your <b>${esc(fn.name)}</b> team${nm ? ` of ${esc(nm)}` : ""}:</p>
          <div class="pick" style="animation-delay:0s"><div class="pt"><b>Start with 10 people and one workflow</b><span class="lv">Pilot</span></div><p>Pick one job they do every week: ${esc(fn.work)}. We train them on ${esc(toolTxt)}.</p></div>
          <div class="pick" style="animation-delay:.12s"><div class="pt"><b>Measure it before and after</b><span class="lv">Measure</span></div><p>We track ${esc(fn.measure)}, with your team, during the pilot.</p></div>
          <div class="pick" style="animation-delay:.24s"><div class="pt"><b>Courses that fit</b><span class="lv">Courses</span></div><p>${fn.c.map(s => esc(byS(s).n)).join(" · ")}</p></div>
          <div class="fmore"><span>Expand to more seats only if it works.</span><a class="btn p" href="${f.dataset.call}" target="_blank" rel="noopener">Plan this pilot with us <span class="ar">→</span></a></div>`;
      } else if (mode === "dept") {
        const d = DEPT.find(x => x.k.some(k => MV.has(q, k))) || DEPT[6];
        const fac = /faculty|teacher|professor|staff|lecturer/.test(ql), stu = /student|batch|cohort|final year|placement/.test(ql);
        out.innerHTML = `<p class="fsay">A starting track for <b>${esc(d.name)}</b>${fac && !stu ? " faculty" : stu && !fac ? " students" : ""}:</p>
          ${d.c.map((s, i) => pickHTML({ c: byS(s), hit: [] }, i, [])).join("")}
          <div class="fmore"><span>${fac && !stu ? "For faculty we usually start with a short masterclass series in one department." : "Students earn a verified badge for each course by finishing a reviewed project."}</span><a class="btn p" href="${f.dataset.call}" target="_blank" rel="noopener">Discuss this track <span class="ar">→</span></a></div>`;
      } else {
        const r = MV.recommend(q, 3);
        const heard = r.concepts.filter(k => MV.LABEL[k]).slice(0, 3).map(k => MV.LABEL[k]);
        out.innerHTML = `<p class="fsay">${heard.length ? "Based on <b>" + esc(heard.join(", ")) + "</b>, start here:" : "Here is a good place to start:"}</p>
          ${r.picks.map((p, i) => pickHTML(p, i, r.concepts)).join("")}
          <div class="fmore"><span>${r.all.length > 3 ? r.all.length - 3 + " more courses match." : "Each course earns a verified badge."}</span>
          <a class="btn o" data-gate="See every course that matches" href="${ROOT}catalogue.html?q=${encodeURIComponent(q)}">See all matches <span class="ar">→</span></a></div>`;
        const g = $("[data-gate]", out);
        g && g.addEventListener("click", e => { if (store.get("mv7_email")) return; e.preventDefault(); openGate(g.dataset.gate, () => { location.href = g.href; }); });
      }
    }, 650);
  }
  $$(".finder").forEach(f => {
    const ta = $("textarea", f), form = $("form", f);
    form.addEventListener("submit", e => { e.preventDefault(); runFinder(f, ta.value); });
    ta.addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); runFinder(f, ta.value); } });
    $$(".chip", f).forEach(c => c.addEventListener("click", () => { $$(".chip", f).forEach(x => x.classList.toggle("on", x === c)); ta.value = c.dataset.q; runFinder(f, c.dataset.q); }));
    /* rotating placeholder */
    const ph = (f.dataset.ph || "").split("|").filter(Boolean);
    if (ph.length && !matchMedia("(prefers-reduced-motion:reduce)").matches) {
      let i = 0, j = 0, del = false;
      const tick = () => {
        if (document.activeElement === ta || ta.value) { setTimeout(tick, 900); return; }
        const s = ph[i];
        ta.setAttribute("placeholder", s.slice(0, j));
        if (!del && j < s.length) { j++; setTimeout(tick, 45); }
        else if (!del) { del = true; setTimeout(tick, 1800); }
        else if (j > 0) { j -= 2; if (j < 0) j = 0; setTimeout(tick, 18); }
        else { del = false; i = (i + 1) % ph.length; setTimeout(tick, 300); }
      };
      setTimeout(tick, 700);
    }
  });

  /* University doors */
  $$(".udoor").forEach(d => d.addEventListener("click", () => {
    $$(".udoor").forEach(x => { x.classList.toggle("on", x === d); x.setAttribute("aria-expanded", x === d); });
    $$(".uoffer").forEach(p => p.classList.toggle("on", p.id === d.dataset.t));
    const t = $("#offers"); t && t.scrollIntoView({ behavior: "smooth", block: "start" });
  }));

  /* Catalogue */
  const list = $("#clist");
  if (list) {
    const FREE = 4;
    let area = "all", level = "all", q = new URLSearchParams(location.search).get("q") || "";
    const qi = $("#cq"); if (qi) qi.value = q;
    function draw() {
      let items = MV.C.slice();
      if (area !== "all") items = items.filter(c => c.a === area);
      if (level !== "all") items = items.filter(c => c.l === level);
      let note = "";
      if (q.trim()) {
        const r = MV.recommend(q, 99), order = r.all.filter(x => x.s > 0).map(x => x.c);
        if (order.length) { const top = order.filter(c => items.includes(c)); items = top.concat(items.filter(c => !top.includes(c))); note = `Best matches for “${esc(q)}” first.`; }
      }
      $("#cnote").innerHTML = (note ? note + " " : "") + `${items.length} course${items.length === 1 ? "" : "s"}.`;
      const unlocked = !!store.get("mv7_email");
      const inner = c => `<span class="lv">${esc(c.l)}</span><b>${esc(c.n)}</b><p>${esc(c.d)}</p><small>${esc(c.a === MV.SA ? "Standalone course" : c.a)} · about ${c.m} min</small>`;
      const open = unlocked ? items : items.slice(0, FREE), shut = unlocked ? [] : items.slice(FREE);
      list.innerHTML = open.map(c => `<a class="cc" href="${c.url}" target="_blank" rel="noopener">${inner(c)}</a>`).join("") +
        shut.slice(0, 3).map(c => `<div class="cc lockc" aria-hidden="true">${inner(c)}</div>`).join("");
      const gb = $("#gatebar");
      gb.style.display = shut.length ? "block" : "none";
      if (shut.length) $("#gatecount").textContent = shut.length;
    }
    $$("[data-area]").forEach(b => b.addEventListener("click", () => { area = b.dataset.area; $$("[data-area]").forEach(x => x.classList.toggle("on", x === b)); draw(); }));
    $$("[data-level]").forEach(b => b.addEventListener("click", () => { level = b.dataset.level; $$("[data-level]").forEach(x => x.classList.toggle("on", x === b)); draw(); }));
    const cf = $("#cform"); cf && cf.addEventListener("submit", e => { e.preventDefault(); q = qi.value; draw(); });
    $("#unlock") && $("#unlock").addEventListener("click", () => openGate("See all 32 courses", draw));
    draw();
  }
})();
