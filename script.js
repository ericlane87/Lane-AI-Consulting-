const header = document.querySelector("[data-header]");
const nav = document.querySelector("[data-nav]");
const navToggle = document.querySelector("[data-nav-toggle]");

if ("scrollRestoration" in history) {
  history.scrollRestoration = "manual";
}

if (!window.location.hash) {
  window.scrollTo(0, 0);
  window.addEventListener("load", () => window.scrollTo(0, 0), { once: true });
}

const updateHeader = () => {
  header.classList.toggle("scrolled", window.scrollY > 20);
};

const setNavOpen = (isOpen) => {
  document.body.classList.toggle("nav-open", isOpen);
  nav.classList.toggle("open", isOpen);
  navToggle.setAttribute("aria-expanded", String(isOpen));
  navToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
};

navToggle.addEventListener("click", () => {
  setNavOpen(!nav.classList.contains("open"));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    event.preventDefault();
    setNavOpen(false);
    navToggle.focus();
  }
});

nav.addEventListener("click", (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || !nav.classList.contains("open")) return;
  const destination = document.getElementById(link.hash.slice(1));
  setNavOpen(false);
  if (destination) {
    destination.setAttribute("tabindex", "-1");
    destination.focus({ preventScroll: true });
  }
});

window.addEventListener("scroll", updateHeader, { passive: true });
window.addEventListener("resize", () => {
  if (window.innerWidth > 980) {
    setNavOpen(false);
  }
});

updateHeader();
