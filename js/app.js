/* ===================================================
   APP.JS — Main application bootstrap (ES6 module)
   Wires together every feature module on page load.
   =================================================== */
import { getTheme, setTheme } from './storage.js';
import { throttle, isNotEmpty, isValidEmail, escapeHTML } from './utils.js';
import { showToast } from './toast.js';
import { initCounters } from './counter.js';
import { initHeroSlider, initTestimonialSlider } from './slider.js';
import { initSearchForm, initQuickSearch } from './search.js';
import { destinationCardHTML, hotelCardHTML, attachFavoriteHandlers } from './filter.js';
import { destinations, hotels, testimonials, faqs } from './data.js';
import { renderGallery } from './gallery.js';
import { initBookingForm, renderBookingHistory } from './booking.js';
import { initWeatherWidget } from './weather.js';

/* ---------------- PRELOADER ---------------- */
function initPreloader() {
  const preloader = document.querySelector('.preloader');
  if (!preloader) return;
  window.addEventListener('load', () => {
    setTimeout(() => preloader.classList.add('loaded'), 400);
  });
}

/* ---------------- DARK MODE ---------------- */
function initDarkMode() {
  const toggle = document.querySelector('#themeToggle');
  const root = document.body;
  const saved = getTheme();
  if (saved === 'dark') root.setAttribute('data-theme', 'dark');

  toggle?.addEventListener('click', () => {
    const isDark = root.getAttribute('data-theme') === 'dark';
    if (isDark) {
      root.removeAttribute('data-theme');
      setTheme('light');
    } else {
      root.setAttribute('data-theme', 'dark');
      setTheme('dark');
    }
  });
}

/* ---------------- NAVBAR (sticky + scroll color change) ---------------- */
function initNavbar() {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  const isTransparentHero = navbar.dataset.transparentHero === 'true';

  function onScroll() {
    if (window.scrollY > 60) {
      navbar.classList.add('scrolled');
      navbar.classList.remove('transparent');
    } else if (isTransparentHero) {
      navbar.classList.remove('scrolled');
      navbar.classList.add('transparent');
    }
  }

  if (isTransparentHero) navbar.classList.add('transparent');
  onScroll();
  window.addEventListener('scroll', throttle(onScroll, 100));

  // Mobile hamburger
  const hamburger = document.querySelector('.hamburger');
  const navMenu = document.querySelector('.nav-menu');
  hamburger?.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu?.classList.toggle('mobile-open');
  });

  navMenu?.querySelectorAll('.nav-link').forEach((link) =>
    link.addEventListener('click', () => {
      hamburger?.classList.remove('active');
      navMenu.classList.remove('mobile-open');
    })
  );
}

/* ---------------- SCROLL PROGRESS BAR ---------------- */
function initScrollProgress() {
  const bar = document.querySelector('.scroll-progress');
  if (!bar) return;
  function update() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = `${percent}%`;
  }
  update();
  window.addEventListener('scroll', throttle(update, 50));
}

/* ---------------- BACK TO TOP ---------------- */
function initBackToTop() {
  const btn = document.querySelector('.back-to-top');
  if (!btn) return;
  window.addEventListener(
    'scroll',
    throttle(() => btn.classList.toggle('show', window.scrollY > 500), 150)
  );
  btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

/* ---------------- SCROLL REVEAL (IntersectionObserver) ---------------- */
function initScrollReveal() {
  const targets = document.querySelectorAll('[data-reveal]');
  if (!targets.length) return;
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((t) => observer.observe(t));
}

/** Re-run scroll reveal for dynamically injected cards */
export function observeNewReveals(container) {
  const targets = container.querySelectorAll('[data-reveal]');
  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );
  targets.forEach((t) => observer.observe(t));
}

/* ---------------- CUSTOM CURSOR (desktop only) ---------------- */
function initCustomCursor() {
  if (window.matchMedia('(pointer: coarse)').matches) return; // skip on touch devices
  const dot = document.querySelector('.cursor-dot');
  const ring = document.querySelector('.cursor-ring');
  if (!dot || !ring) return;

  let ringX = 0;
  let ringY = 0;

  window.addEventListener('mousemove', (e) => {
    dot.style.left = `${e.clientX}px`;
    dot.style.top = `${e.clientY}px`;
    ringX = e.clientX;
    ringY = e.clientY;
  });

  function animateRing() {
    ring.style.left = `${ringX}px`;
    ring.style.top = `${ringY}px`;
    requestAnimationFrame(animateRing);
  }
  animateRing();

  document.querySelectorAll('a, button, input, .hover-lift, .dest-card, .hotel-card').forEach((el) => {
    el.addEventListener('mouseenter', () => ring.classList.add('active'));
    el.addEventListener('mouseleave', () => ring.classList.remove('active'));
  });
}

