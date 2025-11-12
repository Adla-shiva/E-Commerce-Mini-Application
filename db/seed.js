const path = require('path');
const Database = require('better-sqlite3');
const db = new Database(path.join(__dirname, 'database.sqlite'));

const products = [
  ['T-shirt', 'Comfortable cotton t-shirt', 299.0, 20],
  ['Mug', 'Ceramic coffee mug', 199.0, 50],
  ['Notebook', 'A5 ruled notebook', 149.0, 100]
];

const insert = db.prepare('INSERT INTO products (name, description, price, stock) VALUES (?, ?, ?, ?)');
const tx = db.transaction((rows) => {
  for (const r of rows) insert.run(...r);
});

tx(products);
console.log('Seeded products.');
