// v4 extras: climb card opens the matching level; header CTA hidden while the hero's own CTA is on screen
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".climb a.lvl").forEach(a => a.addEventListener("click", e => {
    e.preventDefault();
    const sec = document.getElementById("levels"); if (!sec) return;
    const tabs = sec.closest("section").querySelectorAll(".lvtabs button");
    const t = tabs[+a.dataset.lv]; if (t) t.click();
    sec.closest("section").scrollIntoView({ behavior: "smooth", block: "start" });
  }));
  const hero = document.querySelector(".hero"), body = document.body;
  if (hero && body.hasAttribute("data-home") && "IntersectionObserver" in window) {
    new IntersectionObserver(es => body.classList.toggle("inhero", es[0].isIntersecting), { threshold: 0.25 }).observe(hero);
  }
});
