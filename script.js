/* ============================================================
   IDR – Institute of Digital Risk | JavaScript
   ============================================================ */

'use strict';

// ── Sticky Nav ─────────────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

// ── Smooth Scroll ──────────────────────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(link => {
  link.addEventListener('click', e => {
    const target = document.querySelector(link.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight + 16;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
    // Close mobile menu if open
    closeMobileMenu();
  });
});

// ── Mobile Menu ────────────────────────────────────────────
const hamburger   = document.getElementById('hamburger');
const mobileMenu  = document.getElementById('mobile-menu');
const mobileLinks = mobileMenu.querySelectorAll('a');

function openMobileMenu() {
  mobileMenu.classList.add('open');
  mobileMenu.style.display = 'flex';
  hamburger.classList.add('active');
  hamburger.setAttribute('aria-expanded', 'true');
  document.body.style.overflow = 'hidden';
}

function closeMobileMenu() {
  mobileMenu.classList.remove('open');
  hamburger.classList.remove('active');
  hamburger.setAttribute('aria-expanded', 'false');
  document.body.style.overflow = '';
  // Hide after transition
  setTimeout(() => {
    if (!mobileMenu.classList.contains('open')) {
      mobileMenu.style.display = '';
    }
  }, 320);
}

hamburger.addEventListener('click', () => {
  mobileMenu.classList.contains('open') ? closeMobileMenu() : openMobileMenu();
});

mobileLinks.forEach(link => link.addEventListener('click', closeMobileMenu));

// Close on outside click
document.addEventListener('click', e => {
  if (mobileMenu.classList.contains('open')
      && !mobileMenu.contains(e.target)
      && !hamburger.contains(e.target)) {
    closeMobileMenu();
  }
});

// Escape key
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMobileMenu();
});

// ── Scroll Reveal ──────────────────────────────────────────
const revealItems = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      // Stagger siblings within the same parent
      const siblings = Array.from(entry.target.parentElement.querySelectorAll('.reveal'));
      const idx = siblings.indexOf(entry.target);
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, idx * 80);
      revealObserver.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12,
  rootMargin: '0px 0px -40px 0px'
});

revealItems.forEach(el => revealObserver.observe(el));

// ── Active Nav Link Highlight ──────────────────────────────
const sections    = document.querySelectorAll('section[id]');
const navLinks    = document.querySelectorAll('.nav-links a:not(.btn)');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      navLinks.forEach(link => {
        link.style.color = '';
        const linkHref = link.getAttribute('href').slice(1);
        if (linkHref === entry.target.id) {
          link.style.color = 'var(--white)';
        }
      });
    }
  });
}, {
  rootMargin: '-40% 0px -55% 0px',
  threshold: 0
});

sections.forEach(s => sectionObserver.observe(s));

// ── Pipeline Hover ─────────────────────────────────────────
document.querySelectorAll('.pipeline-step').forEach(step => {
  step.addEventListener('mouseenter', () => {
    document.querySelectorAll('.pipeline-arrow').forEach(arrow => {
      arrow.style.opacity = '1';
      arrow.style.color   = 'var(--orange-lt)';
    });
  });
  step.addEventListener('mouseleave', () => {
    document.querySelectorAll('.pipeline-arrow').forEach(arrow => {
      arrow.style.opacity = '0.6';
      arrow.style.color   = 'var(--orange)';
    });
  });
});

// ── Contact Form ───────────────────────────────────────────
const form      = document.getElementById('contact-form');
const submitBtn = document.getElementById('submit-btn');
const toast     = document.getElementById('form-toast');

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function setFieldError(field, hasError) {
  field.style.borderColor = hasError
    ? 'rgba(248,113,113,.6)'
    : '';
}

form.addEventListener('submit', (e) => {
  e.preventDefault();

  const firstName = form.querySelector('#first-name');
  const lastName  = form.querySelector('#last-name');
  const email     = form.querySelector('#email');
  const interest  = form.querySelector('#interest');

  let valid = true;

  [firstName, lastName].forEach(f => {
    const ok = f.value.trim().length > 0;
    setFieldError(f, !ok);
    if (!ok) valid = false;
  });

  const emailOk = validateEmail(email.value.trim());
  setFieldError(email, !emailOk);
  if (!emailOk) valid = false;

  const interestOk = interest.value !== '';
  setFieldError(interest, !interestOk);
  if (!interestOk) valid = false;

  if (!valid) return;

  // Simulate submission
  submitBtn.disabled = true;
  submitBtn.style.opacity = '.7';
  submitBtn.innerHTML = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg> Sending…`;

  setTimeout(() => {
    form.reset();
    toast.classList.add('show');
    submitBtn.disabled = false;
    submitBtn.style.opacity = '';
    submitBtn.innerHTML = `Submit Interest <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14M12 5l7 7-7 7"/></svg>`;
    setTimeout(() => toast.classList.remove('show'), 6000);
  }, 1200);
});

// Clear validation state on input
form.querySelectorAll('input, select, textarea').forEach(field => {
  field.addEventListener('input', () => setFieldError(field, false));
  field.addEventListener('change', () => setFieldError(field, false));
});

// ── Animated counter (hero stats) ─────────────────────────
function animateValue(el, end, suffix = '', duration = 1200) {
  // Only animate numeric values
  if (isNaN(parseInt(end))) return;
  const start = 0;
  const range = parseInt(end) - start;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const val = Math.floor(progress * range + start);
    el.innerHTML = val + suffix;
    if (progress < 1) requestAnimationFrame(update);
    else el.innerHTML = end + suffix;
  }
  requestAnimationFrame(update);
}

const heroStats = document.querySelectorAll('.hero-stat-value');
let statsAnimated = false;

const statsObserver = new IntersectionObserver((entries) => {
  if (entries[0].isIntersecting && !statsAnimated) {
    statsAnimated = true;
    heroStats.forEach(stat => {
      // Don't try to animate non-numeric stats
      const raw = stat.textContent.trim();
      const spanContent = stat.querySelector('span') ? stat.querySelector('span').textContent : '';
      const numPart = parseInt(raw);
      if (!isNaN(numPart)) {
        animateValue(stat, numPart, `<span>${spanContent}</span>`);
      }
    });
  }
}, { threshold: 0.5 });

const heroSection = document.getElementById('hero');
if (heroSection) statsObserver.observe(heroSection);
