import { generate30kOrders, validateToast } from './micro30kLogic.js';

const grid = document.getElementById('cards-grid');
const refreshBtn = document.getElementById('refresh-btn');
const perfStatus = document.getElementById('perf-status');
const toastPanel = document.getElementById('toast-panel');
const toastText = document.getElementById('toast-text');
let toastTimer = null;

function showToast(msg) {
  const res = validateToast(msg);
  if (!res.valid || !toastPanel || !toastText) return;
  toastText.textContent = res.text;
  toastPanel.classList.add('show');
  toastPanel.setAttribute('aria-hidden', 'false');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastPanel.classList.remove('show');
    toastPanel.setAttribute('aria-hidden', 'true');
  }, 2500);
}

function renderOrders() {
  const start = performance.now();
  const all = generate30kOrders(30000);
  const page = all.slice(0, 24);
  if (grid) {
    grid.innerHTML = page
      .map(
        (o) => `
        <article class="card">
          <h3>${o.restaurant}</h3>
          <p class="card-meta">${o.id} • ETA ${o.etaMins} min</p>
          <p class="card-meta"><strong>${o.status}</strong></p>
          <button class="btn-micro ping-btn" data-id="${o.id}" style="margin-top:0.55rem;">Ping Rider</button>
        </article>`
      )
      .join('');

    grid.querySelectorAll('.ping-btn').forEach((btn) => {
      btn.addEventListener('click', () => showToast(`Pinged rider for ${btn.getAttribute('data-id')}`));
    });
  }
  const elapsed = (performance.now() - start).toFixed(2);
  if (perfStatus) perfStatus.textContent = `30,000 orders indexed • 24 rendered in ${elapsed} ms`;
}

refreshBtn?.addEventListener('click', () => {
  if (!grid) return;
  grid.innerHTML = Array.from({ length: 8 }, () => '<div class="skeleton" aria-hidden="true"></div>').join('');
  setTimeout(() => {
    renderOrders();
    showToast('30,000-order feed refreshed');
  }, 500);
});

renderOrders();
