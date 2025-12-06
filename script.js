// Smooth scroll for buttons with data-scroll
document.querySelectorAll("[data-scroll]").forEach(el => {
  el.addEventListener("click", () => {
    const target = document.querySelector(el.getAttribute("data-scroll"));
    target?.scrollIntoView({ behavior: "smooth" });
  });
});

// Typed role text
const typeText = "Cybersecurity & IT Specialist";
let typeIndex = 0;
function typeWriter() {
  const el = document.getElementById("typed-role");
  if (!el) return;
  el.textContent = typeText.slice(0, typeIndex++);
  if (typeIndex <= typeText.length) setTimeout(typeWriter, 80);
}
typeWriter();

// Terminal command rotation
const terminalCmds = [
  { cmd: "whoami", out: "samita — cybersecurity specialist" },
  { cmd: "security_toolkit --list", out: "vpn waf siem burpsuite python js php" },
  { cmd: "status --secure", out: "zero-trust | vpn | mfa active" }
];
let cmdIndex = 0;
setInterval(() => {
  const cmdEl = document.getElementById("cmd-line");
  const outEl = document.getElementById("cmd-output");
  if (!cmdEl || !outEl) return;
  cmdIndex = (cmdIndex + 1) % terminalCmds.length;
  cmdEl.textContent = terminalCmds[cmdIndex].cmd;
  outEl.textContent = terminalCmds[cmdIndex].out;
}, 3000);

// Tilt effect
document.querySelectorAll(".tilt").forEach(card => {
  const strength = 10;
  card.addEventListener("mousemove", e => {
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const rotateX = ((y - rect.height / 2) / rect.height) * -strength;
    const rotateY = ((x - rect.width / 2) / rect.width) * strength;
    card.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
  });
  card.addEventListener("mouseleave", () => {
    card.style.transform = "";
  });
});

// Auto-scroll certificates
const scroller = document.getElementById("certs-scroller");
const wrapper = document.getElementById("certs-wrapper");
let scrollInterval;

function startScroll() {
  if (!scroller) return;
  scrollInterval = setInterval(() => {
    scroller.scrollLeft += 1;
    if (scroller.scrollLeft + scroller.clientWidth >= scroller.scrollWidth) {
      scroller.scrollLeft = 0;
    }
  }, 20);
}

function stopScroll() {
  if (scrollInterval) clearInterval(scrollInterval);
}

if (wrapper && scroller) {
  wrapper.addEventListener("mouseenter", stopScroll);
  wrapper.addEventListener("mouseleave", startScroll);
  startScroll();
}

// Certificate modal
const modal = document.getElementById("cert-modal");
const frame = document.getElementById("modal-frame");
const titleEl = document.getElementById("modal-title-text");

if (modal && frame && titleEl) {
  document.querySelectorAll(".cert-card").forEach(card => {
    const viewBtn = card.querySelector(".cert-btn.view");
    const pdf = card.getAttribute("data-pdf");
    const name = card.querySelector(".cert-title")?.textContent || "Certificate";

    const openModal = () => {
      if (!pdf) return;
      frame.src = pdf;
      titleEl.textContent = name;
      modal.classList.add("active");
    };

    card.addEventListener("click", e => {
      if (e.target.closest("a")) return;
      openModal();
    });

    if (viewBtn) {
      viewBtn.addEventListener("click", e => {
        e.stopPropagation();
        openModal();
      });
    }
  });

  const closeBtn = document.getElementById("modal-close");
  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      modal.classList.remove("active");
      frame.src = "";
    });
  }

  modal.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.remove("active");
      frame.src = "";
    }
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      modal.classList.remove("active");
      frame.src = "";
    }
  });
}

// Project filters
const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    filterButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    const filter = btn.getAttribute("data-filter");
    projectCards.forEach(card => {
      const categories = card.getAttribute("data-category") || "";
      if (filter === "all" || categories.includes(filter)) {
        card.classList.remove("hidden");
      } else {
        card.classList.add("hidden");
      }
    });
  });
});

// Reveal on scroll
const revealElements = document.querySelectorAll(".reveal");
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

revealElements.forEach(el => revealObserver.observe(el));

// Target-lock cursor logic (smooth follow)
// SMOOTH TARGET LOCK CURSOR FOLLOW

const cursor = document.getElementById("cursor");
let cursorX = window.innerWidth / 2;
let cursorY = window.innerHeight / 2;
let mouseX = cursorX;
let mouseY = cursorY;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  // Smooth follow (0.25 = fast, 0.1 = slow)
  cursorX += (mouseX - cursorX) * 0.25;
  cursorY += (mouseY - cursorY) * 0.25;

  cursor.style.left = `${cursorX}px`;
  cursor.style.top = `${cursorY}px`;

  requestAnimationFrame(animateCursor);
}

animateCursor();

// Theme toggle
const themeToggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const storedTheme = localStorage.getItem("theme-mode");
if (storedTheme === "light" || storedTheme === "dark") {
  root.setAttribute("data-theme", storedTheme);
  if (themeToggle) themeToggle.textContent = storedTheme === "light" ? "☀" : "☾";
}
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const current = root.getAttribute("data-theme") || "dark";
    const next = current === "dark" ? "light" : "dark";
    root.setAttribute("data-theme", next);
    localStorage.setItem("theme-mode", next);
    themeToggle.textContent = next === "light" ? "☀" : "☾";
  });
}

// Music toggle
const musicToggle = document.getElementById("music-toggle");
const bgMusic = document.getElementById("bg-music");
let musicEnabled = localStorage.getItem("music-enabled") === "true";

function updateMusicButton() {
  if (!musicToggle) return;
  musicToggle.textContent = musicEnabled ? "🔊" : "♫";
}
updateMusicButton();

if (musicToggle && bgMusic) {
  musicToggle.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    localStorage.setItem("music-enabled", String(musicEnabled));
    updateMusicButton();
    if (musicEnabled) {
      bgMusic.play().catch(() => {});
    } else {
      bgMusic.pause();
    }
  });
}

// Year in footer
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

const contactForm = document.getElementById("contact-form");
const popup = document.getElementById("thankyou-popup");
const closePopup = document.getElementById("close-popup");

if (contactForm) {
  contactForm.addEventListener("submit", async e => {
    e.preventDefault();

    const formData = new FormData(contactForm);

    // Send to FormSubmit (AJAX)
    await fetch("https://formsubmit.co/ajax/samitamadav@gmail.com", {
      method: "POST",
      body: formData
    });

    // Show popup
    popup.classList.add("active");

    // Reset form
    contactForm.reset();
  });
}

if (closePopup) {
  closePopup.addEventListener("click", () => {
    popup.classList.remove("active");
  });
}
