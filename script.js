const header = document.querySelector(".site-header");
const menuButton = document.querySelector(".nav-toggle");
const menu = document.querySelector(".nav-menu");
const menuLinks = document.querySelectorAll(".nav-menu a");
const year = document.querySelector("#year");

const syncHeaderState = () => {
  header.classList.toggle("is-scrolled", window.scrollY > 8);
};

const closeMenu = () => {
  menuButton.setAttribute("aria-expanded", "false");
  menu.classList.remove("is-open");
  document.body.classList.remove("menu-open");
};

syncHeaderState();
window.addEventListener("scroll", syncHeaderState, { passive: true });

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menu.classList.toggle("is-open", !isOpen);
  document.body.classList.toggle("menu-open", !isOpen);
});

menuLinks.forEach((link) => {
  link.addEventListener("click", closeMenu);
});

window.addEventListener("resize", () => {
  if (window.innerWidth > 768) {
    closeMenu();
  }
});

year.textContent = new Date().getFullYear();
