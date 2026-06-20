/* ════════════════════════════════════════
   WE ACADEMY — main.js
════════════════════════════════════════ */

/* ── Hero load ── */
window.addEventListener('load', () => {
  document.querySelector('.hero')?.classList.add('hero--loaded');
});

/* ── Nav scroll state ── */
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 40);
}, { passive: true });

/* ── Mobile menu ── */
const burger    = document.getElementById('burger');
const mobileMenu = document.getElementById('mobileMenu');
const mobileLinks = mobileMenu?.querySelectorAll('.mobile-menu__link');

function toggleMenu(open) {
  const isOpen = open ?? burger.getAttribute('aria-expanded') !== 'true';
  burger.setAttribute('aria-expanded', String(isOpen));
  mobileMenu.classList.toggle('open', isOpen);
  mobileMenu.setAttribute('aria-hidden', String(!isOpen));
  document.body.style.overflow = isOpen ? 'hidden' : '';
}

burger?.addEventListener('click', () => toggleMenu());

mobileLinks?.forEach(link => {
  link.addEventListener('click', () => toggleMenu(false));
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && mobileMenu?.classList.contains('open')) toggleMenu(false);
});

/* ── Scroll reveal ── */
const revealEls = document.querySelectorAll('.reveal');

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const idx = parseFloat(el.dataset.revealIdx || 0);
    el.style.transitionDelay = `${idx * 0.07}s`;
    el.classList.add('in-view');
    observer.unobserve(el);
  });
}, { threshold: 0.1, rootMargin: '0px 0px -32px 0px' });

revealEls.forEach(el => {
  const siblings = el.parentElement
    ? [...el.parentElement.querySelectorAll('.reveal')]
    : [];
  el.dataset.revealIdx = siblings.indexOf(el);
  observer.observe(el);
});

/* ── Accordion ── */
const accHeaders = document.querySelectorAll('.acc-header');

accHeaders.forEach(header => {
  header.addEventListener('click', () => {
    const item    = header.closest('.acc-item');
    const isOpen  = header.getAttribute('aria-expanded') === 'true';

    // Close all
    accHeaders.forEach(h => {
      h.setAttribute('aria-expanded', 'false');
      h.closest('.acc-item')?.classList.remove('open');
    });

    // Open clicked if it was closed
    if (!isOpen) {
      header.setAttribute('aria-expanded', 'true');
      item?.classList.add('open');
    }
  });
});

/* ── Smooth anchor scroll ── */
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = nav ? nav.offsetHeight : 72;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

/* ── Newsletter form ── */
const nlForm    = document.getElementById('newsletterForm');
const nlInput   = document.getElementById('nlEmail');
const nlError   = document.getElementById('nlError');
const nlSuccess = document.getElementById('nlSuccess');

function isValidEmail(e) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e); }

nlInput?.addEventListener('input', () => {
  if (isValidEmail(nlInput.value.trim())) nlError?.classList.remove('visible');
});

nlForm?.addEventListener('submit', e => {
  e.preventDefault();
  const email = nlInput?.value.trim();
  if (!isValidEmail(email)) {
    nlError?.classList.add('visible');
    nlInput?.focus();
    return;
  }
  nlError?.classList.remove('visible');
  nlForm.style.opacity = '0';
  nlForm.style.transition = 'opacity 0.4s ease';
  setTimeout(() => {
    nlForm.style.display = 'none';
    if (nlSuccess) {
      nlSuccess.style.display = 'block';
      nlSuccess.style.opacity = '0';
      requestAnimationFrame(() => {
        nlSuccess.style.transition = 'opacity 0.6s ease';
        nlSuccess.style.opacity = '1';
      });
    }
  }, 400);
  /*
   * Connect to Formspree, Netlify Forms, or your API:
   * fetch('https://formspree.io/f/YOUR_ID', {
   *   method: 'POST',
   *   headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
   *   body: JSON.stringify({ email })
   * });
   */
});

/* ── Parallax on quote section ── */
const quoteSection = document.querySelector('.quote-section');
if (quoteSection && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  window.addEventListener('scroll', () => {
    const rect = quoteSection.getBoundingClientRect();
    if (rect.top > window.innerHeight || rect.bottom < 0) return;
    const progress = -rect.top / (window.innerHeight + rect.height);
    const shift = progress * 28;
    quoteSection.querySelectorAll('.wc-blob').forEach(b => {
      b.style.transform = `translateY(${shift}px)`;
    });
  }, { passive: true });
}
