/* ===================================================
   FILTER.JS — Filter & render destinations/hotels
   (ES6 module) — used on Home, Destinations, Hotels pages
   =================================================== */
import { destinations, hotels } from './data.js';
import { formatCurrency, renderStars, isFavorite } from './utils.js';
import { toggleFavorite } from './storage.js';
import { showToast } from './toast.js';

const FACILITY_LABELS = {
  wifi: { icon: 'fa-wifi', label: 'WiFi' },
  pool: { icon: 'fa-person-swimming', label: 'Kolam Renang' },
  breakfast: { icon: 'fa-mug-saucer', label: 'Sarapan' },
  parking: { icon: 'fa-square-parking', label: 'Parkir' },
  pet: { icon: 'fa-paw', label: 'Pet Friendly' },
};

/** Build a destination card HTML string */
export function destinationCardHTML(dest) {
  const fav = isFavorite(dest.id);
  return `
  <article class="dest-card hover-lift" data-reveal="fade-up">
    <div class="dest-media">
      <img src="${dest.image}" alt="${dest.city}, ${dest.country}" loading="lazy" />
      <span class="dest-badge">${dest.badge}</span>
      <button class="fav-btn${fav ? ' active' : ''}" data-fav-id="${dest.id}" aria-label="Simpan ke favorit">
        <i class="fa-solid fa-heart"></i>
      </button>
    </div>
    <div class="dest-body">
      <div class="dest-location"><i class="fa-solid fa-location-dot"></i> ${dest.country}</div>
      <h3 class="dest-name">${dest.city}</h3>
      <div class="dest-rating">
        <span class="stars">${renderStars(dest.rating)}</span>
        <span class="count">${dest.rating} (${dest.reviews.toLocaleString('id-ID')} ulasan)</span>
      </div>
      <div class="dest-footer">
        <div class="dest-price">${formatCurrency(dest.price)}<small>/malam</small></div>
        <a href="pages/hotels.html?dest=${dest.id}" class="btn btn-outline btn-sm">Detail</a>
      </div>
    </div>
  </article>`;
}

/** Build a hotel card HTML string */
export function hotelCardHTML(hotel) {
  const fav = isFavorite(hotel.id);
  const facilityChips = hotel.facilities
    .map((f) => `<span class="facility-chip"><i class="fa-solid ${FACILITY_LABELS[f]?.icon}"></i> ${FACILITY_LABELS[f]?.label}</span>`)
    .join('');
  return `
  <article class="hotel-card" data-reveal="fade-up">
    <div class="hotel-media">
      <img src="${hotel.image}" alt="${hotel.name}" loading="lazy" />
      <button class="fav-btn${fav ? ' active' : ''}" data-fav-id="${hotel.id}" aria-label="Simpan ke favorit">
        <i class="fa-solid fa-heart"></i>
      </button>
    </div>
    <div class="hotel-body">
      <div class="hotel-stars">${'<i class="fa-solid fa-star"></i>'.repeat(hotel.stars)}</div>
      <h3 class="hotel-name">${hotel.name}</h3>
      <div class="hotel-location"><i class="fa-solid fa-location-dot"></i> ${hotel.city}</div>
      <div class="hotel-facilities">${facilityChips}</div>
      <div class="hotel-footer">
        <div class="dest-price">${formatCurrency(hotel.price)}<small>/malam</small></div>
        <a href="booking.html?hotel=${hotel.id}" class="btn btn-primary btn-sm">Pesan</a>
      </div>
    </div>
  </article>`;
}

/** Attach a single delegated click handler for favorite buttons within a container */
export function attachFavoriteHandlers(container) {
  container.addEventListener('click', (e) => {
    const btn = e.target.closest('.fav-btn');
    if (!btn) return;
    const id = btn.dataset.favId;
    const active = toggleFavorite(id);
    btn.classList.toggle('active', active);
    showToast({
      type: active ? 'success' : 'warning',
      title: active ? 'Ditambahkan ke favorit' : 'Dihapus dari favorit',
    });
  });
}

/**
 * Apply current filter state to the destinations dataset and return matches.
 * @param {Object} filters
 */
export function filterDestinations(filters = {}) {
  return destinations.filter((d) => {
    if (filters.country && d.country !== filters.country) return false;
    if (filters.maxPrice && d.price > filters.maxPrice) return false;
    if (filters.minRating && d.rating < filters.minRating) return false;
    if (filters.query && !`${d.city} ${d.country}`.toLowerCase().includes(filters.query.toLowerCase())) return false;
    return true;
  });
}

/**
 * Apply filters to the hotels dataset.
 */
export function filterHotels(filters = {}) {
  return hotels.filter((h) => {
    if (filters.destinationId && h.destinationId !== filters.destinationId) return false;
    if (filters.maxPrice && h.price > filters.maxPrice) return false;
    if (filters.minStars && h.stars < filters.minStars) return false;
    if (filters.facilities && filters.facilities.length) {
      const hasAll = filters.facilities.every((f) => h.facilities.includes(f));
      if (!hasAll) return false;
    }
    return true;
  });
}

/** Wire up a generic filter panel (price range + checkboxes) to a render callback */
export function initFilterPanel(panelSelector, onChange) {
  const panel = document.querySelector(panelSelector);
  if (!panel) return;

  const priceRange = panel.querySelector('[name="maxPrice"]');
  const priceLabel = panel.querySelector('[data-price-label]');
  const checkboxes = panel.querySelectorAll('input[type="checkbox"]');
  const starInputs = panel.querySelectorAll('input[name="stars"]');

  function collect() {
    const facilities = Array.from(checkboxes)
      .filter((cb) => cb.checked && cb.dataset.facility)
      .map((cb) => cb.dataset.facility);
    const countryEl = panel.querySelector('input[name="country"]:checked');
    const starEl = panel.querySelector('input[name="stars"]:checked');
    return {
      maxPrice: priceRange ? Number(priceRange.value) : undefined,
      facilities,
      country: countryEl ? countryEl.value : undefined,
      minStars: starEl ? Number(starEl.value) : undefined,
    };
  }

  priceRange?.addEventListener('input', () => {
    if (priceLabel) priceLabel.textContent = formatCurrency(Number(priceRange.value));
    onChange(collect());
  });

  checkboxes.forEach((cb) => cb.addEventListener('change', () => onChange(collect())));
  starInputs.forEach((s) => s.addEventListener('change', () => onChange(collect())));
  panel.querySelectorAll('input[name="country"]').forEach((r) => r.addEventListener('change', () => onChange(collect())));

  panel.querySelector('[data-reset-filter]')?.addEventListener('click', () => {
    panel.querySelectorAll('input[type="checkbox"]').forEach((cb) => { cb.checked = false; });
    panel.querySelectorAll('input[type="radio"]').forEach((r) => { r.checked = false; });
    if (priceRange) {
      priceRange.value = priceRange.max;
      if (priceLabel) priceLabel.textContent = formatCurrency(Number(priceRange.max));
    }
    onChange({});
  });
}
