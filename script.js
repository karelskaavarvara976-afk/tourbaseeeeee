// ========== КОРЗИНА ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = totalItems;
  });
}

function addToCart(id, name, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price: Number(price), quantity: 1 });
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  if (window.location.pathname.includes('cart.html')) renderCartPage();
}

// ========== КОРЗИНА ==========
let cart = JSON.parse(localStorage.getItem('cart')) || [];

function saveCart() {
  localStorage.setItem('cart', JSON.stringify(cart));
  updateCartCount();
}

function updateCartCount() {
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
  document.querySelectorAll('#cartCount').forEach(el => {
    el.textContent = totalItems;
  });
}

function addToCart(id, name, price) {
  const existing = cart.find(item => item.id === id);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({ id, name, price: Number(price), quantity: 1 });
  }
  saveCart();
}

function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  saveCart();
  if (window.location.pathname.includes('cart.html')) renderCartPage();
}

function renderCartPage() {
  const container = document.getElementById('cartItemsList');
  const totalContainer = document.getElementById('cartTotal');
  if (!container) return;

  if (cart.length === 0) {
    container.innerHTML = '<p>Корзина пуста. Перейдите на <a href="#" id="goToMain">главную</a>, чтобы выбрать домики.</p>';
    totalContainer.innerHTML = '';
    const goMain = document.getElementById('goToMain');
    if (goMain) {
      goMain.addEventListener('click', (e) => {
        e.preventDefault();
        window.location.href = 'Турбаза.html';
      });
    }
    return;
  }

  let html = '', total = 0;
  cart.forEach(item => {
    const itemTotal = item.price * item.quantity;
    total += itemTotal;
    html += `<div class="cart-item" data-id="${item.id}">
      <div class="cart-item-info"><strong>${item.name}</strong><br>${item.price}₽/сутки × ${item.quantity} = ${itemTotal}₽</div>
      <button class="remove-item" data-id="${item.id}">Удалить</button>
    </div>`;
  });
  container.innerHTML = html;
  totalContainer.innerHTML = <strong>Итого: ${total}₽</strong> (за сутки);

  document.querySelectorAll('.remove-item').forEach(btn => {
    btn.addEventListener('click', () => removeFromCart(btn.getAttribute('data-id')));
  });
}

function initAddToCartButtons() {
  document.querySelectorAll('.add-to-cart').forEach(btn => {
    btn.removeEventListener('click', handleAddToCart);
    btn.addEventListener('click', handleAddToCart);
  });
}

function handleAddToCart(e) {
  const card = e.target.closest('.card');
  if (!card) return;
  addToCart(card.getAttribute('data-id'), card.getAttribute('data-name'), card.getAttribute('data-price'));
  window.location.href = 'cart.html';
}

// ========== НАВИГАЦИЯ (ГЛАВНАЯ = ТУРБАЗА.HTML) ==========
function goTo(page) {
  window.location.href = page;
}

// Все ссылки на главную (Турбаза.html), корзину, контакты
document.querySelectorAll('a').forEach(link => {
  const href = link.getAttribute('href');
  if (href === 'Турбаза.html'  href === 'cart.html'  href === 'contacts.html') {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      goTo(href);
    });
  }
});

// Кнопка "Вернуться к выбору"
const backBtn = document.querySelector('.cart-actions .btn-outline');
if (backBtn && backBtn.getAttribute('href') === 'Турбаза.html') {
  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    goTo('Турбаза.html');
  });
}

// Логотип
const logo = document.querySelector('.logo');
if (logo) {
  logo.style.cursor = 'pointer';
  logo.addEventListener('click', () => goTo('Турбаза.html'));
}

// ========== ПЛАВНЫЙ СКРОЛЛ ==========
document.querySelectorAll('a[href="#booking"]').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const booking = document.getElementById('booking');
    if (booking) booking.scrollIntoView({ behavior: 'smooth' });
  });
});

// Автовыбор домика в форме
document.querySelectorAll('.card .btn-outline').forEach(btn => {
  btn.addEventListener('click', () => {
    const cabinName = btn.closest('.card').querySelector('h3').innerText;
    const select = document.getElementById('cabinSelect');
    if (select) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].
text === cabinName) select.selectedIndex = i;
      }
    }
  });
});

