// Coventry Cafe — site interactions

// Mobile nav
const toggle = document.querySelector(".nav-toggle");
const nav = document.getElementById("site-nav");
toggle.addEventListener("click", () => {
  const open = toggle.getAttribute("aria-expanded") === "true";
  toggle.setAttribute("aria-expanded", String(!open));
  nav.classList.toggle("open", !open);
});
nav.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => {
  toggle.setAttribute("aria-expanded", "false");
  nav.classList.remove("open");
}));

// Hours (Eastern time). Index = day of week (0 = Sunday). [open, close] in hours.
const HOURS = { 0: [6, 14], 1: [6, 14], 2: [6, 14], 3: [6, 14], 4: [6, 14], 5: [6, 19], 6: [6, 19] };
const fmt = (h) => (h === 12 ? "12pm" : h > 12 ? `${h - 12}pm` : `${h}am`);

function updateStatus() {
  const now = new Date(new Date().toLocaleString("en-US", { timeZone: "America/New_York" }));
  const day = now.getDay();
  const t = now.getHours() + now.getMinutes() / 60;
  const [open, close] = HOURS[day];
  const isOpen = t >= open && t < close;
  const el = document.getElementById("open-status");
  el.classList.toggle("open", isOpen);
  el.classList.toggle("closed", !isOpen);
  el.querySelector(".status-text").textContent = isOpen
    ? `Open now · until ${fmt(close)}`
    : t < open ? `Closed · opens today at ${fmt(open)}` : `Closed · opens tomorrow at ${fmt(HOURS[(day + 1) % 7][0])}`;

  document.querySelectorAll(".hours tr").forEach((tr) => tr.classList.toggle("today", Number(tr.dataset.day) === day));
}
updateStatus();
setInterval(updateStatus, 60_000);

// Reveal on scroll
const els = document.querySelectorAll(".section-head, .menu-card, .review, .about-sign, .hours-card");
if ("IntersectionObserver" in window) {
  els.forEach((el) => el.classList.add("reveal"));
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); }
  }), { threshold: 0.12 });
  els.forEach((el) => io.observe(el));
}

document.getElementById("year").textContent = new Date().getFullYear();