/* ---------------- OFFLINE DETECTION ---------------- */
function initOfflineDetection() {
  const banner = document.querySelector('.offline-banner');
  if (!banner) return;
  function update() {
    banner.classList.toggle('show', !navigator.onLine);
  }
  window.addEventListener('online', () => {
    update();
    showToast({ type: 'success', title: 'Koneksi kembali online' });
  });
  window.addEventListener('offline', () => {
    update();
    showToast({ type: 'error', title: 'Anda sedang offline' });
  });
  update();
}

/* ---------------- RIPPLE EFFECT ON BUTTONS ---------------- */
function initRipple() {
  document.querySelectorAll('.btn').forEach((btn) => {
    btn.classList.add('ripple');
    btn.addEventListener('click', function createRipple(e) {
      const rect = this.getBoundingClientRect();
      const circle = document.createElement('span');
      const size = Math.max(rect.width, rect.height);
      circle.className = 'ripple-effect';
      circle.style.width = circle.style.height = `${size}px`;
      circle.style.left = `${e.clientX - rect.left - size / 2}px`;
      circle.style.top = `${e.clientY - rect.top - size / 2}px`;
      this.appendChild(circle);
      setTimeout(() => circle.remove(), 600);
    });
  });
}

/* ---------------- LOGIN MODAL (dummy) ---------------- */
function initLoginModal() {
  const overlay = document.querySelector('#loginModal');
  const openBtns = document.querySelectorAll('[data-open-login]');
  if (!overlay) return;

  const open = () => overlay.classList.add('show');
  const close = () => overlay.classList.remove('show');

  openBtns.forEach((btn) => btn.addEventListener('click', open));
  overlay.querySelector('.modal-close')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  const form = overlay.querySelector('#loginForm');
  form?.addEventListener('submit', (e) => {
    e.preventDefault();
    const email = form.querySelector('[name="email"]');
    if (!isValidEmail(email.value)) {
      email.classList.add('is-invalid');
      return;
    }
    email.classList.remove('is-invalid');
    close();
    showToast({ type: 'success', title: 'Login berhasil (dummy)', message: `Selamat datang, ${email.value}` });
    form.reset();
  });
}

/* ---------------- FAQ ACCORDION ---------------- */
function renderFAQ() {
  const wrap = document.querySelector('#faqAccordion');
  if (!wrap) return;
  wrap.innerHTML = faqs
    .map(
      (f, i) => `
    <div class="faq-item" data-reveal="fade-up">
      <div class="faq-question" data-faq-toggle="${i}">${escapeHTML(f.q)} <i class="fa-solid fa-plus"></i></div>
      <div class="faq-answer"><p>${escapeHTML(f.a)}</p></div>
    </div>`
    )
    .join('');

  wrap.querySelectorAll('.faq-item').forEach((item) => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    question.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      wrap.querySelectorAll('.faq-item.open').forEach((openItem) => {
        openItem.classList.remove('open');
        openItem.querySelector('.faq-answer').style.maxHeight = null;
      });
      if (!isOpen) {
        item.classList.add('open');
        answer.style.maxHeight = `${answer.scrollHeight}px`;
      }
    });
  });
  initScrollReveal();
}

/* ---------------- NEWSLETTER FORM ---------------- */
function initNewsletterForm() {
  document.querySelectorAll('.newsletter-form').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = form.querySelector('input[type="email"]');
      if (!isValidEmail(input.value)) {
        showToast({ type: 'error', title: 'Email tidak valid' });
        return;
      }
      showToast({ type: 'success', title: 'Berlangganan berhasil!', message: 'Terima kasih telah bergabung.' });
      form.reset();
    });
  });
}

/* ---------------- CONTACT FORM ---------------- */
function initContactForm() {
  const form = document.querySelector('#contactForm');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = form.querySelector('[name="name"]');
    const email = form.querySelector('[name="email"]');
    const message = form.querySelector('[name="message"]');
    let valid = true;

    [name, email, message].forEach((el) => el.classList.remove('is-invalid'));

    if (!isNotEmpty(name.value)) { name.classList.add('is-invalid'); valid = false; }
    if (!isValidEmail(email.value)) { email.classList.add('is-invalid'); valid = false; }
    if (!isNotEmpty(message.value)) { message.classList.add('is-invalid'); valid = false; }

    if (!valid) {
      showToast({ type: 'error', title: 'Form belum lengkap' });
      return;
    }

    showToast({ type: 'success', title: 'Pesan terkirim!', message: 'Tim kami akan segera menghubungi Anda.' });
    form.reset();
  });
}

