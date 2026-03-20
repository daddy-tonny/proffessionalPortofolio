/* ══════════════════════════════════════════
   main.js — Portfolio JavaScript
   Junior Penetration Tester Portfolio
   ══════════════════════════════════════════ */

/* ── 1. THEME TOGGLE (Dark / Light) ── */
const html      = document.documentElement;
const themeBtn  = document.getElementById('themeToggle');

// Load saved theme or default to dark
const savedTheme = localStorage.getItem('theme') || 'dark';
html.setAttribute('data-theme', savedTheme);

themeBtn.addEventListener('click', () => {
  const current = html.getAttribute('data-theme');
  const next    = current === 'dark' ? 'light' : 'dark';
  html.setAttribute('data-theme', next);
  localStorage.setItem('theme', next);
});


/* ── 2. MOBILE NAVIGATION (Hamburger) ── */
const hamburger = document.getElementById('hamburger');
const nav       = document.getElementById('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  nav.classList.toggle('open');
});

// Close menu when any nav link is clicked
nav.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    nav.classList.remove('open');
  });
});


/* ── 3. SCROLL REVEAL ANIMATION ── */
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target); // Only animate once
    }
  });
}, { threshold: 0.1 });

// Observe all reveal elements and timeline items
document.querySelectorAll('.reveal, .tl-item').forEach(el => {
  revealObserver.observe(el);
});


/* ── 4. ACTIVE NAV LINK HIGHLIGHT ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {
  let current = '';

  sections.forEach(section => {
    if (window.scrollY >= section.offsetTop - 120) {
      current = section.id;
    }
  });

  navLinks.forEach(link => {
    const isActive = link.getAttribute('href') === '#' + current;
    link.style.color = isActive ? 'var(--accent)' : '';
  });
});


/* ── 5. BACK TO TOP BUTTON ── */
const backTopBtn = document.getElementById('back-top');

window.addEventListener('scroll', () => {
  backTopBtn.classList.toggle('show', window.scrollY > 400);
});

backTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});


/* ── 6. CONTACT FORM SUBMIT ── */
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const submitBtn = this.querySelector('button[type="submit"]');
  submitBtn.textContent = 'Sending...';
  submitBtn.disabled = true;

  // Simulate form submission (replace with real backend or EmailJS)
  setTimeout(() => {
    document.getElementById('formSuccess').style.display = 'block';
    submitBtn.textContent = 'Sent ✓';
    this.reset();
  }, 1200);
});


/* ── 7. TERMINAL TYPING ANIMATION ── */
const terminalLines = document.querySelectorAll('.terminal-body .t-line');

terminalLines.forEach((line, index) => {
  line.style.opacity = '0';
  line.style.transition = 'opacity 0.3s';

  setTimeout(() => {
    line.style.opacity = '1';
  }, 300 + index * 130);
});


/* ── 8. STAGGERED CARD ANIMATIONS ── */
// Adds a small delay to each card in a grid so they reveal one by one
document.querySelectorAll('.skill-card, .cert-card, .project-card, .repo-card').forEach((card, index) => {
  card.style.transitionDelay = `${index * 0.05}s`;
});
