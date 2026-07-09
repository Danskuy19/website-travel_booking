/* ===================================================
   GALLERY.JS — Masonry gallery + Lightbox (ES6 module)
   =================================================== */
import { galleryImages } from './data.js';

export function renderGallery(gridSelector = '#galleryGrid') {
  const grid = document.querySelector(gridSelector);
  if (!grid) return;

  grid.innerHTML = galleryImages
    .map(
      (img, i) => `
    <div class="gallery-item" data-index="${i}" data-reveal="scale">
      <img src="${img.src}" alt="${img.caption}" loading="lazy" />
      <div class="gallery-overlay"><i class="fa-solid fa-magnifying-glass-plus"></i></div>
    </div>`
    )
    .join('');

  initLightbox(grid);
}

function initLightbox(grid) {
  let lightbox = document.querySelector('.lightbox');
  if (!lightbox) {
    lightbox = document.createElement('div');
    lightbox.className = 'lightbox';
    lightbox.innerHTML = `
      <button class="lightbox-close" aria-label="Tutup"><i class="fa-solid fa-xmark"></i></button>
      <button class="lightbox-nav prev" aria-label="Sebelumnya"><i class="fa-solid fa-chevron-left"></i></button>
      <img src="" alt="" />
      <button class="lightbox-nav next" aria-label="Berikutnya"><i class="fa-solid fa-chevron-right"></i></button>
    `;
    document.body.appendChild(lightbox);
  }

  const imgEl = lightbox.querySelector('img');
  let currentIndex = 0;

  function open(index) {
    currentIndex = index;
    imgEl.src = galleryImages[currentIndex].src;
    imgEl.alt = galleryImages[currentIndex].caption;
    lightbox.classList.add('show');
    document.body.style.overflow = 'hidden';
  }

  function close() {
    lightbox.classList.remove('show');
    document.body.style.overflow = '';
  }

  function step(delta) {
    currentIndex = (currentIndex + delta + galleryImages.length) % galleryImages.length;
    imgEl.src = galleryImages[currentIndex].src;
    imgEl.alt = galleryImages[currentIndex].caption;
  }

  grid.addEventListener('click', (e) => {
    const item = e.target.closest('.gallery-item');
    if (!item) return;
    open(Number(item.dataset.index));
  });

  lightbox.querySelector('.lightbox-close').addEventListener('click', close);
  lightbox.querySelector('.lightbox-nav.prev').addEventListener('click', () => step(-1));
  lightbox.querySelector('.lightbox-nav.next').addEventListener('click', () => step(1));
  lightbox.addEventListener('click', (e) => {
    if (e.target === lightbox) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lightbox.classList.contains('show')) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'Escape') close();
  });
}
