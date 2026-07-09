/* ===================================================
   UTILS.JS — Reusable helper functions (ES6 module)
   =================================================== */

/** Format a number as Indonesian Rupiah currency */
export function formatCurrency(amount, currency = 'IDR') {
  try {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch {
    return `${currency} ${amount}`;
  }
}

/** Format a date string (YYYY-MM-DD) into a readable label */
export function formatDate(dateStr) {
  if (!dateStr) return '-';
  const date = new Date(dateStr);
  if (Number.isNaN(date.getTime())) return dateStr;
  return date.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

/** Generate a short unique id */
export function uid(prefix = 'id') {
  return `${prefix}_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
}

/** Debounce a function call */
export function debounce(fn, delay = 300) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/** Throttle a function call (used for scroll/mousemove listeners) */
export function throttle(fn, limit = 100) {
  let waiting = false;
  return (...args) => {
    if (!waiting) {
      fn(...args);
      waiting = true;
      setTimeout(() => { waiting = false; }, limit);
    }
  };
}

/** Basic email validation */
export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

/** Basic Indonesian phone number validation (08xx / +62xx, 9-14 digits) */
export function isValidPhone(phone) {
  return /^(\+62|62|0)8[1-9][0-9]{7,11}$/.test(phone.replace(/[\s-]/g, ''));
}

/** Ensure a string is not empty after trimming */
export function isNotEmpty(value) {
  return typeof value === 'string' && value.trim().length > 0;
}

/** Clamp a number between min and max */
export function clamp(num, min, max) {
  return Math.min(Math.max(num, min), max);
}

/** Render a row of star icons (Font Awesome) for a given rating out of 5 */
export function renderStars(rating) {
  const full = Math.floor(rating);
  const half = rating - full >= 0.5;
  let html = '';
  for (let i = 0; i < full; i += 1) html += '<i class="fa-solid fa-star"></i>';
  if (half) html += '<i class="fa-solid fa-star-half-stroke"></i>';
  const empty = 5 - full - (half ? 1 : 0);
  for (let i = 0; i < empty; i += 1) html += '<i class="fa-regular fa-star"></i>';
  return html;
}

/** Escape HTML to avoid injection when rendering user input */
export function escapeHTML(str = '') {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

/** Number counter animation helper (used by counter.js) */
export function animateValue(el, start, end, duration = 1800, suffix = '') {
  const startTime = performance.now();
  function tick(now) {
    const progress = clamp((now - startTime) / duration, 0, 1);
    const eased = 1 - (1 - progress) ** 3; // ease-out-cubic
    const value = Math.floor(start + (end - start) * eased);
    el.textContent = value.toLocaleString('id-ID') + suffix;
    if (progress < 1) requestAnimationFrame(tick);
  }
  requestAnimationFrame(tick);
}

/** Query the number of nights between two date strings */
export function nightsBetween(checkIn, checkOut) {
  const inDate = new Date(checkIn);
  const outDate = new Date(checkOut);
  const diff = outDate - inDate;
  if (Number.isNaN(diff) || diff <= 0) return 0;
  return Math.round(diff / (1000 * 60 * 60 * 24));
}
