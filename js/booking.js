/* ===================================================
   BOOKING.JS — Booking form + booking history (ES6 module)
   =================================================== */
import { isNotEmpty, isValidEmail, isValidPhone, uid, formatDate, formatCurrency, nightsBetween, escapeHTML } from './utils.js';
import { addBooking, getBookings, updateBooking, deleteBooking } from './storage.js';
import { showToast } from './toast.js';
import { hotels } from './data.js';

/** Show/clear invalid state for a form control */
function setInvalid(input, message) {
  input.classList.add('is-invalid');
  const feedback = input.parentElement.querySelector('.invalid-feedback');
  if (feedback) feedback.textContent = message;
}

function clearInvalid(input) {
  input.classList.remove('is-invalid');
}

function validateBookingForm(form) {
  let valid = true;
  const fields = {
    name: form.querySelector('[name="name"]'),
    email: form.querySelector('[name="email"]'),
    phone: form.querySelector('[name="phone"]'),
    destination: form.querySelector('[name="destination"]'),
    hotel: form.querySelector('[name="hotel"]'),
    checkin: form.querySelector('[name="checkin"]'),
    checkout: form.querySelector('[name="checkout"]'),
    guests: form.querySelector('[name="guests"]'),
  };

  Object.values(fields).forEach((el) => el && clearInvalid(el));

  if (fields.name && !isNotEmpty(fields.name.value)) {
    setInvalid(fields.name, 'Nama lengkap wajib diisi');
    valid = false;
  }
  if (fields.email && !isValidEmail(fields.email.value)) {
    setInvalid(fields.email, 'Format email tidak valid');
    valid = false;
  }
  if (fields.phone && !isValidPhone(fields.phone.value)) {
    setInvalid(fields.phone, 'Nomor HP tidak valid (contoh: 08123456789)');
    valid = false;
  }
  if (fields.destination && !isNotEmpty(fields.destination.value)) {
    setInvalid(fields.destination, 'Destinasi wajib dipilih');
    valid = false;
  }
  if (fields.hotel && !isNotEmpty(fields.hotel.value)) {
    setInvalid(fields.hotel, 'Hotel wajib dipilih');
    valid = false;
  }
  if (fields.checkin && !fields.checkin.value) {
    setInvalid(fields.checkin, 'Tanggal check-in wajib diisi');
    valid = false;
  }
  if (fields.checkout && !fields.checkout.value) {
    setInvalid(fields.checkout, 'Tanggal check-out wajib diisi');
    valid = false;
  }
  if (fields.checkin?.value && fields.checkout?.value && new Date(fields.checkout.value) <= new Date(fields.checkin.value)) {
    setInvalid(fields.checkout, 'Check-out harus setelah check-in');
    valid = false;
  }
  if (fields.guests && (!fields.guests.value || Number(fields.guests.value) < 1)) {
    setInvalid(fields.guests, 'Jumlah tamu minimal 1');
    valid = false;
  }

  return valid;
}

/** Populate the hotel <select> based on query params or full list */
function populateHotelSelect(select) {
  if (!select) return;
  select.innerHTML = '<option value="">Pilih hotel</option>' + hotels.map((h) => `<option value="${h.id}">${h.name} — ${h.city}</option>`).join('');
}

export function initBookingForm() {
  const form = document.querySelector('#bookingForm');
  if (!form) return;

  const hotelSelect = form.querySelector('[name="hotel"]');
  populateHotelSelect(hotelSelect);

  const params = new URLSearchParams(window.location.search);
  const preselectHotel = params.get('hotel');
  if (preselectHotel && hotelSelect) hotelSelect.value = preselectHotel;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateBookingForm(form)) {
      showToast({ type: 'error', title: 'Form belum valid', message: 'Periksa kembali data yang berwarna merah.' });
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());
    const booking = {
      id: uid('booking'),
      ...data,
      createdAt: new Date().toISOString(),
      status: 'confirmed',
    };
    addBooking(booking);
    showToast({ type: 'success', title: 'Booking berhasil!', message: 'Riwayat booking Anda telah tersimpan.' });
    form.reset();
    renderBookingHistory();
  });
}

/** Render the booking history list with edit/delete/search */
export function renderBookingHistory(listSelector = '#bookingHistoryList', searchSelector = '#bookingSearchInput') {
  const list = document.querySelector(listSelector);
  if (!list) return;

  function draw(filterTerm = '') {
    const bookings = getBookings().filter((b) =>
      !filterTerm || `${b.name} ${b.destination} ${b.hotel}`.toLowerCase().includes(filterTerm.toLowerCase())
    );

    if (!bookings.length) {
      list.innerHTML = `
        <div class="empty-state">
          <i class="fa-regular fa-calendar-xmark"></i>
          <p>Belum ada riwayat booking${filterTerm ? ' yang cocok' : ''}.</p>
        </div>`;
      return;
    }

    list.innerHTML = bookings
      .map((b) => {
        const nights = nightsBetween(b.checkin, b.checkout);
        const hotel = hotels.find((h) => h.id === b.hotel);
        return `
        <div class="history-item" data-id="${b.id}">
          <div class="info">
            <strong>${escapeHTML(b.name)}</strong> — ${escapeHTML(hotel ? hotel.name : b.hotel)}
            <div style="font-size:var(--fs-xs); color:var(--color-text-muted); margin-top:4px;">
              ${formatDate(b.checkin)} → ${formatDate(b.checkout)} (${nights} malam) · ${escapeHTML(b.guests)} tamu
              ${hotel ? ` · ${formatCurrency(hotel.price * Math.max(nights, 1))}` : ''}
            </div>
          </div>
          <div class="actions">
            <button class="icon-action" data-edit="${b.id}" aria-label="Edit"><i class="fa-solid fa-pen"></i></button>
            <button class="icon-action danger" data-delete="${b.id}" aria-label="Hapus"><i class="fa-solid fa-trash"></i></button>
          </div>
        </div>`;
      })
      .join('');
  }

  draw();

  const searchInput = document.querySelector(searchSelector);
  searchInput?.addEventListener('input', () => draw(searchInput.value.trim()));

  list.addEventListener('click', (e) => {
    const delBtn = e.target.closest('[data-delete]');
    const editBtn = e.target.closest('[data-edit]');

    if (delBtn) {
      const id = delBtn.dataset.delete;
      deleteBooking(id);
      showToast({ type: 'warning', title: 'Booking dihapus' });
      draw(searchInput?.value.trim() || '');
    }

    if (editBtn) {
      const id = editBtn.dataset.edit;
      const booking = getBookings().find((b) => b.id === id);
      if (!booking) return;
      const newGuests = window.prompt('Ubah jumlah tamu:', booking.guests);
      if (newGuests && Number(newGuests) > 0) {
        updateBooking(id, { guests: newGuests });
        showToast({ type: 'success', title: 'Booking diperbarui' });
        draw(searchInput?.value.trim() || '');
      }
    }
  });
}
