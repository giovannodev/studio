const yearElement = document.getElementById("year");
if (yearElement) yearElement.textContent = new Date().getFullYear();

const brandLogo = document.getElementById("brand-logo");
if (brandLogo) {
  brandLogo.addEventListener("error", () => {
    brandLogo.src =
      "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='92' height='92' viewBox='0 0 92 92'%3E%3Crect width='92' height='92' rx='46' fill='black'/%3E%3Cpath d='M23 27h9l14 30 14-30h9L50 66h-8L23 27z' fill='white'/%3E%3C/svg%3E";
  });
}

const navLinks = document.querySelectorAll(".nav-links a");
const navIndicator = document.getElementById("nav-indicator");
const sections = document.querySelectorAll("main section[id]");

function moveIndicatorTo(link) {
  if (!link || !navIndicator) return;
  const parentRect = link.closest(".main-nav").getBoundingClientRect();
  const linkRect = link.getBoundingClientRect();
  navIndicator.style.width = `${linkRect.width}px`;
  navIndicator.style.transform = `translateX(${linkRect.left - parentRect.left}px)`;
  navIndicator.style.opacity = "1";
}

function setActiveLinkByScroll() {
  let current = "inicio";
  sections.forEach((section) => {
    const top = section.offsetTop;
    if (window.scrollY >= top - 120) current = section.id;
  });

  const currentLink = document.querySelector(`.nav-links a[data-section='${current}']`);
  if (currentLink) moveIndicatorTo(currentLink);
}

navLinks.forEach((link) => {
  link.addEventListener("mouseenter", () => moveIndicatorTo(link));
  link.addEventListener("focus", () => moveIndicatorTo(link));
});

window.addEventListener("scroll", setActiveLinkByScroll, { passive: true });
window.addEventListener("resize", setActiveLinkByScroll);
setActiveLinkByScroll();

const cards = document.querySelectorAll(".card");

cards.forEach((card) => {
  card.addEventListener("mousemove", (event) => {
    const bounds = card.getBoundingClientRect();
    const x = event.clientX - bounds.left;
    const y = event.clientY - bounds.top;

    const rotateX = ((y / bounds.height) - 0.5) * -8;
    const rotateY = ((x / bounds.width) - 0.5) * 8;

    card.style.transform = `translateY(-10px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });

  card.addEventListener("blur", () => {
    card.style.transform = "";
  });
});
