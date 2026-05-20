/* =============================================
   John's Meat Shop — script.js
   ============================================= */

// =============================================
// GALLERY CONFIGURATION
// =============================================
// Step 1: Add your image files to the "images/" folder
// Step 2: Add the filenames to this array (just the filename, not the path)
//
// Example:
//   const galleryImages = [
//     "meatballs.jpg",
//     "veal-cutlets.jpg",
//     "shop-front.jpg",
//     "chicken-cutlets.jpg",
//   ];

const galleryImages = [
  // Add your image filenames here
];

// =============================================
// Gallery Builder
// =============================================
function buildGallery() {
  const grid  = document.getElementById('galleryGrid');
  const empty = document.getElementById('galleryEmpty');

  if (!grid) return;

  if (galleryImages.length === 0) {
    empty.style.display = 'block';
    return;
  }

  empty.style.display = 'none';

  galleryImages.forEach((filename, i) => {
    const item = document.createElement('div');
    item.className = 'gallery-item reveal';
    item.setAttribute('role', 'button');
    item.setAttribute('tabindex', '0');
    item.setAttribute('aria-label', `View photo ${i + 1}`);

    const img = document.createElement('img');
    img.src     = `images/${filename}`;
    img.alt     = `John's Meat Shop — photo ${i + 1}`;
    img.loading = 'lazy';

    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(`images/${filename}`, i));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') openLightbox(`images/${filename}`, i);
    });

    grid.appendChild(item);
  });
}

// =============================================
// Lightbox
// =============================================
let currentLightboxIndex = 0;

function openLightbox(src, index) {
  currentLightboxIndex = index ?? 0;
  const lb  = document.getElementById('lightbox');
  const img = lb.querySelector('img');
  img.src = src;
  lb.classList.add('open');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  const lb = document.getElementById('lightbox');
  lb.classList.remove('open');
  document.body.style.overflow = '';
}

// =============================================
// Nav Toggle (mobile)
// =============================================
function toggleNav() {
  const links = document.getElementById('navLinks');
  links.classList.toggle('open');
}

// Close nav when a link is clicked
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => {
    document.getElementById('navLinks').classList.remove('open');
  });
});

// =============================================
// Scroll Spy — highlight active nav link
// =============================================
function initScrollSpy() {
  const sections  = document.querySelectorAll('section[id]');
  const navLinks  = document.querySelectorAll('.nav-links a[href^="#"]');

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        navLinks.forEach(link => {
          link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
        });
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  sections.forEach(s => obs.observe(s));
}

// =============================================
// Scroll Reveal — fade elements into view
// =============================================
function initReveal() {
  const targets = document.querySelectorAll(
    '.menu-card, .rating-card, .social-card, .contact-item, .feature, .gallery-item'
  );

  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  targets.forEach((el, i) => {
    if (!el.classList.contains('reveal')) el.classList.add('reveal');
    el.style.transitionDelay = `${(i % 4) * 0.08}s`;
    obs.observe(el);
  });
}

// =============================================
// Init
// =============================================
document.addEventListener('DOMContentLoaded', () => {
  buildGallery();
  initScrollSpy();
  initReveal();

  // Lightbox backdrop click
  document.getElementById('lightbox').addEventListener('click', (e) => {
    if (e.target === e.currentTarget || e.target.tagName !== 'IMG') closeLightbox();
  });

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeLightbox();
  });
});
