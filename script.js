/* ============================================================
   She Can Foundation — script.js
   Author  : Senior Frontend Developer
   Purpose : Interactivity, animations, form validation, modal
   ============================================================ */

'use strict';

/* ─── DOM Ready ─────────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', () => {
  initNavbar();
  initMobileMenu();
  initSmoothScroll();
  initScrollReveal();
  initCounterAnimation();
  initVolunteerModal();
  initContactForm();
  initActiveNavLink();
  initFooterYear();
  initHeroAnimations();
});

/* ============================================================
   1. NAVBAR — sticky + scroll class
   ============================================================ */
function initNavbar() {
  const navbar = document.getElementById('navbar');
  if (!navbar) return;

  const onScroll = () => {
    if (window.scrollY > 20) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll(); // run once on load
}

/* ============================================================
   2. MOBILE HAMBURGER MENU
   ============================================================ */
function initMobileMenu() {
  const hamburger = document.getElementById('hamburger');
  const mobileNav  = document.getElementById('mobile-nav');
  if (!hamburger || !mobileNav) return;

  hamburger.addEventListener('click', () => {
    const isOpen = hamburger.classList.toggle('open');
    mobileNav.classList.toggle('open', isOpen);
    hamburger.setAttribute('aria-expanded', String(isOpen));
    mobileNav.setAttribute('aria-hidden', String(!isOpen));
  });

  // Close menu when a mobile link is clicked
  mobileNav.querySelectorAll('.mobile-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    });
  });

  // Close menu on outside click
  document.addEventListener('click', e => {
    if (!hamburger.contains(e.target) && !mobileNav.contains(e.target)) {
      hamburger.classList.remove('open');
      mobileNav.classList.remove('open');
      hamburger.setAttribute('aria-expanded', 'false');
      mobileNav.setAttribute('aria-hidden', 'true');
    }
  });
}

/* ============================================================
   3. SMOOTH SCROLLING (for older browsers — modern ones use CSS)
   ============================================================ */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', e => {
      const targetId = anchor.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const navHeight = document.getElementById('navbar')?.offsetHeight || 72;
      const targetTop = target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top: targetTop, behavior: 'smooth' });
    });
  });
}

/* ============================================================
   4. SCROLL REVEAL ANIMATION (Intersection Observer)
   ============================================================ */
function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!elements.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          // Unobserve after first reveal for performance
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: '0px 0px -50px 0px',
    }
  );

  elements.forEach(el => observer.observe(el));
}

/* ============================================================
   5. COUNTER ANIMATION (Impact section numbers)
   ============================================================ */
function initCounterAnimation() {
  const counters = document.querySelectorAll('.impact-number[data-target]');
  if (!counters.length) return;

  /**
   * Animates a single counter from 0 to its target value.
   * @param {HTMLElement} el - The counter element
   */
  function animateCounter(el) {
    const target   = parseInt(el.getAttribute('data-target'), 10);
    const duration = 2000; // ms
    const stepTime  = 16;  // ~60fps
    const steps     = duration / stepTime;
    const increment = target / steps;
    let current     = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      el.textContent = Math.floor(current).toLocaleString();
    }, stepTime);
  }

  // Trigger only when the impact section enters the viewport
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          counters.forEach(counter => animateCounter(counter));
          observer.disconnect(); // run once
        }
      });
    },
    { threshold: 0.3 }
  );

  const impactSection = document.getElementById('impact');
  if (impactSection) observer.observe(impactSection);
}

/* ============================================================
   6. VOLUNTEER MODAL
   ============================================================ */
