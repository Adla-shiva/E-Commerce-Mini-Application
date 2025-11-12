class CartService {
  constructor(db) { this.db = db; }

  createCart() {
    const r = this.db.prepare('INSERT INTO carts DEFAULT VALUES').run();
    return r.lastInsertRowid;
  }

  getCartItems(cartId) {
    return this.db.prepare(`SELECT ci.id, ci.qty, p.id as product_id, p.name, p.price FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.cart_id = ?`).all(cartId);
  }

  addItem(cartId, productId, qty = 1) {
    const existing = this.db.prepare('SELECT id, qty FROM cart_items WHERE cart_id = ? AND product_id = ?').get(cartId, productId);
    if (existing) {
      this.db.prepare('UPDATE cart_items SET qty = qty + ? WHERE id = ?').run(qty, existing.id);
      return;
    }
    this.db.prepare('INSERT INTO cart_items (cart_id, product_id, qty) VALUES (?, ?, ?)').run(cartId, productId, qty);
  }

  removeItem(cartId, productId) {
    this.db.prepare('DELETE FROM cart_items WHERE cart_id = ? AND product_id = ?').run(cartId, productId);
  }

  clearCart(cartId) {
    this.db.prepare('DELETE FROM cart_items WHERE cart_id = ?').run(cartId);
  }
}

module.exports = CartService;
