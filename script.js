/* =============================================
   John's Meat Shop — script.js
   ============================================= */

// Gallery images — filenames inside the images/ folder
const galleryImages = [
  "shop-meat-cuts.jpg",
  "istockphoto-1315903639-612x612.jpg",
  "deli meats.jpg",
];

// --- Gallery ---
function buildGallery() {
  const grid = document.getElementById('galleryGrid');
  if (!grid || galleryImages.length === 0) return;

  galleryImages.forEach((filename, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View photo ${i + 1}`);

    const img = document.createElement('img');
    img.src     = `images/${filename}`;
    img.alt     = `John's Meat Shop photo ${i + 1}`;
    img.loading = 'lazy';

    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(`images/${filename}`));
    item.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') openLightbox(`images/${filename}`); });
    grid.appendChild(item);
  });
}

// --- Lightbox ---
function openLightbox(src) {
  const lb  = document.getElementById('lightbox');
  lb.querySelector('img').src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeLightbox() {
  document.getElementById('lightbox').classList.remove('open');
  document.body.style.overflow = '';
}

// --- Mobile nav ---
function toggleNav() {
  document.getElementById('navLinks').classList.toggle('open');
}
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => document.getElementById('navLinks').classList.remove('open'));
});

// --- Scroll spy ---
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const links    = document.querySelectorAll('.nav-links a[href^="#"]');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const id = e.target.id;
        links.forEach(l => l.classList.toggle('active', l.getAttribute('href') === `#${id}`));
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });
  sections.forEach(s => obs.observe(s));
}

// --- Scroll reveal ---
function initReveal() {
  const targets = document.querySelectorAll('.menu-card, .review-card, .rating-card, .social-card, .contact-item, .gallery-item');
  const obs = new IntersectionObserver(entries => {
    entries.forEach((e, idx) => {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  targets.forEach((el, i) => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    obs.observe(el);
  });
}

// --- Init ---
document.addEventListener('DOMContentLoaded', () => {
  buildGallery();
  initScrollSpy();
  initReveal();

  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === e.currentTarget) closeLightbox();
  });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeLightbox(); });
});
