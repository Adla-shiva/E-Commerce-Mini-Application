let CART_ID = null;

async function loadProducts() {
  const res = await fetch('/api/products');
  const prods = await res.json();
  const div = document.getElementById('products');
  div.innerHTML = '';
  prods.forEach(p => {
    const el = document.createElement('div');
    el.innerHTML = `<strong>${p.name}</strong> - ₹${p.price} <button data-id="${p.id}">Add</button>`;
    el.querySelector('button').addEventListener('click', async () => {
      if (!CART_ID) { alert('Create a cart first'); return; }
      await fetch(`/api/cart/${CART_ID}/items`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ productId: p.id, qty: 1 }) });
      loadCart();
    });
    div.appendChild(el);
  });
}

async function createCart() {
  const res = await fetch('/api/cart', { method: 'POST' });
  const obj = await res.json();
  CART_ID = obj.cartId;
  document.getElementById('cart-info').innerText = `Cart: ${CART_ID}`;
}

async function loadCart() {
  if (!CART_ID) return;
  const res = await fetch(`/api/cart/${CART_ID}`);
  const { items } = await res.json();
  const info = document.getElementById('cart-info');
  info.innerHTML = `Cart: ${CART_ID} <ul>${items.map(i=>`<li>${i.name} x ${i.qty}</li>`).join('')}</ul>`;
}

document.getElementById('new-cart').addEventListener('click', async () => { await createCart(); await loadProducts(); });

// initial
loadProducts();
