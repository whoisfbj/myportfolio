// --- TYPING ANIMATION ---
const words = ["Web Designer.", "Creative Builder.", "Problem Solver."];
let wordIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedEl = document.querySelector(".typed");

function type() {
  const current = words[wordIndex];

  if (isDeleting) {
    typedEl.textContent = current.substring(0, charIndex - 1);
    charIndex--;
  } else {
    typedEl.textContent = current.substring(0, charIndex + 1);
    charIndex++;
  }

  if (!isDeleting && charIndex === current.length) {
    setTimeout(() => isDeleting = true, 1500); // pause before deleting
  } else if (isDeleting && charIndex === 0) {
    isDeleting = false;
    wordIndex = (wordIndex + 1) % words.length;
  }

  setTimeout(type, isDeleting ? 60 : 100);
}

type();

// --- NAVBAR HIDE/SHOW ON SCROLL ---
const navbar = document.querySelector(".navbar");
let lastScroll = 0;

window.addEventListener("scroll", () => {
  const currentScroll = window.scrollY;

  if (currentScroll > lastScroll && currentScroll > 80) {
    navbar.classList.add("hidden");    // scrolling down → hide
  } else {
    navbar.classList.remove("hidden"); // scrolling up → show
  }

  lastScroll = currentScroll;
});

// --- DARK MODE TOGGLE ---
const toggleBtn = document.getElementById("themeToggle");

toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  toggleBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";

  // remember preference
  localStorage.setItem("theme", document.body.classList.contains("dark") ? "dark" : "light");
});

// load saved preference on page load
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
  toggleBtn.textContent = "☀️";
}

// --- PROJECT FILTER ---
const filterBtns = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterBtns.forEach(btn => {
  btn.addEventListener("click", () => {
    filterBtns.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    const filter = btn.dataset.filter;

    projectCards.forEach(card => {
      if (filter === "all" || card.dataset.tag === filter) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// --- MODAL ---
const modal = document.getElementById('modal');
const modalFrame = document.getElementById('modalFrame');
const modalClose = document.getElementById('modalClose');

document.querySelectorAll('[data-modal]').forEach(link => {
  link.addEventListener('click', (e) => {
    e.preventDefault();
    modalFrame.src = link.dataset.modal;
    modal.classList.add('open');
  });
});

modalClose.addEventListener('click', () => {
  modal.classList.remove('open');
  modalFrame.src = '';
});

modal.addEventListener('click', (e) => {
  if (e.target === modal) {
    modal.classList.remove('open');
    modalFrame.src = '';
  }
});