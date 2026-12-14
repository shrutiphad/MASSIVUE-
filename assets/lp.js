// Path chooser tabs + enquiry form (demo: no backend yet)
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".paths-ui").forEach(ui => {
    const btns = ui.querySelectorAll(".tabs button"), panes = ui.querySelectorAll(".pane");
    btns.forEach((b, i) => b.addEventListener("click", () => {
      btns.forEach(x => x.classList.remove("on")); panes.forEach(x => x.classList.remove("on"));
      b.classList.add("on"); panes[i].classList.add("on");
    }));
  });
  document.querySelectorAll("form.enquiry").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    f.querySelectorAll("label,button").forEach(x => x.style.display = "none");
    f.querySelector(".ok").style.display = "block";
  }));
});
