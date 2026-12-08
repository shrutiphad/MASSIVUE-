const NAV = [
  ["catalogue.html", "Courses"],
  ["certifications.html", "Certifications"],
  ["for-teams.html", "For teams"],
  ["for-enterprise.html", "For enterprise"],
  ["for-universities.html", "For universities"],
  ["why-massivue.html", "Why MASSIVUE"],
  ["pricing.html", "Pricing"],
];
const here = location.pathname.split("/").pop() || "index.html";
const $ = (s, el = document) => el.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function shell() {
  const top = document.createElement("div");
  top.innerHTML = `
  <div class="announce">12 Badges of Christmas, 12–23 Dec: one featured micro-credential each day. <a href="christmas.html">See the calendar →</a></div>
  <header class="nav"><div class="wrap">
    <a class="logo" href="index.html"><span class="mark"><i></i><i></i><i></i><i></i></span>MASSIVUE <small>Academy</small></a>
    <button class="burger" aria-label="Menu" onclick="this.nextElementSibling.classList.toggle('open')">☰</button>
    <ul>${NAV.map(([h, t]) => `<li><a href="${h}" class="${h === here ? "on" : ""}">${t}</a></li>`).join("")}
      <li><a class="btn primary sm" href="index.html#finder">Find my path</a></li></ul>
  </div></header>`;
  document.body.prepend(...top.children);

  const f = document.createElement("footer");
  f.innerHTML = `<div class="wrap"><div class="cols">
    <div><a class="logo" href="index.html"><span class="mark"><i></i><i></i><i></i><i></i></span>MASSIVUE <small>Academy</small></a>
      <p class="muted" style="margin-top:14px">The learning arm of MASSIVUE, a Singapore AI and sustainability consulting firm founded in 2020. Courses written by the people who run the transformations.</p></div>
    <div><h4>Learn</h4><ul><li><a href="catalogue.html">All 32 micro-credentials</a></li><li><a href="certifications.html">All 14 certifications</a></li><li><a href="index.html#finder">Find my path</a></li><li><a href="christmas.html">Christmas offers</a></li></ul></div>
    <div><h4>Buy for others</h4><ul><li><a href="for-teams.html">Teams and SMEs</a></li><li><a href="for-enterprise.html">Enterprise</a></li><li><a href="for-universities.html">Universities and colleges</a></li><li><a href="pricing.html">Pricing</a></li></ul></div>
    <div><h4>Company</h4><ul><li><a href="why-massivue.html">Why MASSIVUE</a></li><li><a href="insights.html">Insights and press</a></li><li><a href="https://massivue.com" target="_blank" rel="noopener">massivue.com</a></li><li><a href="https://protum.ai" target="_blank" rel="noopener">Protum</a></li></ul></div>
  </div><div class="base">© 2026 MASSIVUE Pte. Ltd. · Demo build for internal review. Checkout links go to the live course pages.</div></div>`;
  document.body.append(f);

  const m = document.createElement("div");
  m.className = "modal"; m.id = "curModal";
  m.innerHTML = `<div class="box"><button class="x" onclick="closeModal()">×</button>
    <span class="eyebrow">Free curriculum</span><h3 id="curTitle">Get the full curriculum</h3>
    <p class="muted" style="margin-top:8px">Module list, learning outcomes and the capstone brief, sent to your inbox. You'll also get the weekly MASSIVUE insights email. Unsubscribe anytime.</p>
    <form onsubmit="return leadSubmit(this)"><input type="text" placeholder="First name" required><input type="email" placeholder="Work or personal email" required>
    <select required><option value="">I'm buying for…</option><option>Myself</option><option>My team</option><option>My company</option><option>My university</option></select>
    <button class="btn primary">Send me the curriculum</button></form><p class="ok">Done. Check your inbox in a minute.</p></div>`;
  m.addEventListener("click", e => { if (e.target === m) closeModal(); });
  document.body.append(m);
}
function openCurriculum(name) { $("#curTitle").textContent = name; $("#curModal").classList.add("open"); }
function closeModal() { $("#curModal").classList.remove("open"); }
function leadSubmit(f) { f.style.display = "none"; f.nextElementSibling.style.display = "block"; return false; }
function newsSubmit(f) { f.style.display = "none"; f.parentElement.querySelector(".ok").style.display = "block"; return false; }

function certsFor(courseName) { return CERTS.filter(c => c.parts.includes(courseName)).map(c => c.name); }
function courseCard(c) {
  const cs = certsFor(c.name);
  const levelTag = c.area === "Standalone" ? `<span class="tag">Standalone</span>` : `<span class="tag a">${c.level}</span>`;
  return `<div class="card course">
    <div>${levelTag}<span class="tag">${c.area === "Standalone" ? "No certification needed" : c.area}</span></div>
    <h3>${esc(c.name)}</h3>
    <p class="muted" style="font-size:.9rem">${cs.length ? "Counts toward: " + cs.map(esc).join(" · ") : "A complete credential on its own."}</p>
    <div class="meta"><span>${c.mins} min · digital badge</span><b>$${c.price}</b></div>
    <div class="acts"><a class="btn primary sm" href="${c.url}" target="_blank" rel="noopener">Enrol</a><button class="btn ghost sm" onclick="openCurriculum('${esc(c.name).replace(/'/g, "\\'")}')">Get curriculum</button></div>
  </div>`;
}
function newsletterBlock() {
  return `<div class="news"><div><span class="eyebrow">The MASSIVUE briefing</span><h2>One useful AI and ESG idea a week</h2>
  <p class="lead">What changed, what it means for your role, and one thing to try on Monday. Written by our consultants, not a content team.</p></div>
  <div><form onsubmit="return newsSubmit(this)"><input type="email" placeholder="you@company.com" required><button class="btn primary">Subscribe</button></form>
  <p class="ok">You're in. First issue lands this week.</p><p class="muted" style="font-size:.85rem;margin-top:10px">Join the readers of our LinkedIn newsletter. No spam.</p></div></div>`;
}
document.addEventListener("DOMContentLoaded", () => {
  shell();
  document.querySelectorAll("[data-news]").forEach(el => el.innerHTML = newsletterBlock());
});
