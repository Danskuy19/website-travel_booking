/* ===================================================
   SLIDER.JS — Hero slider + Testimonial slider (ES6 module)
   =================================================== */

/**
 * Generic auto-rotating slide controller.
 * @param {Object} opts
 * @param {NodeListOf<Element>} opts.slides
 * @param {NodeListOf<Element>} opts.dots
 * @param {number} opts.interval ms between transitions
 * @param {Function} [opts.onChange] callback(index)
 */
function createSlider({ slides, dots, interval = 5000, onChange }) {
  let current = 0;
  let timer = null;

  function goTo(index) {
    slides[current]?.classList.remove('active');
    dots[current]?.classList.remove('active');
    current = (index + slides.length) % slides.length;
    slides[current]?.classList.add('active');
    dots[current]?.classList.add('active');
    if (onChange) onChange(current);
  }

  function next() {
    goTo(current + 1);
  }

  function start() {
    stop();
    timer = setInterval(next, interval);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      start(); // reset autoplay timer on manual interaction
    });
  });

  if (slides.length) {
    goTo(0);
    start();
  }

  return { goTo, next, start, stop };
}

/** Initialize the hero background image slider */
export function initHeroSlider() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots = document.querySelectorAll('.hero-dots .hero-dot');
  if (!slides.length) return null;
  return createSlider({ slides, dots, interval: 6000 });
}

/** Initialize the testimonials slider (translateX track based) */
export function initTestimonialSlider() {
  const track = document.querySelector('.testimonial-track');
  const dotsWrap = document.querySelector('.testimonial-dots');
  if (!track) return null;

  const slideCount = track.children.length;
  const dots = dotsWrap ? Array.from(dotsWrap.children) : [];
  let current = 0;
  let timer = null;

  function render() {
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => d.classList.toggle('active', i === current));
  }

  function goTo(index) {
    current = (index + slideCount) % slideCount;
    render();
  }

  function next() {
    goTo(current + 1);
  }

  function start() {
    stop();
    timer = setInterval(next, 5500);
  }

  function stop() {
    if (timer) clearInterval(timer);
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      goTo(i);
      start();
    });
  });

  render();
  start();

  // pause on hover for readability
  const wrapper = document.querySelector('.testimonial-slider');
  wrapper?.addEventListener('mouseenter', stop);
  wrapper?.addEventListener('mouseleave', start);

  return { goTo, next, start, stop };
}
