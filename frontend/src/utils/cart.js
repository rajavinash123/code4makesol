export function getCart() {
  try {
    const raw = localStorage.getItem('cart');
    return raw ? JSON.parse(raw) : [];
  } catch (e) { return []; }
}

export function saveCart(items) {
  localStorage.setItem('cart', JSON.stringify(items));
  try { window.dispatchEvent(new CustomEvent('cartUpdated', { detail: { count: items.length } })); } catch (e) {}
}

export function addToCart(product, qty = 1) {
  const items = getCart();
  const idx = items.findIndex(i => +i.productId === +product.id);
  if (idx > -1) {
    items[idx].quantity = (items[idx].quantity || 0) + qty;
  } else {
    items.push({ productId: product.id, title: product.title, price: Number(product.price), quantity: qty, product });
  }
  saveCart(items);
  return items;
}

export function removeFromCart(productId) {
  const items = getCart().filter(i => +i.productId !== +productId);
  saveCart(items);
  return items;
}

export function updateQuantity(productId, quantity) {
  const items = getCart();
  const idx = items.findIndex(i => +i.productId === +productId);
  if (idx > -1) {
    items[idx].quantity = quantity;
    if (items[idx].quantity <= 0) items.splice(idx, 1);
  }
  saveCart(items);
  return items;
}

export function clearCart() { localStorage.removeItem('cart'); }

export function cartTotal(items = null) {
  const list = items || getCart();
  return list.reduce((s, it) => s + (Number(it.price || 0) * (it.quantity || 1)), 0);
}
