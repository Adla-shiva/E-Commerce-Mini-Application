const Boom = require('boom');

module.exports = function (server, services) {
  server.route({
    method: 'POST', path: '/api/cart', handler: (req, h) => {
      // create a new cart and return id
      const cartId = services.cart.createCart();
      return { cartId };
    }
  });

  server.route({
    method: 'GET', path: '/api/cart/{cartId}', handler: (req, h) => {
      const items = services.cart.getCartItems(req.params.cartId);
      return { items };
    }
  });

  server.route({
    method: 'POST', path: '/api/cart/{cartId}/items', handler: (req, h) => {
      const { productId, qty } = req.payload;
      try {
        services.cart.addItem(req.params.cartId, productId, qty || 1);
        return { ok: true };
      } catch (e) {
        return Boom.badRequest(e.message);
      }
    }
  });

  server.route({
    method: 'DELETE', path: '/api/cart/{cartId}/items', handler: (req, h) => {
      const { productId } = req.payload;
      services.cart.removeItem(req.params.cartId, productId);
      return { ok: true };
    }
  });
};
