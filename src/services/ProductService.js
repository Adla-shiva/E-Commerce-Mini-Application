class ProductService {
  constructor(db) { this.db = db; }

  list() {
    return this.db.prepare('SELECT * FROM products').all();
  }

  get(id) {
    return this.db.prepare('SELECT * FROM products WHERE id = ?').get(id);
  }

  reduceStock(id, qty) {
    const prod = this.get(id);
    if (!prod) throw new Error('Product not found');
    if (prod.stock < qty) throw new Error('Insufficient stock');
    this.db.prepare('UPDATE products SET stock = stock - ? WHERE id = ?').run(qty, id);
  }
}

module.exports = ProductService;
