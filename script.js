const services = [
  { id: 1, name: 'Dry Cleaning', price: 200, kind: 'dry' },
  { id: 2, name: 'Washing', price: 100, kind: 'wash' },
  { id: 3, name: 'Ironing', price: 50, kind: 'iron' }
];
let cart = [];
const serviceList = document.getElementById('serviceList');
const cartItems = document.getElementById('cartItems');
const totalAmount = document.getElementById('totalAmount');
const toast = document.getElementById('toast');
let toastTimer;

function art(kind) {
  const palettes = {
    dry: ['#b7d9f3','#e5b9e9','#f5d76d','#e7efff'],
    wash: ['#b9e6e7','#b8d1f4','#f4c9d8','#e9f6ef'],
    iron: ['#d6c5f0','#b8d9f3','#f3d2a4','#edf0ff']
  };
  const c = palettes[kind];
  return `<svg viewBox="0 0 360 220" role="img" aria-label="Laundry service illustration" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="180" cy="194" rx="139" ry="12" fill="#e9eafa"/>
    <path d="M48 35 Q78 2 116 28 Q137 48 116 83 Q77 95 48 35Z" fill="${c[0]}"/><path d="M300 35 Q270 2 232 28 Q211 48 232 83 Q271 95 300 35Z" fill="${c[1]}"/>
    <path d="M76 48l30 27m-18-44l-8 38m182-21l-28 28m47-48l-19 46" stroke="#8caed0" stroke-width="2" opacity=".6"/>
    <path d="M130 14l18 23 16-23m20 0l-18 23-16-23" fill="none" stroke="#65547d" stroke-width="5" stroke-linecap="round"/>
    <rect x="91" y="57" width="178" height="133" rx="13" fill="#fff" stroke="#e4e4ee" stroke-width="3"/>
    <rect x="107" y="73" width="39" height="12" rx="2" fill="#51465d"/><circle cx="164" cy="79" r="7" fill="#c9c4dc"/><circle cx="184" cy="79" r="7" fill="#c9c4dc"/><circle cx="204" cy="79" r="7" fill="#c9c4dc"/><rect x="225" y="75" width="29" height="7" rx="3" fill="#d9d5e7"/>
    <circle cx="180" cy="139" r="48" fill="#e8e5f3" stroke="#d3cfe5" stroke-width="5"/><circle cx="180" cy="139" r="34" fill="#4d5069"/><path d="M151 148q15-27 29-6t30-1q-3 27-30 27t-29-20Z" fill="#ed777d"/><path d="M154 130q18-19 29 0t22-3" fill="none" stroke="#f5b3c1" stroke-width="5" stroke-linecap="round"/>
    <path d="M276 115l22 73m-31-62h34m-27 20h29m-24 20h30" stroke="#8f88b3" stroke-width="4" stroke-linecap="round"/>
    <circle cx="65" cy="161" r="12" fill="#f3c3a2"/><path d="M61 174l-7 31m11-30l19 18m-20-3l-14 13" stroke="#6a9c76" stroke-width="8" stroke-linecap="round"/><path d="M56 148q10-12 19 0l-4 18-18-2Z" fill="#e9a66f"/><rect x="40" y="205" width="41" height="7" rx="2" fill="#655b72"/>
    <path d="M245 187l8 17h27l-5-18Z" fill="#d96d76"/><rect x="248" y="181" width="25" height="19" rx="4" fill="#e77d82"/>
    <path d="M30 181h24m-12-12v24m282-14h12m-6-6v12" stroke="${c[2]}" stroke-width="3" stroke-linecap="round" opacity=".8"/>
  </svg>`;
}
function renderServices() {
  serviceList.innerHTML = services.map(service => {
    const added = cart.some(item => item.id === service.id);
    return `<article class="service-card">
      <div class="service-art">${art(service.kind)}</div>
      <div class="service-meta"><h3>${service.name}</h3><strong>₹${service.price.toFixed(2)}</strong></div>
      <div class="service-actions">
        <button class="skip-btn" data-skip="${service.id}">Skip Item&nbsp; ⊖</button>
        <button class="add-btn" data-add="${service.id}" ${added ? 'disabled style="opacity:.55;cursor:not-allowed"' : ''}>${added ? 'Added ✓' : 'Add Item'}&nbsp; ⊕</button>
      </div>
    </article>`;
  }).join('');
}
function renderCart() {
  if (!cart.length) {
    cartItems.innerHTML = '<div class="empty-cart"><span class="info-icon">i</span><strong>No Items Added</strong><p>Add items to the cart from the services bar</p></div>';
  } else {
    cartItems.innerHTML = cart.map((item, index) => `<div class="cart-row"><span>${index + 1}</span><span>${item.name}</span><span class="price">₹${item.price.toFixed(2)}</span><button class="remove-item" data-remove="${item.id}" aria-label="Remove ${item.name}">×</button></div>`).join('');
  }
  totalAmount.textContent = `₹ ${cart.reduce((sum, item) => sum + item.price, 0).toFixed(2).replace(/\.00$/, '')}`;
  document.querySelector('.book-button').disabled = cart.length === 0;
}
function notify(message) {
  toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}
serviceList.addEventListener('click', event => {
  const addId = Number(event.target.closest('[data-add]')?.dataset.add);
  const skipId = Number(event.target.closest('[data-skip]')?.dataset.skip);
  if (addId) {
    const service = services.find(item => item.id === addId);
    if (!cart.some(item => item.id === addId)) { cart.push(service); renderCart(); renderServices(); notify(`${service.name} added to your cart`); }
  }
  if (skipId) { const service = services.find(item => item.id === skipId); notify(`${service.name} skipped`); }
});
cartItems.addEventListener('click', event => {
  const id = Number(event.target.closest('[data-remove]')?.dataset.remove);
  if (id) { cart = cart.filter(item => item.id !== id); renderCart(); renderServices(); notify('Item removed from cart'); }
});
document.getElementById('bookingForm').addEventListener('submit', event => {
  event.preventDefault();
  if (!cart.length) return notify('Please add at least one service before booking');
  const name = document.getElementById('fullName').value.trim();
  document.getElementById('username').textContent = name.split(' ')[0] || 'Username';
  notify(`Booking confirmed for ${name}! Total: ${totalAmount.textContent}`);
  cart = []; renderCart(); renderServices(); event.target.reset();
});
document.getElementById('logoutBtn').addEventListener('click', () => {
  document.getElementById('username').textContent = 'Username';
  notify('You have been logged out');
});
document.getElementById('menuToggle').addEventListener('click', () => document.querySelector('.navbar nav').classList.toggle('open'));
renderServices(); renderCart();
