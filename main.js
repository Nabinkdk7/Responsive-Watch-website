// Mobile menu toggle with ARIA
const menuBtn = document.querySelector("#menu-icon");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {
  navLinks.classList.toggle("menu-open");

  // Update aria-expanded
  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", !expanded);
});
