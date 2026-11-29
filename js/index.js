/* ============================================
   Erotic Lencería — index.js
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
  initAgeGate();
  initHeaderScroll();
  initMobileNav();
  initFooterYear();
});

function initAgeGate() {
  const gate = document.getElementById('ageGate');
  const btnYes = document.getElementById('ageYes');
  const btnNo = document.getElementById('ageNo');
  if (!gate) return;

  const STORAGE_KEY = 'erotic_edad_confirmada';
  const yaConfirmado = sessionStorage.getItem(STORAGE_KEY) === 'true';

  if (yaConfirmado) {
    gate.setAttribute('hidden', '');
  } else {
    document.body.style.overflow = 'hidden';
  }

  btnYes?.addEventListener('click', () => {
    sessionStorage.setItem(STORAGE_KEY, 'true');
    gate.setAttribute('hidden', '');
    document.body.style.overflow = '';
  });

  btnNo?.addEventListener('click', () => {
    window.location.href = 'https://www.google.com';
  });
}

function initHeaderScroll() {
  const header = document.getElementById('siteHeader');
  if (!header) return;
  const toggleScrolled = () => header.classList.toggle('is-scrolled', window.scrollY > 12);
  toggleScrolled();
  window.addEventListener('scroll', toggleScrolled, { passive: true });
}

function initMobileNav() {
  const toggle = document.getElementById('navToggle');
  const nav = document.getElementById('mainNav');
  if (!toggle || !nav) return;

  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });

  nav.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      nav.classList.remove('is-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

function initFooterYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}