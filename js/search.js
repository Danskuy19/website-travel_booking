/* ===================================================
   SEARCH.JS — Search form validation, autocomplete,
   quick search modal (Ctrl+K) (ES6 module)
   =================================================== */
import { destinations } from './data.js';
import { isNotEmpty, debounce, escapeHTML } from './utils.js';
import { addSearchHistory, getSearchHistory } from './storage.js';
import { showToast } from './toast.js';

/** Show a field error state with a message */
function setFieldError(group, message) {
  group.classList.add('error');
  const errorEl = group.querySelector('.field-error');
  if (errorEl) errorEl.textContent = message;
  group.classList.add('shake');
  setTimeout(() => group.classList.remove('shake'), 400);
}

function clearFieldError(group) {
  group.classList.remove('error');
}

/** Validate the hero search booking form */
function validateSearchForm(form) {
  let valid = true;
  const destInput = form.querySelector('[name="destination"]');
  const checkIn = form.querySelector('[name="checkin"]');
  const checkOut = form.querySelector('[name="checkout"]');
  const guests = form.querySelector('[name="guests"]');

  [destInput, checkIn, checkOut, guests].forEach((el) => {
    if (el) clearFieldError(el.closest('.field-group'));
  });

  if (destInput && !isNotEmpty(destInput.value)) {
    setFieldError(destInput.closest('.field-group'), 'Pilih destinasi terlebih dahulu');
    valid = false;
  }

  if (checkIn && checkOut && checkIn.value && checkOut.value) {
    if (new Date(checkOut.value) <= new Date(checkIn.value)) {
      setFieldError(checkOut.closest('.field-group'), 'Check-out harus setelah check-in');
      valid = false;
    }
  }

  if (checkIn && !checkIn.value) {
    setFieldError(checkIn.closest('.field-group'), 'Pilih tanggal check-in');
    valid = false;
  }

  if (checkOut && !checkOut.value) {
    setFieldError(checkOut.closest('.field-group'), 'Pilih tanggal check-out');
    valid = false;
  }

  if (guests && (!guests.value || Number(guests.value) < 1)) {
    setFieldError(guests.closest('.field-group'), 'Jumlah tamu minimal 1');
    valid = false;
  }

  return valid;
}

/** Render autocomplete suggestion list for a text input */
function attachAutocomplete(input, list, items, getLabel) {
  let activeIndex = -1;

  function render(filtered) {
    if (!filtered.length) {
      list.classList.remove('show');
      list.innerHTML = '';
      return;
    }
    list.innerHTML = filtered
      .map(
        (item, i) => `
        <div class="autocomplete-item${i === activeIndex ? ' highlight' : ''}" data-value="${escapeHTML(getLabel(item))}" data-index="${i}">
          <i class="fa-solid fa-location-dot"></i> ${escapeHTML(getLabel(item))}
        </div>`
      )
      .join('');
    list.classList.add('show');
  }

  const onInput = debounce(() => {
    activeIndex = -1;
    const query = input.value.trim().toLowerCase();
    if (!query) {
      list.classList.remove('show');
      return;
    }
    const filtered = items.filter((item) => getLabel(item).toLowerCase().includes(query)).slice(0, 6);
    render(filtered);
  }, 200);

  input.addEventListener('input', onInput);

  input.addEventListener('keydown', (e) => {
    const optionEls = Array.from(list.querySelectorAll('.autocomplete-item'));
    if (!optionEls.length) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      activeIndex = (activeIndex + 1) % optionEls.length;
      optionEls.forEach((el, i) => el.classList.toggle('highlight', i === activeIndex));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      activeIndex = (activeIndex - 1 + optionEls.length) % optionEls.length;
      optionEls.forEach((el, i) => el.classList.toggle('highlight', i === activeIndex));
    } else if (e.key === 'Enter' && activeIndex >= 0) {
      e.preventDefault();
      input.value = optionEls[activeIndex].dataset.value;
      list.classList.remove('show');
    } else if (e.key === 'Escape') {
      list.classList.remove('show');
    }
  });

  list.addEventListener('click', (e) => {
    const item = e.target.closest('.autocomplete-item');
    if (!item) return;
    input.value = item.dataset.value;
    list.classList.remove('show');
    input.focus();
  });

  document.addEventListener('click', (e) => {
    if (!list.contains(e.target) && e.target !== input) {
      list.classList.remove('show');
    }
  });
}