function initVolunteerModal() {
  const overlay     = document.getElementById('modal-overlay');
  const openBtn     = document.getElementById('volunteer-btn');
  const closeBtn    = document.getElementById('modal-close');
  const confirmBtn  = document.getElementById('modal-confirm');
  if (!overlay || !openBtn) return;

  /** Open modal */
  function openModal() {
    overlay.classList.add('active');
    overlay.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';

    // Move focus to close button for accessibility
    setTimeout(() => closeBtn && closeBtn.focus(), 100);
  }

  /** Close modal */
  function closeModal() {
    overlay.classList.remove('active');
    overlay.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    openBtn.focus(); // return focus
  }

  openBtn.addEventListener('click', openModal);

  if (closeBtn)   closeBtn.addEventListener('click', closeModal);
  if (confirmBtn) confirmBtn.addEventListener('click', closeModal);

  // Close on overlay background click
  overlay.addEventListener('click', e => {
    if (e.target === overlay) closeModal();
  });

  // Close on Escape key
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && overlay.classList.contains('active')) {
      closeModal();
    }
  });

  // Trap focus inside modal when open
  overlay.addEventListener('keydown', e => {
    if (e.key !== 'Tab') return;
    const focusable = overlay.querySelectorAll(
      'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];

    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ============================================================
   7. CONTACT FORM VALIDATION & SUBMISSION
   ============================================================ */
function initContactForm() {
  const form        = document.getElementById('contact-form');
  const successBox  = document.getElementById('form-success');
  if (!form) return;

  /* ── Validation rules ── */
  const rules = {
    name: {
      el:      () => form.querySelector('#name'),
      errorEl: () => document.getElementById('name-error'),
      validate(val) {
        if (!val.trim())        return 'Please enter your full name.';
        if (val.trim().length < 2) return 'Name must be at least 2 characters.';
        return null;
      },
    },
    email: {
      el:      () => form.querySelector('#email'),
      errorEl: () => document.getElementById('email-error'),
      validate(val) {
        if (!val.trim())            return 'Please enter your email address.';
        if (!isValidEmail(val.trim())) return 'Please enter a valid email address.';
        return null;
      },
    },
    message: {
      el:      () => form.querySelector('#message'),
      errorEl: () => document.getElementById('message-error'),
      validate(val) {
        if (!val.trim())          return 'Please write a message.';
        if (val.trim().length < 10) return 'Message must be at least 10 characters.';
        return null;
      },
    },
  };

  /**
   * Validates a single field and updates UI.
   * @param {string} fieldName
   * @returns {boolean} valid
   */
  function validateField(fieldName) {
    const rule    = rules[fieldName];
    const input   = rule.el();
    const errSpan = rule.errorEl();
    if (!input || !errSpan) return true;

    const errorMsg = rule.validate(input.value);
    if (errorMsg) {
      errSpan.textContent = errorMsg;
      input.classList.add('error');
      input.setAttribute('aria-invalid', 'true');
      return false;
    } else {
      errSpan.textContent = '';
      input.classList.remove('error');
      input.setAttribute('aria-invalid', 'false');
      return true;
    }
  }

  // Live validation on blur
  Object.keys(rules).forEach(fieldName => {
    const input = rules[fieldName].el();
    if (!input) return;

    input.addEventListener('blur',  () => validateField(fieldName));
    input.addEventListener('input', () => {
      // Clear error as user types
      const errSpan = rules[fieldName].errorEl();
      if (errSpan && input.classList.contains('error')) {
        validateField(fieldName);
      }
    });
  });

  /* ── Form submit ── */
  form.addEventListener('submit', e => {
    e.preventDefault();

    // Validate all fields
    const validName    = validateField('name');
    const validEmail   = validateField('email');
    const validMessage = validateField('message');

    if (!validName || !validEmail || !validMessage) {
      // Focus first invalid field
      const firstError = form.querySelector('.error');
      if (firstError) firstError.focus();
      return;
    }

    // Simulate async submission
    const submitBtn = form.querySelector('[type="submit"]');
    submitBtn.textContent = 'Sending…';
    submitBtn.disabled    = true;

    setTimeout(() => {
      // Reset form
      form.reset();
      submitBtn.textContent = 'Send Message';
      submitBtn.disabled    = false;

      // Clear all errors & invalid states
      Object.keys(rules).forEach(fieldName => {
        const input   = rules[fieldName].el();
        const errSpan = rules[fieldName].errorEl();
        if (input)   { input.classList.remove('error'); input.removeAttribute('aria-invalid'); }
        if (errSpan)   errSpan.textContent = '';
      });

      // Show success message
      if (successBox) {
        successBox.hidden = false;
        successBox.focus();
        // Auto-hide after 6 seconds
        setTimeout(() => { successBox.hidden = true; }, 6000);
      }
    }, 1200);
  });
}

/* ─── Email regex helper ─────────────────────────────────────── */
/**
 * Basic but solid email validation.
 * @param {string} email
 * @returns {boolean}
 */
function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

/* ============================================================
   8. ACTIVE NAV LINK (highlight based on scroll position)
   ============================================================ */
function initActiveNavLink() {
  const sections  = document.querySelectorAll('section[id], div[id]');
  const navLinks  = document.querySelectorAll('.nav-link');
  const navHeight = () => document.getElementById('navbar')?.offsetHeight || 72;

  function setActive() {
    let current = '';

    sections.forEach(section => {
      const sectionTop = section.offsetTop - navHeight() - 40;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href');
      if (href === `#${current}`) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', setActive, { passive: true });
  setActive(); // run once on load
}

/* ============================================================
   9. FOOTER — dynamic year
   ============================================================ */
function initFooterYear() {
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }
}

/* ============================================================
   10. HERO — trigger fade-in animations
   ============================================================ */
function initHeroAnimations() {
  // Elements with .fade-in are animated via CSS keyframes.
  // Here we ensure they start invisible and begin once DOM is ready.
  document.querySelectorAll('.fade-in').forEach((el, i) => {
    el.style.animationPlayState = 'running';
  });
}

/* ============================================================
   11. NEWSLETTER FORM — simple inline feedback
   ============================================================ */
document.addEventListener('DOMContentLoaded', () => {
  const newsletterForm = document.querySelector('.newsletter-form');
  if (!newsletterForm) return;

  newsletterForm.addEventListener('submit', e => {
    e.preventDefault();
    const input = newsletterForm.querySelector('input[type="email"]');
    if (!input) return;

    if (!isValidEmail(input.value.trim())) {
      input.style.borderColor = '#EF4444';
      input.placeholder = 'Enter a valid email!';
      setTimeout(() => {
        input.style.borderColor = '';
        input.placeholder = 'Your email address';
      }, 2500);
      return;
    }

    const btn = newsletterForm.querySelector('button');
    if (btn) {
      const original = btn.textContent;
      btn.textContent = '✓';
      btn.style.background = '#16A34A';
      input.value = '';
      input.placeholder = 'Thank you for subscribing!';
      setTimeout(() => {
        btn.textContent    = original;
        btn.style.background = '';
        input.placeholder  = 'Your email address';
      }, 3500);
    }
  });
});
