const Hapi = require('@hapi/hapi');
const Inert = require('@hapi/inert');
const path = require('path');
const db = require('./utils/db');
const ProductService = require('./services/ProductService');
const CartService = require('./services/CartService');
const OrderService = require('./services/OrderService');

const productsRoutes = require('./routes/products');
const cartRoutes = require('./routes/cart');
const ordersRoutes = require('./routes/orders');

const init = async () => {
  const server = Hapi.server({ port: process.env.PORT || 3000, host: '0.0.0.0' });

  await server.register(Inert);

  // instantiate services (OOP)
  const productService = new ProductService(db);
  const cartService = new CartService(db);
  const orderService = new OrderService(db, productService);

  const services = { product: productService, cart: cartService, order: orderService };

  // register routes
  productsRoutes(server, services);
  cartRoutes(server, services);
  ordersRoutes(server, services);

  // static frontend
  server.route({ method: 'GET', path: '/', handler: (req, h) => h.file(path.join(__dirname, '..', 'frontend', 'index.html')) });
  server.route({ method: 'GET', path: '/main.js', handler: (req, h) => h.file(path.join(__dirname, '..', 'frontend', 'main.js')) });

  await server.start();
  console.log('Server running on', server.info.uri);
};

process.on('unhandledRejection', (err) => {
  console.error(err);
  process.exit(1);
});

init();
