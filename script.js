const body = document.body;
const loader = document.querySelector("#loader");
const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");
const themeToggle = document.querySelector("#themeToggle");
const backTop = document.querySelector("#backTop");
const contactForm = document.querySelector("#contactForm");
const formStatus = document.querySelector("#formStatus");
const quoteButton = document.querySelector("#quoteButton");
const year = document.querySelector("#year");

body.classList.add("loading");
year.textContent = new Date().getFullYear();

window.addEventListener("load", () => {
  window.setTimeout(() => {
    body.classList.add("loaded");
    body.classList.remove("loading");
    loader.setAttribute("aria-hidden", "true");
  }, 450);
});

const savedTheme = localStorage.getItem("am-future-bloom-theme");
if (savedTheme === "dark" || (!savedTheme && window.matchMedia("(prefers-color-scheme: dark)").matches)) {
  body.classList.add("dark");
}

themeToggle.addEventListener("click", () => {
  body.classList.toggle("dark");
  localStorage.setItem("am-future-bloom-theme", body.classList.contains("dark") ? "dark" : "light");
});

menuToggle.addEventListener("click", () => {
  const isOpen = body.classList.toggle("menu-open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

siteNav.addEventListener("click", (event) => {
  if (event.target.matches("a")) {
    body.classList.remove("menu-open");
    menuToggle.setAttribute("aria-expanded", "false");
  }
});

const revealItems = document.querySelectorAll(".reveal");
const skills = document.querySelectorAll(".skill");
skills.forEach((skill) => {
  skill.style.setProperty("--level", `${skill.dataset.level}%`);
});

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (!entry.isIntersecting) return;
    entry.target.classList.add("visible");
    if (entry.target.classList.contains("skills-list")) {
      skills.forEach((skill) => skill.classList.add("animate"));
    }
    revealObserver.unobserve(entry.target);
  });
}, { threshold: 0.18 });

revealItems.forEach((item) => revealObserver.observe(item));

const navLinks = [...document.querySelectorAll(".site-nav a")];
const sections = navLinks
  .map((link) => document.querySelector(link.getAttribute("href")))
  .filter(Boolean);

const navObserver = new IntersectionObserver((entries) => {
  const visible = entries
    .filter((entry) => entry.isIntersecting)
    .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

  if (!visible) return;
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${visible.target.id}`);
  });
}, { rootMargin: "-25% 0px -55% 0px", threshold: [0.1, 0.3, 0.6] });

sections.forEach((section) => navObserver.observe(section));

window.addEventListener("scroll", () => {
  backTop.classList.toggle("visible", window.scrollY > 700);
}, { passive: true });

backTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(contactForm);
  const name = data.get("name") || "there";
  formStatus.textContent = `Thanks, ${name}. Your message is ready to send. Connect this form to email or WhatsApp when you publish the site.`;
  contactForm.reset();
});

quoteButton.addEventListener("click", () => {
  const details = contactForm.elements.details;
  details.value = details.value || "I would like a quote for a new website. My business needs:";
  details.focus();
  formStatus.textContent = "Add a few project details, then press Send Message.";
});

if ("serviceWorker" in navigator && location.protocol !== "file:") {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  });
}
