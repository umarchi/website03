const products = {
  n1: { name: 'Nova One', price: 79800 },
  n2: { name: 'Nova Air', price: 99800 },
  n3: { name: 'Nova Dock', price: 24800 },
};

const cart = new Map();
const cartEl = document.getElementById('cart');
const inquiryForm = document.getElementById('inquiry-form');
const formatter = new Intl.NumberFormat('ja-JP', {
  style: 'currency',
  currency: 'JPY',
});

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
  window.location.href = `mailto:jobs@archi-softs.com?subject=${subject}&body=${body}`;
});

renderCart();
