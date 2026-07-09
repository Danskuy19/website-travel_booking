/* ===================================================
   COUNTER.JS — Animated statistic counters (ES6 module)
   =================================================== */
import { animateValue } from './utils.js';

/**
 * Watches elements with [data-count-to] and animates their number
 * from 0 to the target once they scroll into view.
 */
export function initCounters() {
  const counters = document.querySelectorAll('[data-count-to]');
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const el = entry.target;
        const target = Number(el.dataset.countTo) || 0;
        const suffix = el.dataset.countSuffix || '';
        animateValue(el, 0, target, 1800, suffix);
        obs.unobserve(el);
      });
    },
    { threshold: 0.4 }
  );

  counters.forEach((el) => observer.observe(el));
}
