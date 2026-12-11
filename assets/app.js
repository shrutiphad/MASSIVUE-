const onHome = !/catalogue\.html$/.test(location.pathname);
const H = onHome ? "" : "index.html";
const NAV = [["/academy/universities", "For universities"], ["/academy/enterprises", "For enterprises"], ["#finder", "Find my path"], ["#sample", "Free sample"], ["#why", "Why MASSIVUE"], ["#map", "Curriculum"], ["#christmas", "Christmas"]];
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
let unlocked = false; try { unlocked = localStorage.getItem("mv_unlocked") === "1"; } catch (e) {}
let pending = null;

function shell() {
  const top = document.createElement("div");
  top.innerHTML = `
  <div class="announce">🎄 12 Badges of Christmas, 12–23 Dec · 50% off everything on 25 Dec · 30% off for teams until 31 Dec. <a href="${H}#christmas">See the offers</a></div>
  <header class="nav"><div class="wrap">
    <a class="brand" href="${H}#top"><img src="assets/img/massivue_white.png" alt="MASSIVUE"><span>Academy</span></a>
    <button class="burger" aria-label="Menu" onclick="this.nextElementSibling.classList.toggle('open')">☰</button>
    <ul>${NAV.map(([h, t]) => `<li><a href="${h.startsWith("/") ? h : H + h}">${t}</a></li>`).join("")}
      <li><a class="btn primary sm" href="#" onclick="openTalk('Talk to us');return false">Talk to us</a></li></ul>
  </div></header>`;
  document.body.prepend(...top.children);

  const f = document.createElement("footer");
  f.innerHTML = `<div class="wrap"><div class="cols">
    <div><img src="assets/img/massivue_white.png" alt="MASSIVUE" style="height:40px;width:auto">
      <p class="muted" style="margin-top:16px">Empowering organizations to navigate complex transformations through strategic consulting, AI innovation and sustainable practices.</p>
      <div class="contact"><span>8 Marina View, Asia Square Tower 1, Level 42-01 Suite 42041, Singapore 018960</span><span>+65 6407 1053</span><a href="mailto:hello@massivue.com">hello@massivue.com</a></div>
      <div class="social"><a href="https://www.linkedin.com/company/massivue" target="_blank" rel="noopener" aria-label="LinkedIn">in</a><a href="https://massivue.com" target="_blank" rel="noopener" aria-label="X">X</a><a href="https://massivue.com" target="_blank" rel="noopener" aria-label="YouTube">YT</a><a href="https://massivue.com" target="_blank" rel="noopener" aria-label="Facebook">f</a><a href="https://massivue.com" target="_blank" rel="noopener" aria-label="Instagram">IG</a></div></div>
    <div><h4>What we do</h4><ul><li><a href="https://massivue.com/services/ai-transformation" target="_blank" rel="noopener">AI Transformation</a></li><li><a href="https://massivue.com/services/ai-powered-sustainability" target="_blank" rel="noopener">AI-Powered Sustainability</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Enterprise Transformation</a></li><li><a href="https://massivue.com/services/ai-workforce-transformation" target="_blank" rel="noopener">AI Workforce Transformation</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Digital Operations</a></li></ul></div>
    <div><h4>Frameworks &amp; products</h4><ul><li><a href="https://massivue.com" target="_blank" rel="noopener">Sustainability Hub</a></li><li><a href="https://protum.ai" target="_blank" rel="noopener">Protum™</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">SustainAgility™</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Xcelgreen ESG Platform</a></li></ul></div>
    <div><h4>Resources</h4><ul><li><a href="https://massivue.com/insights" target="_blank" rel="noopener">Insights Hub</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Whitepapers</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Research</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Guides</a></li><li><a href="https://massivue.com/blog/scrum-team-age-of-agents" target="_blank" rel="noopener">Blog</a></li><li><a href="https://massivue.com/case-studies" target="_blank" rel="noopener">Case Studies</a></li><li><a href="https://massivue.com/partners" target="_blank" rel="noopener">Partner Programme</a></li><li><a href="${H}#top">Academy</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Events</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="https://massivue.com/about" target="_blank" rel="noopener">About Us</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">Our People</a></li><li><a href="${H}#faq">FAQs</a></li><li><a href="#" onclick="openTalk('Contact');return false">Contact</a></li></ul></div>
  </div><div class="base"><span>© 2026 MASSIVUE. All rights reserved.</span><span><a href="https://massivue.com/privacy-policy" target="_blank" rel="noopener">Privacy Policy</a><a href="${H}#faq">FAQs</a></span></div></div>`;
  document.body.append(f);

  const m = document.createElement("div");
  m.className = "modal"; m.id = "modal";
  m.addEventListener("click", e => { if (e.target === m) closeModal(); });
  document.body.append(m);
}
function modal(html) { const m = $("#modal"); m.innerHTML = `<div class="box"><button class="x" onclick="closeModal()" aria-label="Close">×</button>${html}</div>`; m.classList.add("open"); }
function closeModal() { $("#modal").classList.remove("open"); }

function findCourse(n) { return COURSES.find(c => c.name === n); }
function findCert(n) { return CERTS.find(c => c.name === n); }
function certsFor(n) { return CERTS.filter(c => c.parts.includes(n)); }
const NEXT = { Associate: "Practitioner", Practitioner: "Specialist", Specialist: "Enterprise" };

