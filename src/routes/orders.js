const Boom = require('boom');

module.exports = function (server, services) {
  server.route({
    method: 'POST', path: '/api/orders', handler: (req, h) => {
      const { cartId } = req.payload;
      try {
        const res = services.order.createOrder(cartId);
        return res;
      } catch (e) {
        return Boom.badRequest(e.message);
      }
    }
  });
};
