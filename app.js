const products = {
  n1: { name: 'Nova One', price: 79800 },
  n2: { name: 'Nova Air', price: 99800 },
  n3: { name: 'Nova Dock', price: 24800 },
};

const cart = new Map();
const cartEl = document.getElementById('cart');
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

renderCart();
