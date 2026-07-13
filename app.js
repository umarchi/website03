const products = {
  'slate-lite': { name: 'Nova Slate Lite', price: 69800 },
  'slate-core': { name: 'Nova Slate Core', price: 89800 },
  'slate-pro': { name: 'Nova Slate Pro', price: 119800 },
  'station-lite': { name: 'Nova Station Lite', price: 98800 },
  'station-core': { name: 'Nova Station Core', price: 148800 },
  'station-pro': { name: 'Nova Station Pro', price: 198800 },
  'console-lite': { name: 'Nova Console Lite', price: 159800 },
  'console-core': { name: 'Nova Console Core', price: 219800 },
  'console-pro': { name: 'Nova Console Pro', price: 299800 },
};

const cart = new Map();
const cartEl = document.getElementById('cart');
const inquiryForm = document.getElementById('inquiry-form');
const formatter = new Intl.NumberFormat('ja-JP', {
  style: 'currency',
  currency: 'JPY',
});
const contactTargetCodes = [
  106, 111, 98, 115, 64, 97, 114, 99, 104, 105, 45, 115, 111, 102, 116, 115,
  46, 99, 111, 109,
];
const messageSchemeCodes = [109, 97, 105, 108, 116, 111, 58];

function decodeCodes(codes) {
  return String.fromCharCode(...codes);
}

function getCartTotal() {
  return [...cart.entries()].reduce((sum, [id, quantity]) => {
    return sum + products[id].price * quantity;
  }, 0);
}

function renderCart() {
  const itemCount = [...cart.values()].reduce((sum, quantity) => sum + quantity, 0);
  const items = [...cart.entries()]
    .map(([id, quantity]) => {
      const product = products[id];
      return `<li>${product.name} × ${quantity}</li>`;
    })
    .join('');

  cartEl.innerHTML = `
    <div class="cart-header">
      <span>カート</span>
      <span class="cart-count">${itemCount}</span>
    </div>
    <ul class="cart-list">${items || '<li>商品はまだ入っていません。</li>'}</ul>
    <div class="cart-total">
      <span>合計</span>
      <span>${formatter.format(getCartTotal())}</span>
    </div>
  `;
}

document.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-id]');
  if (!button) return;

  const id = button.dataset.id;
  if (!products[id]) return;

  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();

  button.textContent = '追加済み';
  window.setTimeout(() => {
    button.textContent = '追加';
  }, 900);
});

inquiryForm?.addEventListener('submit', (event) => {
  event.preventDefault();

  const data = new FormData(inquiryForm);
  const lines = [
    '仕事依頼フォームからの問い合わせ',
    '',
    `お名前: ${data.get('name')}`,
    `メールアドレス: ${data.get('email')}`,
    `相談内容: ${data.get('category')}`,
    `予算感: ${data.get('budget') || '未入力'}`,
    '',
    '依頼内容:',
    data.get('message'),
  ];

  const subject = encodeURIComponent('仕事依頼の相談');
  const body = encodeURIComponent(lines.join('\n'));
  const target = decodeCodes(contactTargetCodes);
  const scheme = decodeCodes(messageSchemeCodes);
  window.location.href = `${scheme}${target}?subject=${subject}&body=${body}`;
});

renderCart();