/** Initialize the hero search booking form */
export function initSearchForm() {
  const form = document.querySelector('#searchForm');
  if (!form) return;

  const destInput = form.querySelector('[name="destination"]');
  const destList = form.querySelector('#destinationAutocomplete');

  if (destInput && destList) {
    attachAutocomplete(destInput, destList, destinations, (d) => `${d.city}, ${d.country}`);
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateSearchForm(form)) {
      showToast({ type: 'error', title: 'Form belum lengkap', message: 'Mohon periksa kembali data pencarian Anda.' });
      return;
    }
    addSearchHistory(destInput.value.trim());
    showToast({
      type: 'success',
      title: 'Pencarian berhasil',
      message: `Menampilkan hasil untuk "${destInput.value.trim()}"`,
    });
    document.querySelector('#destinations')?.scrollIntoView({ behavior: 'smooth' });
  });
}

/** Initialize Ctrl+K quick search modal + ESC to close any modal/lightbox */
export function initQuickSearch() {
  const overlay = document.querySelector('#quickSearchModal');
  if (!overlay) return;

  const input = overlay.querySelector('.search-modal-input');
  const resultsWrap = overlay.querySelector('.search-modal-results');

  function open() {
    overlay.classList.add('show');
    renderHistory();
    setTimeout(() => input?.focus(), 50);
  }

  function close() {
    overlay.classList.remove('show');
    if (input) input.value = '';
  }

  function renderHistory() {
    const history = getSearchHistory();
    if (!history.length) {
      resultsWrap.innerHTML = '<div class="search-modal-item"><i class="fa-regular fa-clock"></i> Belum ada riwayat pencarian</div>';
      return;
    }
    resultsWrap.innerHTML = history
      .map((h) => `<div class="search-modal-item" data-value="${escapeHTML(h)}"><i class="fa-regular fa-clock"></i> ${escapeHTML(h)}</div>`)
      .join('');
  }

  function renderResults(query) {
    const filtered = destinations.filter((d) => `${d.city} ${d.country}`.toLowerCase().includes(query.toLowerCase()));
    if (!filtered.length) {
      resultsWrap.innerHTML = '<div class="search-modal-item"><i class="fa-regular fa-face-frown"></i> Tidak ada destinasi ditemukan</div>';
      return;
    }
    resultsWrap.innerHTML = filtered
      .map(
        (d) => `<div class="search-modal-item" data-value="${escapeHTML(d.city)}"><i class="fa-solid fa-location-dot"></i> ${escapeHTML(d.city)}, ${escapeHTML(d.country)}</div>`
      )
      .join('');
  }

  input?.addEventListener(
    'input',
    debounce(() => {
      const q = input.value.trim();
      if (!q) {
        renderHistory();
      } else {
        renderResults(q);
      }
    }, 200)
  );

  resultsWrap?.addEventListener('click', (e) => {
    const item = e.target.closest('.search-modal-item');
    if (!item || !item.dataset.value) return;
    addSearchHistory(item.dataset.value);
    close();
    window.location.href = `pages/destinations.html?q=${encodeURIComponent(item.dataset.value)}`;
  });

  overlay.querySelector('.search-modal-close-hint')?.addEventListener('click', close);
  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      overlay.classList.contains('show') ? close() : open();
    }
    if (e.key === 'Escape') {
      close();
      document.querySelectorAll('.modal-overlay.show, .lightbox.show').forEach((m) => m.classList.remove('show'));
    }
  });

  document.querySelectorAll('[data-open-search]').forEach((btn) => btn.addEventListener('click', open));
}