// Curriculum gate: email first, then the full curriculum view
function openCurriculum(name) {
  if (!unlocked) {
    pending = name;
    modal(`<span class="eyebrow">Free curriculum access</span><h3>Read the full curriculum</h3>
      <p class="muted" style="margin-top:8px">Enter your email once to unlock every course and certification curriculum on this site. We'll also send you the detailed syllabus PDF for <b style="color:var(--text)">${esc(name)}</b>.</p>
      <form onsubmit="return unlock(this)"><input type="text" placeholder="First name" required><input type="email" placeholder="Work or personal email" required>
      <select required><option value="">I'm looking for…</option><option>Myself</option><option>My team</option><option>My company</option><option>My university or college</option></select>
      <label style="font-size:.85rem;color:var(--muted);display:flex;gap:8px;align-items:flex-start"><input type="checkbox" checked style="margin-top:4px"> Also send me the weekly MASSIVUE briefing (AI and ESG, one idea a week)</label>
      <button class="btn primary">Unlock the curriculum</button></form>`);
    return;
  }
  const c = findCourse(name), k = findCert(name);
  if (c) {
    const cs = certsFor(c.name);
    modal(`<span class="tag a">${c.level}</span><span class="tag">${c.area}</span><h3 style="margin-top:6px">${esc(c.name)}</h3>
      <ul class="cur-list">
        <li><b>Format</b>Self-paced, about ${c.mins} minutes. Video lessons, short checks, and an applied task on your own work.</li>
        <li><b>Topics</b>${c.topics.join(" · ")}</li>
        <li><b>You earn</b>A verified digital badge you can share on LinkedIn.</li>
        <li><b>Counts toward</b>${cs.length ? cs.map(x => esc(x.name)).join("<br>") : "Standalone: a complete credential on its own."}</li>
        ${c.level !== "Standalone" && NEXT[c.level] ? `<li><b>Next level</b>${NEXT[c.level]} in ${c.area}</li>` : ""}
      </ul><p class="muted" style="margin-top:14px;font-size:.9rem">The detailed module-by-module syllabus is on its way to your inbox.</p>
      <div class="row" style="margin-top:16px"><a class="btn primary" href="${c.url}" target="_blank" rel="noopener">Enrol</a></div>`);
  } else if (k) {
    const parts = k.parts.map(findCourse).filter(Boolean), mins = parts.reduce((s, p) => s + p.mins, 0);
    modal(`<span class="tag a">${k.level}</span><span class="tag">${k.area}</span><h3 style="margin-top:6px">${esc(k.name)}</h3>
      <ul class="cur-list">${parts.length ? parts.map((p, i) => `<li><b>Course ${i + 1} · ${esc(p.name)}</b>${p.mins} minutes · ${p.topics.join(" · ")}</li>`).join("") + `<li><b>Capstone</b>Apply what you learned to a real problem from your own work. Reviewed before the certification is awarded.</li>` : `<li><b>Structure</b>${k.level === "Expert" ? "An advanced, standalone certification in natural capital and nature-related finance." : "Course list being finalised. Register interest to hear when it opens."}</li>`}
      ${parts.length ? `<li><b>Total learning time</b>About ${Math.round(mins / 60 * 10) / 10} hours plus the capstone</li>` : ""}</ul>
      <div class="row" style="margin-top:16px"><a class="btn primary" href="${k.url}" target="_blank" rel="noopener">See certification</a></div>`);
  }
}
function unlock(f) { unlocked = true; try { localStorage.setItem("mv_unlocked", "1"); } catch (e) {} openCurriculum(pending); return false; }

function openTalk(title, who) {
  modal(`<span class="eyebrow">${esc(title)}</span><h3>Book a 20-minute call</h3><p class="muted" style="margin-top:8px">We'll map your people to the right levels and send a written recommendation after the call.</p>
  <form onsubmit="this.outerHTML='<p class=&quot;ok&quot; style=&quot;display:block&quot;>Thanks. We will be in touch within one working day.</p>';return false">
  <input type="text" placeholder="Name" required><input type="email" placeholder="Work email" required><input type="text" placeholder="Organisation">
  <select required><option value="">I'm buying for…</option>${["My team (SME)", "My company (enterprise)", "My university or college", "Myself"].map(o => `<option ${who === o ? "selected" : ""}>${o}</option>`).join("")}</select>
  <input type="text" placeholder="Number of learners (approx.)"><button class="btn primary">Request a call</button></form><p class="muted" style="margin-top:12px;font-size:.9rem">Prefer to pick a time now? <a href="https://calendly.com/ahemads-massivue/30min" target="_blank" rel="noopener" style="color:var(--accent);font-weight:700">Book a discovery call ↗</a></p>`);
}
function newsSubmit(f) { f.style.display = "none"; f.parentElement.querySelector(".ok").style.display = "block"; return false; }

function courseCard(c) {
  const cs = certsFor(c.name);
  const lt = c.area === "Standalone" ? `<span class="tag">Standalone</span>` : `<span class="tag a">${c.level}</span>`;
  return `<div class="card course">
    <div>${lt}<span class="tag">${c.area === "Standalone" ? "No certification needed" : c.area}</span></div>
    <h3>${esc(c.name)}</h3>
    <p class="muted" style="font-size:.9rem">${cs.length ? "Counts toward: " + cs.map(x => esc(x.name)).join(" · ") : "A complete credential on its own."}</p>
    <div class="meta"><span>${c.mins} min · verified badge</span><b>${c.level === "Standalone" ? "Standalone" : c.level}</b></div>
    <div class="acts"><button class="btn primary sm" onclick="openCurriculum('${esc(c.name).replace(/'/g, "\\'")}')">View curriculum</button><a class="btn ghost sm" href="${c.url}" target="_blank" rel="noopener">Enrol</a></div>
  </div>`;
}
document.addEventListener("DOMContentLoaded", shell);
