// ====== PROJECTS: edit this list to add or remove projects ======
// Shared by every page. Set "page" on an area when it has its own page, and
// "link" on a sub-project when it is ready (null shows "coming soon").
const projects = [
  {
    title: "Electric machine characterisation",
    page: "machine-characterisation.html",
    color: "var(--c)",
    description: "Testing methodology and parameter extraction for different types of electric machine.",
    subprojects: [
      { name: "PMSM (permanent magnet)", link: null }, // ready: link "pmsm.html" when published
      { name: "ASM (asynchronous)", link: null },
      { name: "SynRM (synchronous reluctance)", link: null },
      { name: "EESM (externally excited)", link: null } // draft: link "esm.html" when published
    ],
    tech: ["PMSM", "ASM", "SynRM", "EESM"]
  },
  {
    title: "Power electronics inverter design",
    color: "var(--a)",
    description: "Hardware design of traction inverters across voltage classes and semiconductor technologies: power stage, gate drive, sensing and thermal design.",
    subprojects: [
      { name: "48 V MOSFET inverter", link: null },
      { name: "High-voltage IGBT inverter", link: null },
      { name: "800 V SiC inverter for universal use", link: null }
    ],
    tech: ["MOSFET", "IGBT", "SiC", "Gate drivers", "PCB design"]
  },
  {
    title: "Application software design",
    color: "var(--b)",
    description: "Control software for electric drives and power converters, from motor control to grid-connected and isolated DC-DC topologies.",
    subprojects: [
      { name: "Synchronous & asynchronous motor control", link: null },
      { name: "Interleaved buck DC-DC converter", link: null },
      { name: "Grid-connected active front end (AC-DC)", link: null },
      { name: "Dual active bridge DC-DC converter", link: null }
    ],
    tech: ["FOC", "SVPWM", "Embedded C", "Grid sync", "Digital control"]
  },
  {
    title: "Owned calibration and simulation tool",
    featured: true,
    color: "var(--b)",
    description: "Web-based calibration and simulation tool generated from the needs of a real environment.",
    subprojects: [
      { name: "Web-based calibration and simulation tool", link: null }
    ],
    tech: ["Python", "Flask", "MySQL"]
  }
];


// ====== Projects dropdown in the nav (built from the list above) ======
document.getElementById("proj-menu").innerHTML = projects.map((p, i) => `
  <li><a href="${p.page || `index.html#project-${i + 1}`}" style="--accent:${p.color}">
    <span class="m-num" style="color:${p.color}">${String(i + 1).padStart(2, "0")}</span><span class="m-title">${p.title}</span>
    <span class="m-subs">${p.subprojects.map(s => s.name).join(" · ")}</span>
  </a></li>`).join("");

// Tap/click support for touch screens (no hover)
const dd = document.getElementById("proj-dd");
const ddBtn = dd.querySelector("button");
ddBtn.addEventListener("click", e => {
  e.stopPropagation();
  const open = dd.classList.toggle("open");
  ddBtn.setAttribute("aria-expanded", open);
});
document.addEventListener("click", () => { dd.classList.remove("open"); ddBtn.setAttribute("aria-expanded", false); });
dd.querySelectorAll(".menu a").forEach(a => a.addEventListener("click", () => { dd.classList.remove("open"); a.blur(); }));

// ====== Light / dark switch (dark is the default; the choice is remembered) ======
(function () {
  const root = document.documentElement;
  // Restore the saved choice even if a page was cached without the early script in its head
  let saved = null;
  try { saved = localStorage.getItem("theme"); } catch (e) {}
  if (!saved && /^theme=(light|dark)$/.test(window.name)) saved = window.name.slice(6);
  if (saved === "light") root.setAttribute("data-theme", "light");
  const list = document.querySelector("nav > .wrap > ul");
  if (!list) return;
  const li = document.createElement("li");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "theme-toggle";
  li.appendChild(btn);
  list.appendChild(li);
  const isLight = () => root.getAttribute("data-theme") === "light";
  function paint() {
    btn.textContent = isLight() ? "\u263E" : "\u2600";
    btn.setAttribute("aria-label", isLight() ? "Switch to dark mode" : "Switch to light mode");
    btn.title = isLight() ? "Dark mode" : "Light mode";
    // The placeholder silhouette follows the theme (a real photo is left untouched)
    const ph = document.querySelector('.photo img[src^="data:image/svg+xml"]');
    if (ph) {
      const svg = (bg, fg) => "data:image/svg+xml;utf8,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 240 300'%3E%3Crect width='240' height='300' fill='%23" + bg + "'/%3E%3Ccircle cx='120' cy='118' r='48' fill='%23" + fg + "'/%3E%3Cpath d='M30 300c4-62 44-98 90-98s86 36 90 98z' fill='%23" + fg + "'/%3E%3C/svg%3E";
      ph.src = isLight() ? svg("e3e8ee", "b9c4d1") : svg("1a212b", "2f3845");
    }
  }
  btn.addEventListener("click", () => {
    if (isLight()) root.removeAttribute("data-theme"); else root.setAttribute("data-theme", "light");
    try { localStorage.setItem("theme", isLight() ? "light" : "dark"); } catch (e) {}
    if (window.name === "" || /^theme=/.test(window.name)) window.name = "theme=" + (isLight() ? "light" : "dark");
    paint();
    window.dispatchEvent(new Event("themechange"));
  });
  paint();
})();