/* ---------------- COUNTDOWN PROMO ---------------- */
function initCountdown() {
  const el = document.querySelector('#promoCountdown');
  if (!el) return;
  const target = new Date();
  target.setDate(target.getDate() + 3); // demo: 3 days from now

  function update() {
    const now = new Date();
    const diff = target - now;
    if (diff <= 0) {
      el.innerHTML = '<span>Promo berakhir</span>';
      return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const m = Math.floor((diff / (1000 * 60)) % 60);
    const s = Math.floor((diff / 1000) % 60);
    el.innerHTML = `
      <div class="countdown-box"><span class="num">${d}</span><span class="label">Hari</span></div>
      <div class="countdown-box"><span class="num">${String(h).padStart(2, '0')}</span><span class="label">Jam</span></div>
      <div class="countdown-box"><span class="num">${String(m).padStart(2, '0')}</span><span class="label">Menit</span></div>
      <div class="countdown-box"><span class="num">${String(s).padStart(2, '0')}</span><span class="label">Detik</span></div>`;
  }
  update();
  setInterval(update, 1000);
}

/* ---------------- CURRENCY CONVERTER (static demo rates) ---------------- */
function initCurrencyConverter() {
  const wrap = document.querySelector('#currencyConverter');
  if (!wrap) return;
  const RATES = { IDR: 1, USD: 15750, EUR: 17050, SGD: 11650, JPY: 104 };

  const amountInput = wrap.querySelector('[name="amount"]');
  const fromSelect = wrap.querySelector('[name="from"]');
  const toSelect = wrap.querySelector('[name="to"]');
  const resultEl = wrap.querySelector('[data-convert-result]');

  function convert() {
    const amount = Number(amountInput.value) || 0;
    const fromRate = RATES[fromSelect.value] || 1;
    const toRate = RATES[toSelect.value] || 1;
    const idrValue = amount * fromRate;
    const result = idrValue / toRate;
    resultEl.textContent = `${result.toLocaleString('id-ID', { maximumFractionDigits: 2 })} ${toSelect.value}`;
  }

  [amountInput, fromSelect, toSelect].forEach((el) => el?.addEventListener('input', convert));
  convert();
}

/* ---------------- RENDER DUMMY LISTS (home page sections) ---------------- */
function renderHomeSections() {
  const destGrid = document.querySelector('#destinationsGrid');
  if (destGrid) {
    destGrid.innerHTML = destinations.slice(0, 8).map(destinationCardHTML).join('');
    attachFavoriteHandlers(destGrid);
    observeNewReveals(destGrid);
  }

  const hotelGrid = document.querySelector('#hotelsGrid');
  if (hotelGrid) {
    hotelGrid.innerHTML = hotels.slice(0, 6).map(hotelCardHTML).join('');
    attachFavoriteHandlers(hotelGrid);
    observeNewReveals(hotelGrid);
  }

  const testimonialTrack = document.querySelector('.testimonial-track');
  if (testimonialTrack) {
    testimonialTrack.innerHTML = testimonials
      .map(
        (t) => `
      <div class="testimonial-slide">
        <div class="testimonial-card">
          <div class="testimonial-avatar"><img src="${t.avatar}" alt="${t.name}" /></div>
          <div class="testimonial-stars">${'<i class="fa-solid fa-star"></i>'.repeat(t.rating)}</div>
          <p class="testimonial-quote">&ldquo;${t.quote}&rdquo;</p>
          <div class="testimonial-name">${t.name}</div>
          <div class="testimonial-country">${t.country}</div>
        </div>
      </div>`
      )
      .join('');
    const dotsWrap = document.querySelector('.testimonial-dots');
    if (dotsWrap) {
      dotsWrap.innerHTML = testimonials.map(() => '<span class="hero-dot"></span>').join('');
    }
  }
}

/* ---------------- KEYBOARD SHORTCUT HINT + MISC INIT ---------------- */
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initDarkMode();
  initNavbar();
  initScrollProgress();
  initBackToTop();
  initCustomCursor();
  initOfflineDetection();
  initLoginModal();
  initNewsletterForm();
  initContactForm();
  initCountdown();
  initCurrencyConverter();
  initWeatherWidget();

  renderHomeSections();
  initScrollReveal();
  initCounters();
  initHeroSlider();
  initTestimonialSlider();
  initSearchForm();
  initQuickSearch();
  initRipple();
  renderFAQ();

  renderGallery();
  initBookingForm();
  renderBookingHistory();

  document.body.classList.add('page-enter');
});