// ========== СЛАЙДЕР ОТЗЫВОВ ==========
const reviews = [
  { text: "Прекрасное место! Домик чистый, природа вокруг завораживает. Обязательно вернёмся!", author: "Анна, Санкт-Петербург" },
  { text: "Отдыхали с друзьями в 'Сосновом бору' – баня на высоте, персонал вежливый. Рекомендую!", author: "Дмитрий" },
  { text: "Тишина, свежий воздух, рядом озеро. Дети в восторге от пони и качелей. Спасибо!", author: "Семья Ивановых" },
  { text: "Уютный домик с камином. Всё продумано до мелочей. Приедем ещё зимой.", author: "Екатерина" }
];

let currentReview = 0;
const reviewCard = document.getElementById('reviewCard');
const prevBtn = document.getElementById('prevReview');
const nextBtn = document.getElementById('nextReview');
const dotsContainer = document.getElementById('reviewDots');

function renderReview() {
  if (!reviewCard) return;
  reviewCard.innerHTML = <div class="review-text">“${reviews[currentReview].text}”</div><div class="review-author">— ${reviews[currentReview].author}</div>;
  document.querySelectorAll('.dot').forEach((dot, idx) => {
    idx === currentReview ? dot.classList.add('active') : dot.classList.remove('active');
  });
}

function createDots() {
  if (!dotsContainer) return;
  dotsContainer.innerHTML = '';
  reviews.forEach((_, idx) => {
    const dot = document.createElement('span');
    dot.classList.add('dot');
    if (idx === currentReview) dot.classList.add('active');
    dot.addEventListener('click', () => {
      currentReview = idx;
      renderReview();
    });
    dotsContainer.appendChild(dot);
  });
}

if (reviewCard) {
  createDots();
  renderReview();
  if (prevBtn) prevBtn.addEventListener('click', () => {
    currentReview = (currentReview - 1 + reviews.length) % reviews.length;
    renderReview();
  });
  if (nextBtn) nextBtn.addEventListener('click', () => {
    currentReview = (currentReview + 1) % reviews.length;
    renderReview();
  });
  setInterval(() => {
    currentReview = (currentReview + 1) % reviews.length;
    renderReview();
  }, 7000);
}

// ========== ФОРМА БРОНИРОВАНИЯ ==========
const bookingForm = document.getElementById('bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const cabin = document.getElementById('cabinSelect').value;
    const date = document.getElementById('date').value;
    if (!name  !phone  !date) {
      document.getElementById('formMessage').innerHTML = '<span style="color:red;">Заполните все поля!</span>';
      return;
    }
    document.getElementById('formMessage').innerHTML = <span style="color:green;">Спасибо, ${name}! Мы свяжемся с вами для подтверждения бронирования "${cabin}" на ${date}.</span>;
    bookingForm.reset();
    setTimeout(() => {
      const msg = document.getElementById('formMessage');
      if (msg) msg.innerHTML = '';
    }, 5000);
  });
}

// ========== КОНТАКТНАЯ ФОРМА ==========
const contactForm = document.getElementById('contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contactName').value.trim();
    const email = document.getElementById('contactEmail').value.trim();
    if (!name || !email) {
      document.getElementById('contactMessage').innerHTML = '<span style="color:red;">Имя и Email обязательны</span>';
      return;
    }
    document.getElementById('contactMessage').innerHTML = <span style="color:green;">${name}, ваше сообщение отправлено! Мы ответим на ${email}.</span>;
    contactForm.reset();
    setTimeout(() => {
      const msg = document.getElementById('contactMessage');
      if (msg) msg.innerHTML = '';
    }, 5000);
  });
}

// ========== ТЕКУЩИЙ ГОД ==========
const yearSpan = document.getElementById('currentYear');
if (yearSpan) yearSpan.textContent = new Date().getFullYear();

// ========== ОФОРМЛЕНИЕ ЗАКАЗА ==========
const checkoutBtn = document.getElementById('checkoutBtn');
if (checkoutBtn) {
  checkoutBtn.addEventListener('click', () => {
    if (cart.length === 0) {
      const msgDiv = document.getElementById('cartMessage');
      if (msgDiv) msgDiv.innerHTML = '<span style="color:red;">Корзина пуста, добавьте домики!</span>';
      return;
    }
    alert('Спасибо за выбор! Наш менеджер свяжется с вами для уточнения дат.');
  });
}

// ========== ЗАПУСК ==========
updateCartCount();
if (window.location.pathname.includes('cart.html')) {
  renderCartPage();
} else {
  initAddToCartButtons();
}