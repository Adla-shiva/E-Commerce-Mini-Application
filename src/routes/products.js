const Boom = require('boom');

module.exports = function (server, services) {
  server.route({
    method: 'GET', path: '/api/products', handler: (req, h) => {
      return services.product.list();
    }
  });

  server.route({
    method: 'GET', path: '/api/products/{id}', handler: (req, h) => {
      const p = services.product.get(req.params.id);
      if (!p) return Boom.notFound('Product not found');
      return p;
    }
  });
};
