new Typed("#typing", {
strings: [
"Software Developer",
"Data Analyst",
"Cyber Security Specialist"
],
typeSpeed: 60,
backSpeed: 40,
loop: true
});

/* Mobile Menu Toggle */

const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navLinks");

toggle.onclick = () => {
    nav.classList.toggle("active");
};
ScrollReveal({
    distance: "60px",
    duration: 1500,
    delay: 200
});

ScrollReveal().reveal('.hero-text', { origin: 'left' });
ScrollReveal().reveal('.hero-image', { origin: 'right' });
ScrollReveal().reveal('.btn', { origin: 'bottom' });

// ACTIVE NAV LINK ON SCROLL
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach(section => {
    const sectionTop = section.offsetTop - 120;
    const sectionHeight = section.clientHeight;

    if (scrollY >= sectionTop) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach(a => {
    a.classList.remove("active");
    if (a.getAttribute("href") === "#" + current) {
      a.classList.add("active");
    }
  });
});

