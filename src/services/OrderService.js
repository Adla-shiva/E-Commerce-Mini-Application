class OrderService {
  constructor(db, productService) { this.db = db; this.productService = productService; }

  createOrder(cartId) {
    const items = this.db.prepare('SELECT ci.qty, p.id AS product_id, p.price, p.stock FROM cart_items ci JOIN products p ON p.id = ci.product_id WHERE ci.cart_id = ?').all(cartId);
    if (!items || items.length === 0) throw new Error('Cart empty');

    // check stock
    for (const it of items) {
      if (it.stock < it.qty) throw new Error(`Insufficient stock for product ${it.product_id}`);
    }

    // calculate total
    const total = items.reduce((s, i) => s + i.qty * i.price, 0);

    const create = this.db.prepare('INSERT INTO orders (cart_id, total) VALUES (?, ?)');
    const orderRes = create.run(cartId, total);
    const orderId = orderRes.lastInsertRowid;

    const insertItem = this.db.prepare('INSERT INTO order_items (order_id, product_id, qty, price) VALUES (?, ?, ?, ?)');
    const tx = this.db.transaction((items) => {
      for (const it of items) {
        insertItem.run(orderId, it.product_id, it.qty, it.price);
        // reduce stock
        this.productService.reduceStock(it.product_id, it.qty);
      }
      // clear cart
      this.db.prepare('DELETE FROM cart_items WHERE cart_id = ?').run(cartId);
    });

    tx(items);
    return { orderId, total };
  }
}

module.exports = OrderService;
