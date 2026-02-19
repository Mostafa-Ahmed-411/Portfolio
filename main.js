// Typing Animation
const titles = ["Frontend Developer", "React.js Specialist"];
let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
let typingDelay = 60;

function typeTitle() {
  const currentTitle = titles[titleIndex];
  const typingElement = document.getElementById("typingTitle");

  if (!isDeleting) {
    // Typing
    typingElement.textContent = currentTitle.substring(0, charIndex + 1);
    charIndex++;

    if (charIndex === currentTitle.length) {
      // Pause at end
      isDeleting = true;
      typingDelay = 2000;
    } else {
      typingDelay = 60;
    }
  } else {
    // Deleting
    typingElement.textContent = currentTitle.substring(0, charIndex - 1);
    charIndex--;

    if (charIndex === 0) {
      isDeleting = false;
      titleIndex = (titleIndex + 1) % titles.length;
      typingDelay = 500;
    } else {
      typingDelay = 50;
    }
  }

  setTimeout(typeTitle, typingDelay);
}

// Start typing animation when page loads
document.addEventListener("DOMContentLoaded", () => {
  typeTitle();
});

// Download CV Function
function downloadCV(event) {
  event.preventDefault();
  const link = document.createElement("a");
  link.href = "./Mostafa_Ahmed_Frontend_2026.pdf";
  link.download = "Mostafa_Ahmed_Frontend_2026.pdf";
  link.click();
}

// Theme Toggle
function toggleTheme() {
  const body = document.body;
  const themeIcon = document.getElementById("themeIcon");
  const themeText = document.getElementById("themeText");
  const currentTheme = body.getAttribute("data-theme");

  if (currentTheme === "dark") {
    body.setAttribute("data-theme", "light");
    themeIcon.textContent = "☀️";
    themeText.textContent = "Dark Mode";
  } else {
    body.setAttribute("data-theme", "dark");
    themeIcon.textContent = "🌙";
    themeText.textContent = "Light Mode";
  }
}

// Mobile Menu Toggle
function toggleMenu() {
  const navMenu = document.getElementById("navMenu");
  const hamburger = document.querySelector(".hamburger");
  navMenu.classList.toggle("active");
  hamburger.classList.toggle("active");
}

// Close Menu
function closeMenu() {
  const navMenu = document.getElementById("navMenu");
  const hamburger = document.querySelector(".hamburger");
  navMenu.classList.remove("active");
  hamburger.classList.remove("active");
}

// Close menu when clicking outside
document.addEventListener("click", (e) => {
  const navMenu = document.getElementById("navMenu");
  const hamburger = document.querySelector(".hamburger");
  const nav = document.querySelector("nav");

  if (!nav.contains(e.target) && navMenu.classList.contains("active")) {
    closeMenu();
  }
});

// Smooth Scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Scroll Animation Observer
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -100px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
}, observerOptions);

// Observe all animated elements
document
  .querySelectorAll(".card, .project-card, .testimonial-card, .timeline-item")
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "opacity 0.8s ease, transform 0.8s ease";
    observer.observe(el);
  });

// Active Nav Link on Scroll
window.addEventListener("scroll", () => {
  const sections = document.querySelectorAll("section[id]");
  const scrollY = window.pageYOffset;

  sections.forEach((section) => {
    const sectionHeight = section.offsetHeight;
    const sectionTop = section.offsetTop - 100;
    const sectionId = section.getAttribute("id");
    const navLink = document.querySelector(`.nav-menu a[href="#${sectionId}"]`);

    if (scrollY > sectionTop && scrollY <= sectionTop + sectionHeight) {
      navLink?.classList.add("active");
    } else {
      navLink?.classList.remove("active");
    }
  });
});
