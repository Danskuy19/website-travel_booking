/* ===================================================
   TOAST.JS — Toast notification system (ES6 module)
   =================================================== */

let container = null;

function getContainer() {
  if (!container) {
    container = document.querySelector('.toast-container');
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }
  return container;
}

const ICONS = {
  success: 'fa-circle-check',
  error: 'fa-circle-xmark',
  warning: 'fa-triangle-exclamation',
};

/**
 * Show a toast notification.
 * @param {Object} options
 * @param {'success'|'error'|'warning'} options.type
 * @param {string} options.title
 * @param {string} options.message
 * @param {number} options.duration ms before auto-dismiss
 */
export function showToast({ type = 'success', title = '', message = '', duration = 4000 } = {}) {
  const wrap = getContainer();
  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.innerHTML = `
    <i class="fa-solid ${ICONS[type] || ICONS.success} toast-icon"></i>
    <div>
      <div class="toast-title">${title}</div>
      ${message ? `<div class="toast-msg">${message}</div>` : ''}
    </div>
    <button class="toast-close" aria-label="Tutup notifikasi"><i class="fa-solid fa-xmark"></i></button>
  `;

  const close = () => {
    toast.classList.add('hide');
    setTimeout(() => toast.remove(), 380);
  };

  toast.querySelector('.toast-close').addEventListener('click', close);
  wrap.appendChild(toast);

  if (duration > 0) {
    setTimeout(close, duration);
  }

  return toast;
}
