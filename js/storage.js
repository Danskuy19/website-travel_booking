/* ===================================================
   STORAGE.JS — LocalStorage wrapper (ES6 module)
   Centralized keys so every other module stays in sync
   =================================================== */

const KEYS = {
  THEME: 'tb_theme',
  FAVORITES: 'tb_favorites',
  BOOKINGS: 'tb_bookings',
  SEARCH_HISTORY: 'tb_search_history',
};

/** Safe JSON read with fallback */
function readJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error(`storage: failed to read ${key}`, err);
    return fallback;
  }
}

/** Safe JSON write */
function writeJSON(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`storage: failed to write ${key}`, err);
    return false;
  }
}

/* ---------------- THEME ---------------- */
export function getTheme() {
  return localStorage.getItem(KEYS.THEME) || 'light';
}

export function setTheme(theme) {
  localStorage.setItem(KEYS.THEME, theme);
}

/* ---------------- FAVORITES ---------------- */
export function getFavorites() {
  return readJSON(KEYS.FAVORITES, []);
}

export function isFavorite(itemId) {
  return getFavorites().includes(itemId);
}

export function toggleFavorite(itemId) {
  const favs = getFavorites();
  const idx = favs.indexOf(itemId);
  if (idx >= 0) {
    favs.splice(idx, 1);
  } else {
    favs.push(itemId);
  }
  writeJSON(KEYS.FAVORITES, favs);
  return favs.includes(itemId);
}

/* ---------------- BOOKINGS ---------------- */
export function getBookings() {
  return readJSON(KEYS.BOOKINGS, []);
}

export function addBooking(booking) {
  const bookings = getBookings();
  bookings.unshift(booking);
  writeJSON(KEYS.BOOKINGS, bookings);
  return bookings;
}

export function updateBooking(id, updates) {
  const bookings = getBookings();
  const idx = bookings.findIndex((b) => b.id === id);
  if (idx === -1) return null;
  bookings[idx] = { ...bookings[idx], ...updates };
  writeJSON(KEYS.BOOKINGS, bookings);
  return bookings[idx];
}

export function deleteBooking(id) {
  const bookings = getBookings().filter((b) => b.id !== id);
  writeJSON(KEYS.BOOKINGS, bookings);
  return bookings;
}

/* ---------------- SEARCH HISTORY ---------------- */
export function getSearchHistory() {
  return readJSON(KEYS.SEARCH_HISTORY, []);
}

export function addSearchHistory(term) {
  if (!term || !term.trim()) return getSearchHistory();
  let history = getSearchHistory();
  history = [term, ...history.filter((h) => h.toLowerCase() !== term.toLowerCase())];
  history = history.slice(0, 8);
  writeJSON(KEYS.SEARCH_HISTORY, history);
  return history;
}

export function clearSearchHistory() {
  writeJSON(KEYS.SEARCH_HISTORY, []);
}

export { KEYS };
